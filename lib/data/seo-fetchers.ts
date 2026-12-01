import { cache } from "react";
import { unstable_cache } from "next/cache";
import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import InterviewQuestion from "@/lib/models/InterviewQuestion.model";
import ProfessionQuestion from "@/lib/models/professionQuestion.model";
import {
  buildQuestionFilter,
  mergeCategoryBreakdown,
  sortQuestionsBeginnerFirst,
  type CategoryBreakdownGroup,
  type CategoryBreakdownRow,
  type QuestionModelKind,
} from "@/lib/data/questionQuery";
import { LANGUAGE_CATEGORIES, findCategoryByDbValue } from "@/lib/seo/categories";

/**
 * SEO-Optimized Data Fetchers
 * Extended fetching functions for programmatic SEO pages
 *
 * React `cache()` compares arguments with Object.is, so a fresh object
 * literal never hits the cache. The public helpers below take an options
 * object for readability but delegate to cached functions keyed on
 * primitives, so generateMetadata and the page share one database read.
 */

/**
 * "beginnerFirst": level rank (Easy → Medium → Hard / Junior → Mid → Senior),
 * then most liked, then `_id`. Applied in memory over the full match set
 * (any `limit` is taken afterwards), so the result is deterministic.
 */
type SortBy = "likes" | "createdAt" | "random" | "beginnerFirst";

function modelFor(model: QuestionModelKind | undefined) {
  return model === "profession" ? ProfessionQuestion : InterviewQuestion;
}

const findQuestionsCached = cache(
  async (
    model: QuestionModelKind,
    category: string,
    level: string,
    type: string,
    sortBy: SortBy | "",
    limit: number
  ) => {
    await connectToDatabase();
    let queryBuilder = modelFor(model).find(buildQuestionFilter({ model, category, level, type }));

    if (sortBy === "likes") {
      queryBuilder = queryBuilder.sort({ likes: -1 });
    } else if (sortBy === "createdAt") {
      queryBuilder = queryBuilder.sort({ createdAt: -1 });
    }

    if (sortBy === "beginnerFirst") {
      const all = JSON.parse(JSON.stringify(await queryBuilder.lean()));
      const sorted = sortQuestionsBeginnerFirst(all, model, "likes");
      return limit > 0 ? sorted.slice(0, limit) : sorted;
    }

    if (limit > 0) {
      queryBuilder = queryBuilder.limit(limit);
    }

    const questions = await queryBuilder.lean();
    return JSON.parse(JSON.stringify(questions));
  }
);

/**
 * Get questions filtered by multiple criteria
 */
export function getQuestionsByFilters(filters: {
  category?: string;
  level?: string;
  type?: string;
  limit?: number;
  sortBy?: SortBy;
  model?: QuestionModelKind;
}) {
  return findQuestionsCached(
    filters.model ?? "interview",
    filters.category ?? "",
    filters.level ?? "",
    filters.type ?? "",
    filters.sortBy ?? "",
    filters.limit ?? 0
  );
}

const countQuestionsCached = cache(
  async (model: QuestionModelKind, category: string, level: string, type: string) => {
    await connectToDatabase();
    return await modelFor(model).countDocuments(buildQuestionFilter({ model, category, level, type }));
  }
);

/**
 * Get total count of questions by filters (for pagination)
 */
export function getQuestionCount(filters: {
  category?: string;
  level?: string;
  type?: string;
  model?: QuestionModelKind;
}): Promise<number> {
  return countQuestionsCached(
    filters.model ?? "interview",
    filters.category ?? "",
    filters.level ?? "",
    filters.type ?? ""
  );
}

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

export interface CategoryBreakdown {
  /** All language questions matching the level/type (same as countDocuments). */
  total: number;
  /** One entry per category page, with its full count and two sample titles. */
  groups: CategoryBreakdownGroup[];
}

/**
 * Question count per language page slug, merging legacy stored values
 * (e.g. "Node.js" into node). Stored categories with no page are skipped.
 */
export const getLanguageQuestionCounts = cache(() => aggregateLanguageQuestionCounts());

/**
 * Same counts as getLanguageQuestionCounts, held in the Next data cache for an
 * hour so the dynamically rendered homepage runs one aggregate per hour, not
 * per request. Creating a language question through the admin action
 * invalidates LANGUAGE_QUESTION_COUNTS_TAG; other writes show within the hour.
 */
export const LANGUAGE_QUESTION_COUNTS_TAG = "language-question-counts";

export const getCachedLanguageQuestionCounts = cache(
  unstable_cache(aggregateLanguageQuestionCounts, ["language-question-counts-v1"], {
    revalidate: 3600,
    tags: [LANGUAGE_QUESTION_COUNTS_TAG],
  })
);

