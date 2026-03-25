"use server";

import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import ChallengeProgress, { ISolution } from "@/lib/models/challengeProgress.model";
import { getCurrentUserRole } from "@/lib/clerk/getCurentRole";
import { sanitizeForSerialization } from "@/lib/ai/openaiService";
import User from "@/lib/models/user.model";

/**
 * Get progress for a specific challenge for the current user
 * @param challengeId - ID of the challenge
 * @returns User's progress for this challenge
 */
export async function getChallengeProgress(challengeId: string) {
  try {
    const { userId, userMongoId } = await getCurrentUserRole();

    if (!userId || !userMongoId) {
      return {
        success: false,
        message: "You must be logged in to track progress.",
        data: null,
      };
    }

    await connectToDatabase();

    const progress = await ChallengeProgress.findOne({
      userId: userMongoId,
      challengeId,
    }).lean();

    if (!progress) {
      return {
        success: true,
        data: {
          status: "not_started",
          totalAttempts: 0,
          hintsUsed: [],
          solutions: [],
        },
      };
    }

    return sanitizeForSerialization({
      success: true,
      data: progress,
    });
  } catch (error) {
    console.error("Error fetching challenge progress:", error);
    return {
      success: false,
      message: "Failed to fetch progress.",
      data: null,
    };
  }
}

/**
 * Get all progress for the current user
 * @returns Array of all user's challenge progress
 */
export async function getAllChallengeProgress() {
  try {
    const { userId, userMongoId } = await getCurrentUserRole();

    if (!userId || !userMongoId) {
      return {
        success: false,
        message: "You must be logged in to view progress.",
        data: [],
      };
    }

    await connectToDatabase();

    const allProgress = await ChallengeProgress.find({
      userId: userMongoId,
    })
      .sort({ lastAttemptedAt: -1 })
      .lean();

    return sanitizeForSerialization({
      success: true,
      data: allProgress,
    });
  } catch (error) {
    console.error("Error fetching all progress:", error);
    return {
      success: false,
      message: "Failed to fetch progress.",
      data: [],
    };
  }
}

/**
 * Save a solution attempt for a challenge
 * @param challengeId - ID of the challenge
 * @param solution - Solution details
 * @returns Updated progress
 */
export async function saveSolutionAttempt(
  challengeId: string,
  solution: {
    code: string;
    language: string;
    testsPassed: number;
    testsTotal: number;
    executionTime?: number;
  }
) {
  try {
    const { userId, userMongoId } = await getCurrentUserRole();

    if (!userId || !userMongoId) {
      return {
        success: false,
        message: "You must be logged in to save progress.",
      };
    }

    await connectToDatabase();

    const isSolved = solution.testsPassed === solution.testsTotal && solution.testsTotal > 0;
    const now = new Date();

    const solutionData: ISolution = {
      code: solution.code,
      language: solution.language,
      timestamp: now,
      testsPassed: solution.testsPassed,
      testsTotal: solution.testsTotal,
      executionTime: solution.executionTime,
    };

    // Find existing progress or create new
    let progress = await ChallengeProgress.findOne({
      userId: userMongoId,
      challengeId,
    });

    if (progress) {
      // Update existing progress
      progress.solutions.push(solutionData);
      progress.totalAttempts += 1;
      progress.lastAttemptedAt = now;

      // Update status
      if (isSolved && progress.status !== "solved") {
        progress.status = "solved";
        progress.solvedAt = now;
      } else if (progress.status === "not_started") {
        progress.status = "attempted";
      }

      // Update best solution if this is better
      if (
        isSolved &&
        solution.executionTime &&
        (!progress.bestSolution || solution.executionTime < progress.bestSolution.executionTime)
      ) {
        progress.bestSolution = {
          code: solution.code,
          language: solution.language,
          timestamp: now,
          executionTime: solution.executionTime,
        };
      }

      await progress.save();
    } else {
      // Create new progress
      progress = await ChallengeProgress.create({
        userId: userMongoId,
        challengeId,
        status: isSolved ? "solved" : "attempted",
        solutions: [solutionData],
        totalAttempts: 1,
        firstAttemptedAt: now,
        lastAttemptedAt: now,
        solvedAt: isSolved ? now : undefined,
        bestSolution:
          isSolved && solution.executionTime
            ? {
                code: solution.code,
                language: solution.language,
                timestamp: now,
                executionTime: solution.executionTime,
              }
            : undefined,
      });
    }

    return sanitizeForSerialization({
      success: true,
      message: isSolved ? "Challenge solved!" : "Progress saved.",
      data: progress,
    });
  } catch (error) {
    console.error("Error saving solution attempt:", error);
    return {
      success: false,
      message: "Failed to save progress.",
    };
  }
}

