import { cache } from "react";
import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import InterviewQuestion from "@/lib/models/InterviewQuestion.model";
import ProfessionQuestion from "@/lib/models/professionQuestion.model";
import User from "@/lib/models/user.model";
import {
  buildQuestionFilter,
  selectGuestPublicQuestionIds,
  sortQuestionsBeginnerFirst,
  type QuestionModelKind,
} from "@/lib/data/questionQuery";
import type { InterviewQuestion as InterviewQuestionData } from "@/types";
import {
  NO_QUICK_ANSWER_PREVIEWS,
  getPilotCandidateIds,
  selectGuestQuickAnswerPreviews,
  type GuestQuickAnswerPreviews,
} from "@/lib/access/quickAnswerPreview";
import { isStrictGuestAccessPolicy } from "@/lib/access/guestAccessPolicy";

/**
 * The filter that defines a category's full question list (its main page).
 * Shared by the list fetchers and the guest-access selection, so the public
 * set is always drawn from exactly the questions the main page lists.
 */
function categoryListFilter(model: QuestionModelKind, dbCategory: string) {
  // Language: case-insensitive + known legacy values (e.g. "Node.js" on the
  // Node page), same as the count and filter-page queries. Profession: exact
  // match, unchanged.
  return model === "interview" ? buildQuestionFilter({ model, category: dbCategory }) : { category: dbCategory };
}

/**
 * Cached function to fetch all interview questions
 * Uses React cache() to deduplicate requests within the same render
 */
export const getCachedInterviewQuestions = cache(async () => {
  await connectToDatabase();
  const questions = await InterviewQuestion.find({}).lean();
  return JSON.parse(JSON.stringify(questions));
});

/**
 * Cached function to fetch interview questions filtered by category
 */
export const getCachedInterviewQuestionsByCategory = cache(
  async (category: string) => {
    await connectToDatabase();
    const questions = await InterviewQuestion.find(categoryListFilter("interview", category)).lean();
    // Beginner-first (Easy → Medium → Hard, then creation order). With this
    // order the category's guest-public questions are its first entries.
    return sortQuestionsBeginnerFirst<InterviewQuestionData>(JSON.parse(JSON.stringify(questions)), "interview");
  }
);

/**
 * Cached function to fetch all profession questions
 * Uses React cache() to deduplicate requests within the same render
 */
export const getCachedProfessionQuestions = cache(async () => {
  await connectToDatabase();
  const questions = await ProfessionQuestion.find({}).lean();
  return JSON.parse(JSON.stringify(questions));
});

/**
 * Cached function to fetch profession questions filtered by category
 */
export const getCachedProfessionQuestionsByCategory = cache(
  async (category: string) => {
    await connectToDatabase();
    const questions = await ProfessionQuestion.find(categoryListFilter("profession", category)).lean();
    // Beginner-first (Junior → Mid → Senior, then creation order). With this
    // order the category's guest-public questions are its first entries.
    return sortQuestionsBeginnerFirst<InterviewQuestionData>(JSON.parse(JSON.stringify(questions)), "profession");
  }
);

/**
 * The category's guest-public question IDs (see selectGuestPublicQuestionIds).
 *
 * Every question view of a category — main page, level/type filter pages, and
 * the client-side search / Load More over them — redacts against this one
 * set, so filtering never selects a different set of free answers. Computed
 * from `_id` and `level` only (projection), over the same filter as the main
 * category list. Primitive arguments so React cache() dedupes per request.
 */
export const getCachedGuestPublicQuestionIds = cache(
  async (model: QuestionModelKind, dbCategory: string): Promise<string[]> => {
    await connectToDatabase();
    const filter = categoryListFilter(model, dbCategory);
    const projection = { _id: 1, level: 1 } as const;
    const rows: Array<{ _id: unknown; level?: unknown }> =
      model === "profession"
        ? await ProfessionQuestion.find(filter, projection).lean()
        : await InterviewQuestion.find(filter, projection).lean();
    return selectGuestPublicQuestionIds(
      rows.map((row) => ({ _id: String(row._id), level: row.level })),
      model,
      // Strict guest policy: the free set never extends past Easy / Junior.
      { entryLevelOnly: isStrictGuestAccessPolicy() }
    );
  }
);

/**
 * The category's guest quick-answer previews (SEO Phase 2A pilot; see
 * lib/access/quickAnswerPreview.ts). One canonical set per category, shared by
 * every route that redacts against it. No database read at all when the pilot
 * is off or has no scope for this category; otherwise only the allowlisted
 * IDs are read, inside the same category filter as the main page.
 */
export const getCachedGuestQuickAnswerPreviews = cache(
  async (model: QuestionModelKind, dbCategory: string): Promise<GuestQuickAnswerPreviews> => {
    const candidateIds = getPilotCandidateIds(model, dbCategory);
    if (candidateIds.length === 0) return NO_QUICK_ANSWER_PREVIEWS;

    const fullyPublicIds = await getCachedGuestPublicQuestionIds(model, dbCategory);
    await connectToDatabase();
    const filter = { ...categoryListFilter(model, dbCategory), _id: { $in: candidateIds } };
    const projection = { _id: 1, level: 1, quickAnswer: 1 } as const;
    const rows: Array<{ _id: unknown; level?: unknown; quickAnswer?: unknown }> =
      model === "profession"
        ? await ProfessionQuestion.find(filter, projection).lean()
        : await InterviewQuestion.find(filter, projection).lean();
    return selectGuestQuickAnswerPreviews(
      rows.map((row) => ({ _id: String(row._id), level: row.level, quickAnswer: row.quickAnswer })),
      model,
      dbCategory,
      { fullyPublicIds }
    );
  }
);

/**
 * Cached function to fetch user favorites
 * Uses React cache() to deduplicate requests within the same render
 */
export const getCachedUserFavorites = cache(async (userId: string) => {
  await connectToDatabase();
  const user = await User.findOne({ clerkId: userId }).select("favorites").lean();

  // Extract the $oid values from the favorites array and convert them to strings
  const favorites = user && 'favorites' in user && Array.isArray(user.favorites)
    ? user.favorites.map((fav: any) => fav.toString())
    : [];

  return favorites;
});
