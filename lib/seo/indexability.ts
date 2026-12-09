import "server-only";
import { cache } from "react";
import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import InterviewQuestion from "@/lib/models/InterviewQuestion.model";
import ProfessionQuestion from "@/lib/models/professionQuestion.model";
import type { PipelineStage } from "mongoose";

export {
  MIN_INDEXABLE_QUESTIONS,
  isIndexable,
  robotsForCount,
  summarize,
  type QuestionStatRow,
} from "@/lib/seo/indexabilityRules";
import type { QuestionStatRow } from "@/lib/seo/indexabilityRules";

interface StatGroupRow {
  _id: { c: string; l: string; t: string };
  count: number;
  lastModified: Date | string | null;
}

/**
 * Question counts and last-modified dates grouped by category/level/type.
 * Lowercased to match the case-insensitive `^value$` queries the pages use.
 * Most documents have no `updatedAt`, so this falls back to `createdAt`, then
 * to the ObjectId creation time; it never invents a date.
 */
async function aggregateStats(model: "interview" | "profession"): Promise<QuestionStatRow[]> {
  await connectToDatabase();
  const pipeline: PipelineStage[] = [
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
  ];
  const rows =
    model === "profession"
      ? await ProfessionQuestion.aggregate<StatGroupRow>(pipeline)
      : await InterviewQuestion.aggregate<StatGroupRow>(pipeline);
  return rows.map((r) => ({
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
