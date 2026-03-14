import { cache } from "react";
import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import InterviewQuestion from "@/lib/models/InterviewQuestion.model";
import ProfessionQuestion from "@/lib/models/professionQuestion.model";

/**
 * SEO-Optimized Data Fetchers
 * Extended fetching functions for programmatic SEO pages
 */

/**
 * Get questions filtered by multiple criteria
 */
export const getQuestionsByFilters = cache(
  async (filters: {
    category?: string;
    level?: string;
    type?: string;
    limit?: number;
    sortBy?: "likes" | "createdAt" | "random";
    model?: "interview" | "profession";
  }) => {
    await connectToDatabase();

    const Model =
      filters.model === "profession" ? ProfessionQuestion : InterviewQuestion;

    const query: any = {};

    if (filters.category) {
      query.category = {
        $regex: new RegExp(`^${filters.category}$`, "i"),
      };
    }

    if (filters.level) {
      query.level = {
        $regex: new RegExp(`^${filters.level}$`, "i"),
      };
    }

    if (filters.type) {
      query.type = {
        $regex: new RegExp(`^${filters.type}$`, "i"),
      };
    }

    let queryBuilder = Model.find(query);

    // Apply sorting
    if (filters.sortBy === "likes") {
      queryBuilder = queryBuilder.sort({ likes: -1 });
    } else if (filters.sortBy === "createdAt") {
      queryBuilder = queryBuilder.sort({ createdAt: -1 });
    }

    // Apply limit
    if (filters.limit) {
      queryBuilder = queryBuilder.limit(filters.limit);
    }

    const questions = await queryBuilder.lean();
    return JSON.parse(JSON.stringify(questions));
  }
);

/**
 * Get total count of questions by filters (for pagination)
 */
export const getQuestionCount = cache(
  async (filters: {
    category?: string;
    level?: string;
    type?: string;
    model?: "interview" | "profession";
  }) => {
    await connectToDatabase();

    const Model =
      filters.model === "profession" ? ProfessionQuestion : InterviewQuestion;

    const query: any = {};

    if (filters.category) {
      query.category = {
        $regex: new RegExp(`^${filters.category}$`, "i"),
      };
    }

    if (filters.level) {
      query.level = {
        $regex: new RegExp(`^${filters.level}$`, "i"),
      };
    }

    if (filters.type) {
      query.type = {
        $regex: new RegExp(`^${filters.type}$`, "i"),
      };
    }

    return await Model.countDocuments(query);
  }
);

/**
 * Get unique categories from database (for dynamic route generation)
 */
export const getUniqueLanguageCategories = cache(async () => {
  await connectToDatabase();
  const categories = await InterviewQuestion.distinct("category");
  return categories;
});

/**
 * Get unique profession categories from database
 */
export const getUniqueProfessionCategories = cache(async () => {
  await connectToDatabase();
  const categories = await ProfessionQuestion.distinct("category");
  return categories;
});

/**
 * Get unique difficulty levels from database
 */
export const getUniqueDifficultyLevels = cache(async () => {
  await connectToDatabase();
  const levels = await InterviewQuestion.distinct("level");
  return levels;
});

/**
 * Get unique question types from database
 */
export const getUniqueQuestionTypes = cache(async () => {
  await connectToDatabase();
  const types = await InterviewQuestion.distinct("type");
  return types;
});

/**
 * Get all questions for a specific difficulty level (across all categories)
 */
export const getQuestionsByDifficulty = cache(
  async (level: string, limit?: number) => {
    await connectToDatabase();

    let query = InterviewQuestion.find({
      level: { $regex: new RegExp(`^${level}$`, "i") },
    });

    if (limit) {
      query = query.limit(limit);
    }

    const questions = await query.lean();
    return JSON.parse(JSON.stringify(questions));
  }
);

/**
 * Get all questions for a specific type (across all categories)
 */
export const getQuestionsByType = cache(
  async (type: string, limit?: number) => {
    await connectToDatabase();

    let query = InterviewQuestion.find({
      type: { $regex: new RegExp(`^${type}$`, "i") },
    });

    if (limit) {
      query = query.limit(limit);
    }

    const questions = await query.lean();
    return JSON.parse(JSON.stringify(questions));
  }
);

/**
 * Get popular questions (most liked) for a category
 */
export const getPopularQuestions = cache(
  async (category: string, limit: number = 10) => {
    await connectToDatabase();

    const questions = await InterviewQuestion.find({
      category: { $regex: new RegExp(`^${category}$`, "i") },
    })
      .sort({ likes: -1 })
      .limit(limit)
      .lean();

    return JSON.parse(JSON.stringify(questions));
  }
);

/**
 * Get latest questions for a category
 */
export const getLatestQuestions = cache(
  async (category: string, limit: number = 10) => {
    await connectToDatabase();

    const questions = await InterviewQuestion.find({
      category: { $regex: new RegExp(`^${category}$`, "i") },
    })
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    return JSON.parse(JSON.stringify(questions));
  }
);

/**
 * Get questions with pagination
 */
export const getQuestionsPaginated = cache(
  async (params: {
    category?: string;
    level?: string;
    type?: string;
    page?: number;
    pageSize?: number;
    model?: "interview" | "profession";
  }) => {
    await connectToDatabase();

    const {
      category,
      level,
      type,
      page = 1,
      pageSize = 20,
      model = "interview",
    } = params;

    const Model = model === "profession" ? ProfessionQuestion : InterviewQuestion;

    const query: any = {};

    if (category) {
      query.category = { $regex: new RegExp(`^${category}$`, "i") };
    }

    if (level) {
      query.level = { $regex: new RegExp(`^${level}$`, "i") };
    }

    if (type) {
      query.type = { $regex: new RegExp(`^${type}$`, "i") };
    }

    const skip = (page - 1) * pageSize;

    const [questions, total] = await Promise.all([
      Model.find(query).skip(skip).limit(pageSize).lean(),
      Model.countDocuments(query),
    ]);

    return {
      questions: JSON.parse(JSON.stringify(questions)),
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
        hasNext: page < Math.ceil(total / pageSize),
        hasPrev: page > 1,
      },
    };
  }
);
