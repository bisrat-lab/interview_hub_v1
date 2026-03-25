"use server";

import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import InterviewSession, { ISessionMetadata } from "@/lib/models/interviewSession.model";
import InterviewConversation from "@/lib/models/interviewConversation.model";
import { getCurrentUserRole } from "@/lib/clerk/getCurentRole";
import mongoose from "mongoose";
import { checkCredits, deductCredits } from "@/lib/billing/credits";
import { sanitizeForSerialization } from "./openaiService";
import { generateFirstQuestion } from "./questionGenerator";

// Credit cost for Interview Simulation
const INTERVIEW_SIMULATION_CREDIT_COST = 5;

// Interface for session input
export interface StartInterviewInput {
  jobDescription: string;
  resumeText?: string;
  resumeId?: string; // ID of selected resume from database
  interviewType: "technical" | "behavioral" | "pressure" | "live-coding";
  difficulty?: "adaptive" | "easy" | "medium" | "hard";
  isPressureMode?: boolean;
  timerEnabled?: boolean;
  timePerQuestion?: number; // seconds
}

/**
 * Start a new interview session
 * @param input - Interview configuration
 * @returns Session ID and first question
 */
export async function startInterviewSession(input: StartInterviewInput) {
  try {
    // Get user context
    const { userMongoId } = await getCurrentUserRole();

    if (!userMongoId || typeof userMongoId !== "string") {
      return {
        success: false,
        message: "You must be logged in to start an interview.",
      };
    }

    // Validate input
    if (!input.jobDescription || input.jobDescription.trim().length < 50) {
      return {
        success: false,
        message: "Job description must be at least 50 characters long.",
      };
    }

    // Connect to database
    await connectToDatabase();

    // Check if user has enough credits
    const hasEnoughCredits = await checkCredits(userMongoId, INTERVIEW_SIMULATION_CREDIT_COST);
    if (!hasEnoughCredits) {
      return {
        success: false,
        message: "Insufficient credits. You need 5 credits to start an interview simulation. Please purchase more credits or upgrade your subscription.",
        insufficientCredits: true,
        creditsNeeded: INTERVIEW_SIMULATION_CREDIT_COST,
      };
    }

    // Get resume text if resumeId provided
    let resumeText = input.resumeText || "";
    if (input.resumeId) {
      const Resume = (await import("@/lib/models/resume.model")).default;
      const resume = await Resume.findById(input.resumeId);
      if (resume) {
        resumeText = resume.resumeText;
      }
    }

    // Determine pressure mode settings
    const isPressureMode = input.isPressureMode || input.interviewType === "pressure";
    const timerEnabled = input.timerEnabled ?? isPressureMode;
    const timePerQuestion = input.timePerQuestion || (isPressureMode ? 60 : 180); // 1 min for pressure, 3 min default

    // Create session metadata
    const sessionMetadata: ISessionMetadata = {
      questionsAsked: 0,
      currentQuestionIndex: 0,
      isPressureMode,
      timerEnabled,
      timePerQuestion,
      questionsCompleted: 0,
    };

    // Create interview session
    const session = new InterviewSession({
      userId: new mongoose.Types.ObjectId(userMongoId),
      jobDescription: input.jobDescription,
      resumeText,
      resumeId: input.resumeId ? new mongoose.Types.ObjectId(input.resumeId) : undefined,
      interviewType: input.interviewType,
      difficulty: input.difficulty || "adaptive",
      status: "in_progress",
      startedAt: new Date(),
      totalDuration: 0,
      sessionMetadata,
      creditsCharged: INTERVIEW_SIMULATION_CREDIT_COST,
    });

    await session.save();

    // Create conversation document
    const conversation = new InterviewConversation({
      sessionId: session._id,
      messages: [],
      currentQuestion: null,
      conversationStartedAt: new Date(),
      lastMessageAt: new Date(),
    });

    await conversation.save();

    // Generate first question
    const firstQuestionResult = await generateFirstQuestion({
      sessionId: session._id.toString(),
      jobDescription: input.jobDescription,
      resumeText,
      interviewType: input.interviewType,
      difficulty: input.difficulty || "adaptive",
      isPressureMode,
    });

    if (!firstQuestionResult.success) {
      // Rollback session creation if question generation fails
      await InterviewSession.findByIdAndDelete(session._id);
      await InterviewConversation.findOneAndDelete({ sessionId: session._id });

      return {
        success: false,
        message: firstQuestionResult.message || "Failed to generate first question.",
      };
    }

    // Deduct credits after successful session creation and first question generation
    try {
      const deductionResult = await deductCredits(
        userMongoId,
        INTERVIEW_SIMULATION_CREDIT_COST,
        `AI Interview Simulation - ${input.interviewType}`,
        {
          sessionId: session._id.toString(),
          interviewType: input.interviewType,
        }
      );

      return sanitizeForSerialization({
        success: true,
        message: "Interview session started successfully!",
        data: {
          sessionId: session._id.toString(),
          firstQuestion: firstQuestionResult.data,
          creditsRemaining: deductionResult.newBalance,
          sessionMetadata,
        },
      });
    } catch (creditError) {
      // Rollback if credit deduction fails
      await InterviewSession.findByIdAndDelete(session._id);
      await InterviewConversation.findOneAndDelete({ sessionId: session._id });

      return {
        success: false,
        message: "Failed to process credits. Please try again.",
      };
    }
  } catch (error: any) {
    console.error("Error starting interview session:", error);
    return {
      success: false,
      message: error.message || "Failed to start interview session.",
    };
  }
}

