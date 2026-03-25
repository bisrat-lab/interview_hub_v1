"use server";

import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import EditorialSolution from "@/lib/models/editorialSolution.model";
import { sanitizeForSerialization } from "@/lib/ai/openaiService";
import { getCurrentUserRole } from "@/lib/clerk/getCurentRole";

/**
 * Get editorial solution(s) for a specific challenge
 * @param challengeId - ID of the challenge
 * @param language - Optional: filter by language
 * @returns Editorial solutions for this challenge
 */
export async function getEditorialSolutions(challengeId: string, language?: string) {
  try {
    await connectToDatabase();

    const query: any = { challengeId };
    if (language) {
      query.language = language;
    }

    const solutions = await EditorialSolution.find(query)
      .sort({ isPrimary: -1, upvotes: -1 }) // Primary solutions first, then by upvotes
      .lean();

    if (!solutions || solutions.length === 0) {
      return {
        success: true,
        data: [],
        message: "No editorial solutions available yet.",
      };
    }

    return sanitizeForSerialization({
      success: true,
      data: solutions,
    });
  } catch (error) {
    console.error("Error fetching editorial solutions:", error);
    return {
      success: false,
      message: "Failed to fetch editorial solutions.",
      data: [],
    };
  }
}

/**
 * Get the primary (recommended) editorial solution for a challenge
 * @param challengeId - ID of the challenge
 * @param language - Optional: preferred language
 * @returns Primary editorial solution
 */
export async function getPrimaryEditorialSolution(challengeId: string, language?: string) {
  try {
    await connectToDatabase();

    const query: any = { challengeId, isPrimary: true };
    if (language) {
      query.language = language;
    }

    let solution = await EditorialSolution.findOne(query).lean();

    // If no solution in preferred language, get any primary solution
    if (!solution && language) {
      solution = await EditorialSolution.findOne({
        challengeId,
        isPrimary: true,
      }).lean();
    }

    // If still no primary solution, get any solution for this challenge
    if (!solution) {
      solution = await EditorialSolution.findOne({ challengeId })
        .sort({ upvotes: -1 })
        .lean();
    }

    if (!solution) {
      return {
        success: true,
        data: null,
        message: "No editorial solution available yet.",
      };
    }

    return sanitizeForSerialization({
      success: true,
      data: solution,
    });
  } catch (error) {
    console.error("Error fetching primary editorial solution:", error);
    return {
      success: false,
      message: "Failed to fetch editorial solution.",
      data: null,
    };
  }
}

/**
 * Get editorial solutions by topic/category
 * @param topic - Topic name (e.g., "Two Pointers", "Dynamic Programming")
 * @returns Editorial solutions for this topic
 */
export async function getEditorialsByTopic(topic: string) {
  try {
    await connectToDatabase();

    const solutions = await EditorialSolution.find({
      relatedTopics: topic,
    })
      .sort({ difficulty: 1, upvotes: -1 })
      .select("challengeId language difficulty approach timeComplexity spaceComplexity")
      .lean();

    return sanitizeForSerialization({
      success: true,
      data: solutions,
    });
  } catch (error) {
    console.error("Error fetching editorials by topic:", error);
    return {
      success: false,
      message: "Failed to fetch editorial solutions.",
      data: [],
    };
  }
}

/**
 * Get related challenges for a given challenge
 * @param challengeId - ID of the current challenge
 * @returns Related challenge IDs with their editorial info
 */
export async function getRelatedChallenges(challengeId: string) {
  try {
    await connectToDatabase();

    // Find the current challenge's editorial to get related challenges
    const currentSolution = await EditorialSolution.findOne({
      challengeId,
      isPrimary: true,
    })
      .select("relatedChallenges relatedTopics")
      .lean();

    if (!currentSolution || !Array.isArray(currentSolution) && !currentSolution.relatedChallenges?.length) {
      return {
        success: true,
        data: [],
        message: "No related challenges found.",
      };
    }

    // Type guard: ensure currentSolution is not an array
    if (Array.isArray(currentSolution)) {
      return {
        success: true,
        data: [],
        message: "No related challenges found.",
      };
    }

    // Get editorials for related challenges
    const relatedSolutions = await EditorialSolution.find({
      challengeId: { $in: currentSolution.relatedChallenges || [] },
      isPrimary: true,
    })
      .select("challengeId difficulty approach relatedTopics")
      .lean();

    return sanitizeForSerialization({
      success: true,
      data: relatedSolutions,
    });
  } catch (error) {
    console.error("Error fetching related challenges:", error);
    return {
      success: false,
      message: "Failed to fetch related challenges.",
      data: [],
    };
  }
}

/**
 * Upvote an editorial solution (for future feature)
 * @param solutionId - MongoDB _id of the editorial solution
 * @returns Updated solution
 */
export async function upvoteEditorialSolution(solutionId: string) {
  try {
    const { userId } = await getCurrentUserRole();

    if (!userId) {
      return {
        success: false,
        message: "You must be logged in to upvote.",
      };
    }

    await connectToDatabase();

    const solution = await EditorialSolution.findByIdAndUpdate(
      solutionId,
      { $inc: { upvotes: 1 } },
      { new: true }
    ).lean();

    if (!solution) {
      return {
        success: false,
        message: "Editorial solution not found.",
      };
    }

    return sanitizeForSerialization({
      success: true,
      message: "Upvoted successfully!",
      data: solution,
    });
  } catch (error) {
    console.error("Error upvoting editorial solution:", error);
    return {
      success: false,
      message: "Failed to upvote.",
    };
  }
}

/**
 * Create a new editorial solution (Admin only - for seeding/management)
 * @param solutionData - Editorial solution data
 * @returns Created solution
 */
export async function createEditorialSolution(solutionData: {
  challengeId: string;
  language: string;
  code: string;
  explanation: string;
  timeComplexity: string;
  spaceComplexity: string;
  approach: string;
  difficulty: "Easy" | "Medium" | "Hard";
  keyInsights?: string[];
  isPrimary?: boolean;
  alternatives?: any[];
  relatedTopics?: string[];
  relatedChallenges?: string[];
  commonMistakes?: string[];
  optimizationTips?: string[];
  interviewTips?: string[];
}) {
  try {
    const { role } = await getCurrentUserRole();

    if (role !== "admin") {
      return {
        success: false,
        message: "Admin access required.",
      };
    }

    await connectToDatabase();

    const solution = await EditorialSolution.create(solutionData);

    return sanitizeForSerialization({
      success: true,
      message: "Editorial solution created.",
      data: solution,
    });
  } catch (error) {
    console.error("Error creating editorial solution:", error);
    return {
      success: false,
      message: "Failed to create editorial solution.",
    };
  }
}

/**
 * Update an existing editorial solution (Admin only)
 * @param solutionId - MongoDB _id of the solution
 * @param updates - Fields to update
 * @returns Updated solution
 */
export async function updateEditorialSolution(solutionId: string, updates: any) {
  try {
    const { role } = await getCurrentUserRole();

    if (role !== "admin") {
      return {
        success: false,
        message: "Admin access required.",
      };
    }

    await connectToDatabase();

    const solution = await EditorialSolution.findByIdAndUpdate(solutionId, updates, {
      new: true,
    }).lean();

    if (!solution) {
      return {
        success: false,
        message: "Editorial solution not found.",
      };
    }

    return sanitizeForSerialization({
      success: true,
      message: "Editorial solution updated.",
      data: solution,
    });
  } catch (error) {
    console.error("Error updating editorial solution:", error);
    return {
      success: false,
      message: "Failed to update editorial solution.",
    };
  }
}
