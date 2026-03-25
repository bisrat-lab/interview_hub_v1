"use server";

import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import JobPrepSession, {
  IInterviewQuestion,
  ICodingChallenge,
  ISkillGap,
  IPreparationDay,
  IResumeQuestion,
} from "@/lib/models/jobPrep.model";
import { getCurrentUserRole } from "@/lib/clerk/getCurentRole";
import mongoose from "mongoose";
import { parseResume, ParsedResumeData } from "./parseResume";
import { generateStructuredContentWithRetry, sanitizeForSerialization } from "./openaiService";
import { getResumeById, updateResumeLastUsed } from "../user/action/resume";
import Resume from "../models/resume.model";
import { checkCredits, deductCredits } from "@/lib/billing/credits";

// Credit cost for Job Prep generation
const JOB_PREP_CREDIT_COST = 5;

// Interface for job prep input
export interface JobPrepInput {
  jobDescription: string;
  resumeText?: string;
  jobRole?: string;
  yearsOfExperience?: number;
  resumeId?: string; // ID of selected resume from database
  saveAsNewResume?: boolean; // Whether to save pasted resume as new
  newResumeName?: string; // Name for new resume if saving
}

// Interface for AI generated response
interface AIGeneratedContent {
  extractedSkills: string[];
  interviewQuestions: IInterviewQuestion[];
  codingChallenges: ICodingChallenge[];
  skillGaps: ISkillGap[];
  preparationPlan: IPreparationDay[];
  resumeQuestions: IResumeQuestion[];
}

/**
 * Generate AI-powered job preparation content
 * @param input - Job description, resume, role, and experience
 * @returns Session ID and generated content
 */