/**
 * Mark a hint as used for a challenge
 * @param challengeId - ID of the challenge
 * @param hintIndex - Index of the hint (0-based)
 * @returns Updated progress
 */
export async function markHintUsed(challengeId: string, hintIndex: number) {
  try {
    const { userId, userMongoId } = await getCurrentUserRole();

    if (!userId || !userMongoId) {
      return {
        success: false,
        message: "You must be logged in to use hints.",
      };
    }

    await connectToDatabase();

    let progress = await ChallengeProgress.findOne({
      userId: userMongoId,
      challengeId,
    });

    if (!progress) {
      // Create new progress if doesn't exist
      progress = await ChallengeProgress.create({
        userId: userMongoId,
        challengeId,
        status: "attempted",
        hintsUsed: [hintIndex],
        totalAttempts: 0,
        lastAttemptedAt: new Date(),
      });
    } else {
      // Add hint if not already used
      if (!progress.hintsUsed.includes(hintIndex)) {
        progress.hintsUsed.push(hintIndex);
        await progress.save();
      }
    }

    return sanitizeForSerialization({
      success: true,
      data: progress,
    });
  } catch (error) {
    console.error("Error marking hint as used:", error);
    return {
      success: false,
      message: "Failed to save hint usage.",
    };
  }
}

/**
 * Save personal notes for a challenge
 * @param challengeId - ID of the challenge
 * @param notes - User's notes
 * @returns Updated progress
 */
export async function saveChallengNotes(challengeId: string, notes: string) {
  try {
    const { userId, userMongoId } = await getCurrentUserRole();

    if (!userId || !userMongoId) {
      return {
        success: false,
        message: "You must be logged in to save notes.",
      };
    }

    await connectToDatabase();

    const progress = await ChallengeProgress.findOneAndUpdate(
      { userId: userMongoId, challengeId },
      { notes },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    return sanitizeForSerialization({
      success: true,
      message: "Notes saved.",
      data: progress,
    });
  } catch (error) {
    console.error("Error saving notes:", error);
    return {
      success: false,
      message: "Failed to save notes.",
    };
  }
}

/**
 * Get progress statistics for the current user
 * @returns Overall progress statistics
 */
export async function getChallengeStats() {
  try {
    const { userId, userMongoId } = await getCurrentUserRole();

    if (!userId || !userMongoId) {
      return {
        success: false,
        message: "You must be logged in to view stats.",
      };
    }

    await connectToDatabase();

    const totalAttempted = await ChallengeProgress.countDocuments({
      userId: userMongoId,
      status: { $in: ["attempted", "solved"] },
    });

    const totalSolved = await ChallengeProgress.countDocuments({
      userId: userMongoId,
      status: "solved",
    });

    const recentProgress = await ChallengeProgress.find({
      userId: userMongoId,
    })
      .sort({ lastAttemptedAt: -1 })
      .limit(5)
      .select("challengeId status lastAttemptedAt")
      .lean();

    // Count by difficulty (will need to match with challenge data)
    const solvedChallenges = await ChallengeProgress.find({
      userId: userMongoId,
      status: "solved",
    })
      .select("challengeId")
      .lean();

    return sanitizeForSerialization({
      success: true,
      data: {
        totalAttempted,
        totalSolved,
        successRate: totalAttempted > 0 ? (totalSolved / totalAttempted) * 100 : 0,
        recentActivity: recentProgress,
        solvedChallengeIds: solvedChallenges.map((p) => p.challengeId),
      },
    });
  } catch (error) {
    console.error("Error fetching challenge stats:", error);
    return {
      success: false,
      message: "Failed to fetch statistics.",
    };
  }
}

/**
 * Reset progress for a specific challenge (for practice)
 * @param challengeId - ID of the challenge
 * @returns Success status
 */
export async function resetChallengeProgress(challengeId: string) {
  try {
    const { userId, userMongoId } = await getCurrentUserRole();

    if (!userId || !userMongoId) {
      return {
        success: false,
        message: "You must be logged in to reset progress.",
      };
    }

    await connectToDatabase();

    await ChallengeProgress.findOneAndDelete({
      userId: userMongoId,
      challengeId,
    });

    return {
      success: true,
      message: "Progress reset successfully.",
    };
  } catch (error) {
    console.error("Error resetting progress:", error);
    return {
      success: false,
      message: "Failed to reset progress.",
    };
  }
}
