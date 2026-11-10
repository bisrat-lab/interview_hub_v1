"use server";

import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import Resume from "@/lib/models/resume.model";
import User from "@/lib/models/user.model";
import { getCurrentUserRole } from "@/lib/clerk/getCurentRole";
import { getAuthorizedUser, isValidObjectId } from "@/lib/auth/guards";
import { parseResume, ParsedResumeData } from "@/lib/ai/parseResume";
import { sanitizeForSerialization } from "@/lib/ai/openaiService";
import mongoose from "mongoose";

/**
 * Get all resumes for the current user
 * @returns Array of user's resumes
 */
export async function getUserResumes() {
  try {
    const { userMongoId } = await getCurrentUserRole();

    if (!userMongoId || typeof userMongoId !== "string") {
      return {
        success: false,
        message: "You must be logged in to view resumes.",
        data: [],
      };
    }

    await connectToDatabase();

    const resumes = (await Resume.find({ userId: userMongoId as string })
      .sort({ isDefault: -1, lastUsedAt: -1, createdAt: -1 }) // Default first, then by usage, then by creation
      .lean()) as any[];

    return {
      success: true,
      data: sanitizeForSerialization(
        resumes.map((resume) => ({
          id: resume._id.toString(),
          name: resume.name,
          resumeText: resume.resumeText,
          isDefault: resume.isDefault,
          parsedData: resume.parsedData,
          lastUsedAt: resume.lastUsedAt,
          createdAt: resume.createdAt,
          updatedAt: resume.updatedAt,
        }))
      ),
    };
  } catch (error) {
    console.error("Error fetching user resumes:", error);
    return {
      success: false,
      message: "Failed to fetch resumes.",
      data: [],
    };
  }
}

/**
 * Get user's default resume
 * @returns Default resume or null
 */
export async function getDefaultResume() {
  try {
    const { userMongoId } = await getCurrentUserRole();

    if (!userMongoId || typeof userMongoId !== "string") {
      return {
        success: false,
        message: "You must be logged in to view default resume.",
        data: null,
      };
    }

    await connectToDatabase();

    const resume = (await Resume.findOne({
      userId: userMongoId as string,
      isDefault: true,
    }).lean()) as any;

    if (!resume) {
      return {
        success: true,
        data: null,
        message: "No default resume found.",
      };
    }

    return {
      success: true,
      data: sanitizeForSerialization({
        id: resume._id.toString(),
        name: resume.name,
        resumeText: resume.resumeText,
        isDefault: resume.isDefault,
        parsedData: resume.parsedData,
        lastUsedAt: resume.lastUsedAt,
        createdAt: resume.createdAt,
        updatedAt: resume.updatedAt,
      }),
    };
  } catch (error) {
    console.error("Error fetching default resume:", error);
    return {
      success: false,
      message: "Failed to fetch default resume.",
      data: null,
    };
  }
}

/**
 * Get a specific resume by ID
 * @param resumeId - The resume ID
 * @returns Resume data
 */
export async function getResumeById(resumeId: string) {
  try {
    const { userMongoId } = await getCurrentUserRole();

    if (!userMongoId || typeof userMongoId !== "string") {
      return {
        success: false,
        message: "You must be logged in to view resumes.",
        data: null,
      };
    }

    await connectToDatabase();

    const resume = (await Resume.findById(resumeId).lean()) as any;

    if (!resume) {
      return {
        success: false,
        message: "Resume not found.",
        data: null,
      };
    }

    // Verify user owns this resume
    if (resume.userId?.toString() !== (userMongoId as string)) {
      return {
        success: false,
        message: "You don't have permission to view this resume.",
        data: null,
      };
    }

    return {
      success: true,
      data: sanitizeForSerialization({
        id: resume._id.toString(),
        name: resume.name,
        resumeText: resume.resumeText,
        isDefault: resume.isDefault,
        parsedData: resume.parsedData,
        lastUsedAt: resume.lastUsedAt,
        createdAt: resume.createdAt,
        updatedAt: resume.updatedAt,
      }),
    };
  } catch (error) {
    console.error("Error fetching resume:", error);
    return {
      success: false,
      message: "Failed to fetch resume.",
      data: null,
    };
  }
}

/**
 * Create a new resume
 * @param name - Resume name (e.g., "My Frontend Resume")
 * @param resumeText - The resume content
 * @param makeDefault - Whether to set this as default resume
 * @returns Created resume data
 */
export async function createResume(
  name: string,
  resumeText: string,
  makeDefault: boolean = false
) {
  try {
    const { userMongoId } = await getCurrentUserRole();

    if (!userMongoId || typeof userMongoId !== "string") {
      return {
        success: false,
        message: "You must be logged in to create resumes.",
      };
    }

    // Validate input
    if (!name || name.trim().length === 0) {
      return {
        success: false,
        message: "Resume name is required.",
      };
    }

    if (!resumeText || resumeText.trim().length < 50) {
      return {
        success: false,
        message: "Resume text must be at least 50 characters long.",
      };
    }

    await connectToDatabase();

    // Parse resume to extract structured data
    let parsedData: ParsedResumeData | null = null;
    try {
      parsedData = await parseResume(resumeText);
    } catch (error) {
      console.error("Error parsing resume during creation:", error);
      // Continue without parsed data - not critical
    }

    // Create resume
    const resume = new Resume({
      userId: new mongoose.Types.ObjectId(userMongoId as string),
      name: name.trim(),
      resumeText: resumeText.trim(),
      isDefault: makeDefault,
      parsedData,
    });

    await resume.save();

    // If makeDefault, update user's defaultResumeId
    if (makeDefault) {
      await User.findByIdAndUpdate(userMongoId, {
        defaultResumeId: resume._id,
      });
    }

    return {
      success: true,
      message: "Resume created successfully!",
      data: {
        id: resume._id.toString(),
        name: resume.name,
        isDefault: resume.isDefault,
      },
    };
  } catch (error) {
    console.error("Error creating resume:", error);
    return {
      success: false,
      message: "Failed to create resume. Please try again.",
    };
  }
}

