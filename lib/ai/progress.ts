"use server";

import { getCurrentUserRole } from "../clerk/getCurentRole";
import JobPrepSession from "../models/jobPrep.model";
import { connectToDatabase } from "../mongoDb/mongoose";

/**
 * Toggle a question as practiced/unpracticed
 */
export async function toggleQuestionPracticed(
  sessionId: string,
  questionIndex: number
) {
  try {
    const { userMongoId } = await getCurrentUserRole();
    if (!userMongoId || typeof userMongoId !== "string") {
      return { success: false, message: "You must be logged in" };
    }

    await connectToDatabase();

    const session = await JobPrepSession.findOne({
      _id: sessionId,
      userId: userMongoId,
    });

    if (!session) {
      return { success: false, message: "Session not found" };
    }

    // Initialize progress if not exists
    if (!session.progress) {
      session.progress = {
        questionsPracticed: [],
        challengesCompleted: [],
        studyPlanDaysCompleted: [],
        currentStep: 1,
      };
    }

    // Toggle question in practiced list
    const practiced = session.progress.questionsPracticed || [];
    const index = practiced.indexOf(questionIndex);

    if (index > -1) {
      // Remove from practiced
      practiced.splice(index, 1);
    } else {
      // Add to practiced
      practiced.push(questionIndex);
    }

    session.progress.questionsPracticed = practiced;
    session.progress.lastAccessedAt = new Date();

    await session.save();

    return {
      success: true,
      isPracticed: index === -1,
      message: index === -1 ? "Question marked as practiced" : "Question unmarked",
    };
  } catch (error) {
    console.error("Error toggling question practiced:", error);
    return { success: false, message: "Failed to update progress" };
  }
}

/**
 * Toggle a challenge as completed/incomplete
 */
export async function toggleChallengeCompleted(
  sessionId: string,
  challengeIndex: number
) {
  try {
    const { userMongoId } = await getCurrentUserRole();
    if (!userMongoId || typeof userMongoId !== "string") {
      return { success: false, message: "You must be logged in" };
    }

    await connectToDatabase();

    const session = await JobPrepSession.findOne({
      _id: sessionId,
      userId: userMongoId,
    });

    if (!session) {
      return { success: false, message: "Session not found" };
    }

    // Initialize progress if not exists
    if (!session.progress) {
      session.progress = {
        questionsPracticed: [],
        challengesCompleted: [],
        studyPlanDaysCompleted: [],
        currentStep: 1,
      };
    }

    // Toggle challenge in completed list
    const completed = session.progress.challengesCompleted || [];
    const index = completed.indexOf(challengeIndex);

    if (index > -1) {
      // Remove from completed
      completed.splice(index, 1);
    } else {
      // Add to completed
      completed.push(challengeIndex);
    }

    session.progress.challengesCompleted = completed;
    session.progress.lastAccessedAt = new Date();

    await session.save();

    return {
      success: true,
      isCompleted: index === -1,
      message:
        index === -1 ? "Challenge marked as completed" : "Challenge unmarked",
    };
  } catch (error) {
    console.error("Error toggling challenge completed:", error);
    return { success: false, message: "Failed to update progress" };
  }
}

/**
 * Toggle a study plan day as completed/incomplete
 */
export async function toggleStudyDayCompleted(
  sessionId: string,
  day: number
) {
  try {
    const { userMongoId } = await getCurrentUserRole();
    if (!userMongoId || typeof userMongoId !== "string") {
      return { success: false, message: "You must be logged in" };
    }

    await connectToDatabase();

    const session = await JobPrepSession.findOne({
      _id: sessionId,
      userId: userMongoId,
    });

    if (!session) {
      return { success: false, message: "Session not found" };
    }

    // Initialize progress if not exists
    if (!session.progress) {
      session.progress = {
        questionsPracticed: [],
        challengesCompleted: [],
        studyPlanDaysCompleted: [],
        currentStep: 1,
      };
    }

    // Toggle day in completed list
    const completed = session.progress.studyPlanDaysCompleted || [];
    const index = completed.indexOf(day);

    if (index > -1) {
      // Remove from completed
      completed.splice(index, 1);
    } else {
      // Add to completed
      completed.push(day);
    }

    session.progress.studyPlanDaysCompleted = completed;
    session.progress.lastAccessedAt = new Date();

    await session.save();

    return {
      success: true,
      isCompleted: index === -1,
      message: index === -1 ? "Day marked as completed" : "Day unmarked",
    };
  } catch (error) {
    console.error("Error toggling study day completed:", error);
    return { success: false, message: "Failed to update progress" };
  }
}

/**
 * Update current step
 */
export async function updateCurrentStep(sessionId: string, step: number) {
  try {
    const { userMongoId } = await getCurrentUserRole();
    if (!userMongoId || typeof userMongoId !== "string") {
      return { success: false, message: "You must be logged in" };
    }

    await connectToDatabase();

    const session = await JobPrepSession.findOne({
      _id: sessionId,
      userId: userMongoId,
    });

    if (!session) {
      return { success: false, message: "Session not found" };
    }

    // Initialize progress if not exists
    if (!session.progress) {
      session.progress = {
        questionsPracticed: [],
        challengesCompleted: [],
        studyPlanDaysCompleted: [],
        currentStep: 1,
      };
    }

    session.progress.currentStep = step;
    session.progress.lastAccessedAt = new Date();

    await session.save();

    return {
      success: true,
      message: "Current step updated",
    };
  } catch (error) {
    console.error("Error updating current step:", error);
    return { success: false, message: "Failed to update step" };
  }
}