export async function generateJobPrep(input: JobPrepInput) {
  try {
    // Get user context
    const { userMongoId } = await getCurrentUserRole();

    if (!userMongoId || typeof userMongoId !== "string") {
      return {
        success: false,
        message: "You must be logged in to use AI Job Prep.",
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

    // Check if user has enough credits (5 credits required for Job Prep)
    const hasEnoughCredits = await checkCredits(userMongoId, JOB_PREP_CREDIT_COST);
    if (!hasEnoughCredits) {
      return {
        success: false,
        message: "Insufficient credits. You need 5 credits to generate job preparation. Please purchase more credits or upgrade your subscription.",
        insufficientCredits: true, // Flag for frontend to show upgrade modal
        creditsNeeded: JOB_PREP_CREDIT_COST,
      };
    }

    // Handle resume selection/creation
    let resumeText = input.resumeText || "";
    let resumeId: string | undefined = input.resumeId;

    // If resumeId is provided, fetch the resume
    if (input.resumeId) {
      const resumeResult = await getResumeById(input.resumeId);
      if (resumeResult.success && resumeResult.data) {
        resumeText = resumeResult.data.resumeText;
        // Update lastUsedAt for this resume
        await updateResumeLastUsed(input.resumeId);
      }
    }

    // If user wants to save pasted resume as new
    if (input.saveAsNewResume && input.newResumeName && resumeText.trim().length >= 50) {
      try {
        const newResume = new Resume({
          userId: new mongoose.Types.ObjectId(userMongoId as string),
          name: input.newResumeName.trim(),
          resumeText: resumeText.trim(),
          isDefault: false,
        });
        await newResume.save();
        resumeId = newResume._id.toString();

        // Parse resume in background (don't wait)
        parseResume(resumeText).then((parsed) => {
          Resume.findByIdAndUpdate(newResume._id, {
            parsedData: parsed,
          }).catch(() => {
            // Ignore errors in background parsing
          });
        }).catch(() => {
          // Ignore errors
        });
      } catch (error) {
        console.error("Error saving new resume:", error);
        // Continue without saving resume - not critical
      }
    }

    // Create initial session with pending status
    const session = new JobPrepSession({
      userId: new mongoose.Types.ObjectId(userMongoId as string),
      jobDescription: input.jobDescription,
      resumeText: resumeText,
      jobRole: input.jobRole,
      yearsOfExperience: input.yearsOfExperience,
      resumeId: resumeId ? new mongoose.Types.ObjectId(resumeId) : undefined,
      status: "pending",
      extractedSkills: [],
      interviewQuestions: [],
      codingChallenges: [],
      skillGaps: [],
      preparationPlan: [],
      resumeQuestions: [],
    });

    await session.save();

    try {
      // Parse resume if provided
      let resumeData: ParsedResumeData | null = null;
      if (resumeText && resumeText.trim().length >= 50) {
        // If we have a resumeId, try to get cached parsed data first
        if (resumeId) {
          const resume = await Resume.findById(resumeId);
          if (resume?.parsedData) {
            resumeData = resume.parsedData as ParsedResumeData;
          } else {
            // Parse and cache
            resumeData = await parseResume(resumeText);
          }
        } else {
          resumeData = await parseResume(resumeText);
        }
      }

      // Generate AI content
      const aiContent = await generateAIContent(
        input.jobDescription,
        resumeData,
        input.jobRole,
        input.yearsOfExperience
      );

      // Update session with generated content
      session.extractedSkills = aiContent.extractedSkills;
      session.interviewQuestions = aiContent.interviewQuestions;
      session.codingChallenges = aiContent.codingChallenges;
      session.skillGaps = aiContent.skillGaps;
      session.preparationPlan = aiContent.preparationPlan;
      session.resumeQuestions = aiContent.resumeQuestions;
      session.status = "completed";
      session.generatedAt = new Date();

      await session.save();

      // Deduct credits after successful generation
      let creditsRemaining = 0;
      try {
        const deductionResult = await deductCredits(
          userMongoId,
          JOB_PREP_CREDIT_COST,
          "Job Prep Generation",
          {
            feature: "Job Prep",
            sessionId: session._id.toString(),
            jobRole: input.jobRole,
          }
        );

        if (!deductionResult.success) {
          // This shouldn't happen as we checked credits before, but log it
          console.error("Credit deduction failed after generation:", deductionResult);
        } else {
          creditsRemaining = deductionResult.newBalance;
        }
      } catch (creditError) {
        // Log error but don't fail the request - user already got their content
        console.error("Error deducting credits:", creditError);
      }

      // Return clean, serializable data (avoid circular references)
      const responseData = {
        sessionId: session._id.toString(),
        extractedSkills: aiContent.extractedSkills,
        interviewQuestions: aiContent.interviewQuestions,
        codingChallenges: aiContent.codingChallenges,
        skillGaps: aiContent.skillGaps,
        preparationPlan: aiContent.preparationPlan,
        resumeQuestions: aiContent.resumeQuestions,
      };

      return {
        success: true,
        message: "AI job preparation generated successfully!",
        data: sanitizeForSerialization(responseData),
        creditsRemaining, // Include remaining credits in response
      };
    } catch (error) {
      // Update session with error
      session.status = "failed";
      session.errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
      await session.save();

      throw error;
    }
  } catch (error) {
    console.error("Error generating job prep:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to generate job preparation. Please try again.",
    };
  }
}

/**
 * Generate AI content using Gemini
 */
async function generateAIContent(
  jobDescription: string,
  resumeData: ParsedResumeData | null,
  jobRole?: string,
  yearsOfExperience?: number
): Promise<AIGeneratedContent> {
  const resumeContext = resumeData
    ? `
CANDIDATE RESUME INFORMATION:
Skills: ${resumeData.skills.join(", ")}
Technologies: ${resumeData.technologies.join(", ")}
Years of Experience: ${resumeData.yearsOfExperience || "Not specified"}
Projects: ${resumeData.projects.map(p => `${p.name} (${p.technologies.join(", ")})`).join("; ")}
Experience: ${resumeData.experience.map(e => `${e.title} at ${e.company}`).join("; ")}
`
    : "No resume provided.";

  const prompt = `You are an expert technical interview preparation coach. Your task is to analyze a job description and create a comprehensive, personalized interview preparation plan.

JOB DESCRIPTION:
${jobDescription}

${jobRole ? `JOB ROLE: ${jobRole}` : ""}
${yearsOfExperience !== undefined ? `CANDIDATE YEARS OF EXPERIENCE: ${yearsOfExperience}` : ""}

${resumeContext}

Generate a comprehensive interview preparation plan in JSON format with the following structure:

{
  "extractedSkills": [array of 8-12 key technical skills required for this job],
  "interviewQuestions": [
    {
      "question": "specific technical question",
      "expectedAnswer": "comprehensive answer with key points",
      "category": "category like React, System Design, Algorithms, etc.",
      "difficulty": "Easy|Medium|Hard"
    }
    // Generate 12-15 questions covering different categories
  ],
  "codingChallenges": [
    {
      "title": "challenge title",
      "description": "detailed description of the coding task",
      "difficulty": "Easy|Medium|Hard",
      "technologies": [array of relevant technologies],
      "testCases": [array of 2-3 example test cases or requirements]
    }
    // Generate 3-4 coding challenges relevant to the role
  ],
  "skillGaps": [
    {
      "skill": "skill name",
      "status": "strong|missing|weak",
      "recommendation": "specific actionable advice for improvement",
      "weaknessType": "keyword|formatting|experience|ats",
      "severity": "critical|moderate|minor",
      "resumeContext": "where in resume this appears or what's specifically missing"
    }
    // Generate 12-15 skill gaps including resume weaknesses
    // IMPORTANT: Include comprehensive weakness detection covering:
    // 1. MISSING KEYWORDS (weaknessType: "keyword", severity based on importance):
    //    - Identify job description keywords/skills not found in resume
    //    - Flag missing technical skills, tools, frameworks mentioned in job
    //    - Note missing industry buzzwords or certifications
    //    - Mark as "critical" if required skill, "moderate" if preferred, "minor" if nice-to-have
    //
    // 2. FORMATTING & STRUCTURE ISSUES (weaknessType: "formatting"):
    //    - Unclear or generic job titles (e.g., "Developer" instead of "Senior React Developer")
    //    - Missing dates, durations, or gaps in employment
    //    - Weak action verbs (e.g., "responsible for" instead of "led", "built", "architected")
    //    - Lack of quantifiable achievements (no metrics, numbers, or impact statements)
    //    - Vague or overly brief descriptions
    //    - Mark as "critical" for major issues, "moderate" for improvements, "minor" for polish
    //
    // 3. EXPERIENCE GAPS/MISMATCHES (weaknessType: "experience"):
    //    - Years of experience doesn't align with job requirements
    //    - Seniority level mismatch (junior resume for senior role)
    //    - Responsibilities don't match job description scope
    //    - Missing leadership/team management for senior roles
    //    - Lack of relevant domain experience
    //    - Mark as "critical" for major mismatches, "moderate" for partial matches
    //
    // 4. ATS OPTIMIZATION ISSUES (weaknessType: "ats"):
    //    - Skills mentioned only in paragraphs/sentences (should be in bullet points or skills section)
    //    - Missing standard section headers (Skills, Experience, Education, Projects)
    //    - Inconsistent formatting that could confuse parsers
    //    - Skills written as sentences instead of keywords
    //    - Missing exact keyword matches for required skills
    //    - Mark as "moderate" for ATS issues (rarely critical but important)
  ],
  "preparationPlan": [
    {
      "day": 1,
      "title": "day title",
      "topics": [array of topics to cover],
      "tasks": [array of specific tasks to complete]
    }
    // Generate 5-7 day preparation plan
  ],
  "resumeQuestions": [
    {
      "question": "behavioral or project-based question",
      "relatedProject": "project name from resume if applicable",
      "category": "category like Behavioral, Project Experience, etc."
    }
    // Generate 5-8 resume-based questions if resume provided
    // Otherwise, generate common behavioral questions for the role
  ]
}

IMPORTANT GUIDELINES:
1. Make questions specific to the technologies and requirements in the job description
2. Vary difficulty levels (mix of Easy, Medium, Hard)
3. RESUME WEAKNESS DETECTION (CRITICAL):
   - If resume is provided, perform comprehensive weakness analysis
   - Identify ALL four types of weaknesses: keywords, formatting, experience, ATS
   - For EACH weakness, provide specific, actionable recommendations
   - Include "resumeContext" showing exactly where the issue is or what's missing
   - Assign appropriate severity levels based on impact on job prospects
   - Be thorough but constructive - help the candidate improve their resume
4. If resume is provided, create questions about specific projects mentioned
5. If no resume, create general skill gap analysis and behavioral questions for the role
6. Make the preparation plan realistic and actionable
7. Focus on practical, interview-relevant content
8. Return ONLY valid JSON, no markdown or explanations`;

  try {
    const aiContent = await generateStructuredContentWithRetry<AIGeneratedContent>(prompt);

    // Validate and sanitize the response
    return {
      extractedSkills: Array.isArray(aiContent.extractedSkills) ? aiContent.extractedSkills.slice(0, 15) : [],
      interviewQuestions: Array.isArray(aiContent.interviewQuestions) ? aiContent.interviewQuestions.slice(0, 20) : [],
      codingChallenges: Array.isArray(aiContent.codingChallenges) ? aiContent.codingChallenges.slice(0, 5) : [],
      skillGaps: Array.isArray(aiContent.skillGaps) ? aiContent.skillGaps.slice(0, 12) : [],
      preparationPlan: Array.isArray(aiContent.preparationPlan) ? aiContent.preparationPlan.slice(0, 10) : [],
      resumeQuestions: Array.isArray(aiContent.resumeQuestions) ? aiContent.resumeQuestions.slice(0, 10) : [],
    };
  } catch (error) {
    console.error("Error generating AI content:", error);
    throw new Error("Failed to generate interview preparation content. Please try again.");
  }
}

/**
 * Get a specific job prep session by ID
 * @param sessionId - The session ID
 * @returns Session data
 */
export async function getJobPrepSession(sessionId: string) {
  try {
    const { userMongoId } = await getCurrentUserRole();

    if (!userMongoId || typeof userMongoId !== "string") {
      return {
        success: false,
        message: "You must be logged in to view sessions.",
      };
    }

    await connectToDatabase();

    const session = (await JobPrepSession.findById(sessionId).lean()) as any;

    if (!session) {
      return {
        success: false,
        message: "Session not found.",
      };
    }

    // Verify user owns this session
    if (session.userId?.toString() !== (userMongoId as string)) {
      return {
        success: false,
        message: "You don't have permission to view this session.",
      };
    }

    const sessionData = {
      id: session._id.toString(),
      jobDescription: session.jobDescription,
      resumeText: session.resumeText,
      resumeId: session.resumeId,
      jobRole: session.jobRole,
      yearsOfExperience: session.yearsOfExperience,
      extractedSkills: session.extractedSkills || [],
      interviewQuestions: session.interviewQuestions || [],
      codingChallenges: session.codingChallenges || [],
      skillGaps: session.skillGaps || [],
      preparationPlan: session.preparationPlan || [],
      resumeQuestions: session.resumeQuestions || [],
      tailoredResume: session.tailoredResume || null,
      progress: session.progress || {
        questionsPracticed: [],
        challengesCompleted: [],
        studyPlanDaysCompleted: [],
        currentStep: 1,
      },
      viewMode: session.viewMode || "step-by-step",
      status: session.status,
      createdAt: session.createdAt?.toISOString?.() || session.createdAt,
      generatedAt: session.generatedAt?.toISOString?.() || session.generatedAt,
    };

    return {
      success: true,
      data: sanitizeForSerialization(sessionData),
    };
  } catch (error) {
    console.error("Error fetching session:", error);
    return {
      success: false,
      message: "Failed to fetch session.",
    };
  }
}

/**
 * Delete a job prep session
 * @param sessionId - The session ID to delete
 * @returns Success status
 */
export async function deleteJobPrepSession(sessionId: string) {
  try {
    const { userMongoId } = await getCurrentUserRole();

    if (!userMongoId || typeof userMongoId !== "string") {
      return {
        success: false,
        message: "You must be logged in to delete sessions.",
      };
    }

    await connectToDatabase();

    const session = await JobPrepSession.findById(sessionId);

    if (!session) {
      return {
        success: false,
        message: "Session not found.",
      };
    }

    // Verify user owns this session
    if (session.userId.toString() !== (userMongoId as string)) {
      return {
        success: false,
        message: "You don't have permission to delete this session.",
      };
    }

    await JobPrepSession.findByIdAndDelete(sessionId);

    return {
      success: true,
      message: "Session deleted successfully.",
    };
  } catch (error) {
    console.error("Error deleting session:", error);
    return {
      success: false,
      message: "Failed to delete session.",
    };
  }
}
