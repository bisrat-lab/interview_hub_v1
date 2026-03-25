"use server";

import { openai } from "./openaiService";
import JobPrepSession from "../models/jobPrep.model";
import { connectToDatabase } from "../mongoDb/mongoose";
import { getCurrentUserRole } from "../clerk/getCurentRole";
import { checkCredits, deductCredits } from "@/lib/billing/credits";

// Credit cost for Tailored Resume generation
const TAILORED_RESUME_CREDIT_COST = 3;

interface TailoredResumeSection {
  name: string;
  original: string;
  optimized: string;
  changes: string[];
  reasoning: string;
  userAction?: "accepted" | "rejected" | "edited";
}

interface TailoredResumeResult {
  sections: TailoredResumeSection[];
  summary: {
    keywordsAdded: string[];
    verbsStrengthened: number;
    metricsAdded: number;
  };
}

/**
 * Generate a tailored resume optimized for a specific job description
 */
export async function generateTailoredResume(sessionId: string) {
  try {
    const { userMongoId } = await getCurrentUserRole();
    if (!userMongoId) {
      return {
        success: false,
        message: "You must be logged in to generate a tailored resume",
      };
    }

    await connectToDatabase();

    // Fetch the job prep session
    const session = await JobPrepSession.findOne({
      _id: sessionId,
      userId: userMongoId,
    }).lean() as any;

    if (!session) {
      return { success: false, message: "Job prep session not found" };
    }

    const resumeText = session.resumeText;
    const jobDescription = session.jobDescription;

    if (!resumeText) {
      return {
        success: false,
        message: "No resume found in this session to optimize",
      };
    }

    // Check if already generated
    if (session.tailoredResume?.generated) {
      return {
        success: false,
        message: "Tailored resume already generated for this session",
        data: session.tailoredResume,
      };
    }

    // Check if user has enough credits (3 credits required for Tailored Resume)
    const hasEnoughCredits = await checkCredits(userMongoId as string, TAILORED_RESUME_CREDIT_COST);
    if (!hasEnoughCredits) {
      return {
        success: false,
        message: "Insufficient credits. You need 3 credits to generate a tailored resume. Please purchase more credits or upgrade your subscription.",
        insufficientCredits: true,
        creditsNeeded: TAILORED_RESUME_CREDIT_COST,
      };
    }

    // Generate tailored resume using OpenAI
    const prompt = `You are an expert resume optimization specialist and ATS (Applicant Tracking System) expert.

Your task is to analyze the user's resume and optimize it specifically for the given job description. You should create an improved version that:
1. Includes relevant keywords from the job description that are missing
2. Uses strong action verbs and quantifiable metrics
3. Formats content to be ATS-friendly
4. Maintains honesty - DO NOT fabricate experience or skills
5. Reorganizes or rephrases existing content to better match the job requirements

**Job Description:**
${jobDescription}

**User's Original Resume:**
${resumeText}

**Instructions:**
Break the resume into logical sections (e.g., Summary, Experience, Skills, Education, Projects, etc.) and provide:
1. The original text of each section
2. An optimized version of that section
3. A list of specific changes made (e.g., "Added keyword 'React'", "Replaced 'worked on' with 'developed'", "Added metric: 30% performance improvement")
4. Reasoning for why these changes improve the resume for this specific job

Also provide a summary of improvements:
- List of ATS keywords added from the job description
- Count of weak verbs replaced with strong action verbs
- Count of metrics/numbers added to quantify achievements

Return the response in the following JSON format:
{
  "sections": [
    {
      "name": "Section name (e.g., Summary, Experience, Skills)",
      "original": "Original text from user's resume",
      "optimized": "Improved version of the text",
      "changes": ["Change 1", "Change 2", ...],
      "reasoning": "Why these changes help for this job"
    },
    ...
  ],
  "summary": {
    "keywordsAdded": ["keyword1", "keyword2", ...],
    "verbsStrengthened": <number>,
    "metricsAdded": <number>
  }
}

IMPORTANT:
- Do NOT fabricate experience, skills, or accomplishments
- Only enhance existing content or add relevant keywords where they naturally fit
- Maintain the truthfulness and integrity of the original resume
- Each section should be a complete, ready-to-use piece of text`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error("No content received from OpenAI");
    }

    const tailoredData: TailoredResumeResult = JSON.parse(content);

    // Update the session with tailored resume data
    await JobPrepSession.findByIdAndUpdate(sessionId, {
      tailoredResume: {
        generated: true,
        sections: tailoredData.sections,
        summary: tailoredData.summary,
        generatedAt: new Date(),
      },
    });

    // Deduct credits after successful generation
    let creditsRemaining = 0;
    try {
      const deductionResult = await deductCredits(
        userMongoId as string,
        TAILORED_RESUME_CREDIT_COST,
        "Tailored Resume Generation",
        {
          feature: "Tailored Resume",
          sessionId: sessionId,
        }
      );

      if (!deductionResult.success) {
        console.error("Credit deduction failed after generation:", deductionResult);
      } else {
        creditsRemaining = deductionResult.newBalance;
      }
    } catch (creditError) {
      // Log error but don't fail the request - user already got their content
      console.error("Error deducting credits:", creditError);
    }

    return {
      success: true,
      message: "Tailored resume generated successfully",
      data: {
        generated: true,
        sections: tailoredData.sections,
        summary: tailoredData.summary,
        generatedAt: new Date().toISOString(),
      },
      creditsRemaining,
    };
  } catch (error) {
    console.error("Error generating tailored resume:", error);
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to generate tailored resume",
    };
  }
}