/**
 * Get interview session by ID
 * @param sessionId - Session ID
 * @returns Session data with conversation history
 */
export async function getSessionById(sessionId: string) {
  try {
    const { userMongoId } = await getCurrentUserRole();

    if (!userMongoId || typeof userMongoId !== "string") {
      return {
        success: false,
        message: "You must be logged in to view sessions.",
      };
    }

    await connectToDatabase();

    const session = await InterviewSession.findById(sessionId).lean();

    if (!session || Array.isArray(session)) {
      return {
        success: false,
        message: "Session not found.",
      };
    }

    // Verify user owns this session
    if (session.userId.toString() !== userMongoId) {
      return {
        success: false,
        message: "You don't have permission to view this session.",
      };
    }

    // Get conversation history
    const conversation = await InterviewConversation.findOne({ sessionId }).lean();

    return sanitizeForSerialization({
      success: true,
      data: {
        session,
        conversation,
      },
    });
  } catch (error: any) {
    console.error("Error fetching session:", error);
    return {
      success: false,
      message: "Failed to fetch session.",
    };
  }
}

/**
 * Get all sessions for current user
 * @param filters - Optional filters
 * @returns List of user's interview sessions
 */
export async function getUserSessions(filters?: {
  interviewType?: string;
  status?: string;
  limit?: number;
  skip?: number;
}) {
  try {
    const { userMongoId } = await getCurrentUserRole();

    if (!userMongoId || typeof userMongoId !== "string") {
      return {
        success: false,
        message: "You must be logged in to view sessions.",
        data: [],
      };
    }

    await connectToDatabase();

    const query: any = { userId: userMongoId };
    if (filters?.interviewType) query.interviewType = filters.interviewType;
    if (filters?.status) query.status = filters.status;

    const sessions = await InterviewSession.find(query)
      .sort({ createdAt: -1 })
      .limit(filters?.limit || 20)
      .skip(filters?.skip || 0)
      .lean();

    const total = await InterviewSession.countDocuments(query);

    return sanitizeForSerialization({
      success: true,
      data: sessions,
      total,
    });
  } catch (error: any) {
    console.error("Error fetching user sessions:", error);
    return {
      success: false,
      message: "Failed to fetch sessions.",
      data: [],
    };
  }
}

/**
 * Abandon a session
 * @param sessionId - Session ID
 * @returns Success status
 */
export async function abandonSession(sessionId: string) {
  try {
    const { userMongoId } = await getCurrentUserRole();

    if (!userMongoId || typeof userMongoId !== "string") {
      return {
        success: false,
        message: "You must be logged in.",
      };
    }

    await connectToDatabase();

    const session = await InterviewSession.findById(sessionId);

    if (!session) {
      return {
        success: false,
        message: "Session not found.",
      };
    }

    // Verify ownership
    if (session.userId.toString() !== userMongoId) {
      return {
        success: false,
        message: "You don't have permission to modify this session.",
      };
    }

    // Update status
    session.status = "abandoned";
    session.completedAt = new Date();
    await session.save();

    return {
      success: true,
      message: "Session abandoned successfully.",
    };
  } catch (error: any) {
    console.error("Error abandoning session:", error);
    return {
      success: false,
      message: "Failed to abandon session.",
    };
  }
}

/**
 * Complete a session
 * @param sessionId - Session ID
 * @returns Success status
 */
export async function completeSession(sessionId: string) {
  try {
    const { userMongoId } = await getCurrentUserRole();

    if (!userMongoId || typeof userMongoId !== "string") {
      return {
        success: false,
        message: "You must be logged in.",
      };
    }

    await connectToDatabase();

    const session = await InterviewSession.findById(sessionId);

    if (!session) {
      return {
        success: false,
        message: "Session not found.",
      };
    }

    // Verify ownership
    if (session.userId.toString() !== userMongoId) {
      return {
        success: false,
        message: "You don't have permission to modify this session.",
      };
    }

    // Update status
    session.status = "completed";
    session.completedAt = new Date();
    await session.save();

    return sanitizeForSerialization({
      success: true,
      message: "Session completed successfully.",
      data: {
        sessionId: session._id.toString(),
        totalDuration: session.totalDuration,
      },
    });
  } catch (error: any) {
    console.error("Error completing session:", error);
    return {
      success: false,
      message: "Failed to complete session.",
    };
  }
}

/**
 * Resume an in-progress session
 * @param sessionId - Session ID
 * @returns Session data with current question
 */
export async function resumeSession(sessionId: string) {
  try {
    const result = await getSessionById(sessionId);

    if (!result.success) {
      return result;
    }

    if (!("data" in result) || !result.data) {
      return {
        success: false,
        message: "Session data not found.",
      };
    }

    // Check if session is in progress
    if (result.data.session.status !== "in_progress") {
      return {
        success: false,
        message: "This session cannot be resumed. It has already been completed or abandoned.",
      };
    }

    return {
      success: true,
      message: "Session resumed successfully.",
      data: result.data,
    };
  } catch (error: any) {
    console.error("Error resuming session:", error);
    return {
      success: false,
      message: "Failed to resume session.",
    };
  }
}