async function aggregateLanguageQuestionCounts(): Promise<Record<string, number>> {
  await connectToDatabase();
  const rows: Array<{ _id: string | null; count: number }> = await InterviewQuestion.aggregate([
    { $group: { _id: "$category", count: { $sum: 1 } } },
  ]);
  const counts: Record<string, number> = {};
  for (const row of rows) {
    const category = findCategoryByDbValue("language", row._id);
    if (category) counts[category.slug] = (counts[category.slug] ?? 0) + row.count;
  }
  return counts;
}

/** Per stored role category: total questions and counts per lowercased level. */
export type RoleQuestionStats = Record<string, { total: number; levels: Record<string, number> }>;

/**
 * Question counts for the /interview/by-profession browse page, keyed by the
 * exact stored `category` value. Exact (case-sensitive) because the role page
 * lists `{ category: dbCategory }`, so a card's count always equals the number
 * of questions its page shows. Counts only: no question or answer content.
 *
 * Used by the browse page and the homepage role cards. Both render
 * dynamically (the layout reads auth), so the result is also kept in the Next
 * data cache for an hour: one aggregate per hour, not per request. Creating a
 * role question through the admin action invalidates ROLE_QUESTION_STATS_TAG,
 * so admin-published questions show up immediately; anything written outside
 * the app (scripts, direct DB edits) shows up within the hour.
 */
export const ROLE_QUESTION_STATS_TAG = "role-question-stats";

export const getRoleQuestionStats = cache(
  unstable_cache(aggregateRoleQuestionStats, ["role-question-stats-v1"], {
    revalidate: 3600,
    tags: [ROLE_QUESTION_STATS_TAG],
  })
);

async function aggregateRoleQuestionStats(): Promise<RoleQuestionStats> {
  await connectToDatabase();
  const rows: Array<{ _id: { c: unknown; l: string }; count: number }> = await ProfessionQuestion.aggregate([
    {
      $group: {
        _id: { c: "$category", l: { $toLower: { $trim: { input: { $ifNull: ["$level", ""] } } } } },
        count: { $sum: 1 },
      },
    },
  ]);
  const stats: RoleQuestionStats = {};
  for (const row of rows) {
    if (typeof row._id.c !== "string") continue;
    const entry = (stats[row._id.c] ??= { total: 0, levels: {} });
    entry.total += row.count;
    entry.levels[row._id.l] = (entry.levels[row._id.l] ?? 0) + row.count;
  }
  return stats;
}

const categoryBreakdownCached = cache(
  async (field: "level" | "type", value: string): Promise<CategoryBreakdown> => {
    await connectToDatabase();
    const rows: Array<{ _id: string | null; count: number; sampleQuestions: string[] }> =
      await InterviewQuestion.aggregate([
        { $match: buildQuestionFilter({ model: "interview", [field]: value }) },
        // Deterministic sample titles: oldest questions first.
        { $sort: { _id: 1 } },
        {
          $group: {
            _id: "$category",
            count: { $sum: 1 },
            sampleQuestions: { $firstN: { input: "$question", n: 2 } },
          },
        },
      ]);

    const normalized: CategoryBreakdownRow[] = rows.map((row) => ({
      category: row._id ?? null,
      count: row.count,
      sampleQuestions: row.sampleQuestions ?? [],
    }));

    return mergeCategoryBreakdown(
      normalized,
      (stored) => (stored ? findCategoryByDbValue("language", stored) : undefined),
      LANGUAGE_CATEGORIES.map((c) => c.slug)
    );
  }
);

/**
 * Language questions for one difficulty level or question type, grouped by
 * category page: full per-category counts plus two sample titles each.
 * One aggregation replaces the previous `find().limit(50)` + `countDocuments`,
 * which only ever showed the categories that happened to be in the first 50.
 * Returns titles only (no answers).
 */
export function getCategoryBreakdown(field: "level" | "type", value: string): Promise<CategoryBreakdown> {
  return categoryBreakdownCached(field, value);
}

/**
 * Get popular questions (most liked) for a category
 */
export const getPopularQuestions = cache(
  async (category: string, limit: number = 10) => {
    await connectToDatabase();

    const questions = await InterviewQuestion.find(buildQuestionFilter({ model: "interview", category }))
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

    const questions = await InterviewQuestion.find(buildQuestionFilter({ model: "interview", category }))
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
    model?: QuestionModelKind;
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

    const Model = modelFor(model);
    const query = buildQuestionFilter({ model, category, level, type });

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