/**
 * Update user action for a specific section (accept, reject, or edit)
 */
export async function updateSectionAction(
  sessionId: string,
  sectionIndex: number,
  action: "accepted" | "rejected" | "edited",
  editedText?: string
) {
  try {
    const { userMongoId } = await getCurrentUserRole();
    if (!userMongoId) {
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

    if (!session.tailoredResume?.sections[sectionIndex]) {
      return { success: false, message: "Section not found" };
    }

    // Update the user action
    session.tailoredResume.sections[sectionIndex].userAction = action;

    // If edited, update the optimized text
    if (action === "edited" && editedText) {
      session.tailoredResume.sections[sectionIndex].optimized = editedText;
    }

    await session.save();

    return {
      success: true,
      message: `Section ${action} successfully`,
    };
  } catch (error) {
    console.error("Error updating section action:", error);
    return {
      success: false,
      message: "Failed to update section",
    };
  }
}

/**
 * Get the final tailored resume (with all user decisions applied)
 */
export async function getFinalTailoredResume(sessionId: string) {
  try {
    const { userMongoId } = await getCurrentUserRole();
    if (!userMongoId) {
      return { success: false, message: "You must be logged in" };
    }

    await connectToDatabase();

    const session = await JobPrepSession.findOne({
      _id: sessionId,
      userId: userMongoId,
    }).lean() as any;

    if (!session) {
      return { success: false, message: "Session not found" };
    }

    if (!session.tailoredResume?.generated) {
      return {
        success: false,
        message: "No tailored resume generated yet",
      };
    }

    // Build final resume text from sections
    const sections = session.tailoredResume.sections;
    const finalResumeText = sections
      .map((section: any) => {
        // Use optimized text if accepted or edited, original if rejected
        if (section.userAction === "rejected") {
          return `${section.name}:\n${section.original}`;
        } else {
          return `${section.name}:\n${section.optimized}`;
        }
      })
      .join("\n\n");

    return {
      success: true,
      data: {
        resumeText: finalResumeText,
        sections: sections,
        summary: session.tailoredResume.summary,
      },
    };
  } catch (error) {
    console.error("Error getting final tailored resume:", error);
    return { success: false, message: "Failed to get final resume" };
  }
}
