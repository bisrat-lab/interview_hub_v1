import "server-only";
import { cache } from "react";
import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import InterviewQuestion from "@/lib/models/InterviewQuestion.model";
import ProfessionQuestion from "@/lib/models/professionQuestion.model";

/**
 * Pages for a valid category/filter with fewer questions than this stay
 * reachable (200, linked from the UI) but are `noindex, follow` and left out
 * of the sitemap. They become indexable automatically once content is added.
 * Invalid slugs are a hard 404 instead (see lib/seo/categories.ts).
 */
export const MIN_INDEXABLE_QUESTIONS = 5;

export function isIndexable(questionCount: number): boolean {
  return questionCount >= MIN_INDEXABLE_QUESTIONS;
}

export function robotsForCount(questionCount: number): string {
  return isIndexable(questionCount) ? "index, follow" : "noindex, follow";
}

export interface QuestionStatRow {
  category: string; // lowercased
  level: string; // lowercased
  type: string; // lowercased
  count: number;
  lastModified: Date | null;
}

/**
 * Question counts and last-modified dates grouped by category/level/type.
 * Lowercased to match the case-insensitive `^value$` queries the pages use.
 * Most documents have no `updatedAt`, so this falls back to `createdAt`, then
 * to the ObjectId creation time; it never invents a date.
 */
async function aggregateStats(model: "interview" | "profession"): Promise<QuestionStatRow[]> {
  await connectToDatabase();
  const Model: any = model === "profession" ? ProfessionQuestion : InterviewQuestion;
  const rows = await Model.aggregate([
    {
      $group: {
        _id: {
          c: { $toLower: { $ifNull: ["$category", ""] } },
          l: { $toLower: { $ifNull: ["$level", ""] } },
          t: { $toLower: { $ifNull: ["$type", ""] } },
        },
        count: { $sum: 1 },
        lastModified: {
          $max: { $ifNull: ["$updatedAt", { $ifNull: ["$createdAt", { $toDate: "$_id" }] }] },
        },
      },
    },
  ]);
  return rows.map((r: any) => ({
    category: r._id.c,
    level: r._id.l,
    type: r._id.t,
    count: r.count,
    lastModified: r.lastModified ? new Date(r.lastModified) : null,
  }));
}

export const getQuestionStats = cache(async () => {
  const [interview, profession] = await Promise.all([
    aggregateStats("interview"),
    aggregateStats("profession"),
  ]);
  return { interview, profession };
});

/** Sum counts and take the latest date over the rows matching `predicate`. */
export function summarize(
  rows: QuestionStatRow[],
  predicate: (row: QuestionStatRow) => boolean
): { count: number; lastModified: Date | null } {
  let count = 0;
  let lastModified: Date | null = null;
  for (const row of rows) {
    if (!predicate(row)) continue;
    count += row.count;
    if (row.lastModified && (!lastModified || row.lastModified > lastModified)) {
      lastModified = row.lastModified;
    }
  }
  return { count, lastModified };
}