/**
 * Update an existing resume
 * @param resumeId - The resume ID to update
 * @param name - New resume name
 * @param resumeText - New resume content
 * @returns Updated resume data
 */
export async function updateResume(
  resumeId: string,
  name: string,
  resumeText: string
) {
  try {
    const { userMongoId } = await getCurrentUserRole();

    if (!userMongoId || typeof userMongoId !== "string") {
      return {
        success: false,
        message: "You must be logged in to update resumes.",
      };
    }

    // Validate input
    if (!name || name.trim().length === 0) {
      return {
        success: false,
        message: "Resume name is required.",
      };
    }

    if (!resumeText || resumeText.trim().length < 50) {
      return {
        success: false,
        message: "Resume text must be at least 50 characters long.",
      };
    }

    await connectToDatabase();

    const resume = await Resume.findById(resumeId);

    if (!resume) {
      return {
        success: false,
        message: "Resume not found.",
      };
    }

    // Verify user owns this resume
    if (resume.userId.toString() !== (userMongoId as string)) {
      return {
        success: false,
        message: "You don't have permission to update this resume.",
      };
    }

    // Re-parse resume if content changed
    let parsedData: ParsedResumeData | null = resume.parsedData || null;
    if (resumeText.trim() !== resume.resumeText) {
      try {
        parsedData = await parseResume(resumeText);
      } catch (error) {
        console.error("Error parsing resume during update:", error);
        // Keep old parsed data if new parsing fails
      }
    }

    // Update resume
    resume.name = name.trim();
    resume.resumeText = resumeText.trim();
    resume.parsedData = parsedData;

    await resume.save();

    return {
      success: true,
      message: "Resume updated successfully!",
      data: {
        id: resume._id.toString(),
        name: resume.name,
        isDefault: resume.isDefault,
      },
    };
  } catch (error) {
    console.error("Error updating resume:", error);
    return {
      success: false,
      message: "Failed to update resume. Please try again.",
    };
  }
}

/**
 * Delete a resume
 * @param resumeId - The resume ID to delete
 * @returns Success status
 */
export async function deleteResume(resumeId: string) {
  try {
    const { userMongoId } = await getCurrentUserRole();

    if (!userMongoId || typeof userMongoId !== "string") {
      return {
        success: false,
        message: "You must be logged in to delete resumes.",
      };
    }

    await connectToDatabase();

    const resume = await Resume.findById(resumeId);

    if (!resume) {
      return {
        success: false,
        message: "Resume not found.",
      };
    }

    // Verify user owns this resume
    if (resume.userId.toString() !== (userMongoId as string)) {
      return {
        success: false,
        message: "You don't have permission to delete this resume.",
      };
    }

    const wasDefault = resume.isDefault;

    // Delete the resume
    await Resume.findByIdAndDelete(resumeId);

    // If this was the default resume, clear user's defaultResumeId
    if (wasDefault) {
      await User.findByIdAndUpdate(userMongoId, {
        defaultResumeId: null,
      });
    }

    return {
      success: true,
      message: "Resume deleted successfully.",
    };
  } catch (error) {
    console.error("Error deleting resume:", error);
    return {
      success: false,
      message: "Failed to delete resume. Please try again.",
    };
  }
}

/**
 * Set a resume as the default resume
 * @param resumeId - The resume ID to set as default
 * @returns Success status
 */
export async function setDefaultResume(resumeId: string) {
  try {
    const { userMongoId } = await getCurrentUserRole();

    if (!userMongoId || typeof userMongoId !== "string") {
      return {
        success: false,
        message: "You must be logged in to set default resume.",
      };
    }

    await connectToDatabase();

    const resume = await Resume.findById(resumeId);

    if (!resume) {
      return {
        success: false,
        message: "Resume not found.",
      };
    }

    // Verify user owns this resume
    if (resume.userId.toString() !== (userMongoId as string)) {
      return {
        success: false,
        message: "You don't have permission to modify this resume.",
      };
    }

    // Set as default (pre-save middleware will unset other defaults)
    resume.isDefault = true;
    await resume.save();

    // Update user's defaultResumeId
    await User.findByIdAndUpdate(userMongoId, {
      defaultResumeId: resume._id,
    });

    return {
      success: true,
      message: "Default resume updated successfully!",
    };
  } catch (error) {
    console.error("Error setting default resume:", error);
    return {
      success: false,
      message: "Failed to set default resume. Please try again.",
    };
  }
}

/**
 * Update lastUsedAt timestamp for a resume
 * @param resumeId - The resume ID
 */
export async function updateResumeLastUsed(resumeId: string) {
  try {
    // Only the owner may touch their resume; the id may come from client input.
    const user = await getAuthorizedUser();
    if (!user?.userMongoId || !isValidObjectId(user.userMongoId) || !isValidObjectId(resumeId)) {
      return;
    }

    await connectToDatabase();
    await Resume.updateOne(
      { _id: resumeId, userId: user.userMongoId },
      { lastUsedAt: new Date() }
    );
  } catch (error) {
    console.error("Error updating resume lastUsedAt:", error);
    // Non-critical error, don't throw
  }
}
