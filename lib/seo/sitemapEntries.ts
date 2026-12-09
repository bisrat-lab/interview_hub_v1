import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo/site";
import {
  DIFFICULTY_LEVELS,
  EXPERIENCE_LEVELS,
  QUESTION_TYPES,
  categoryPath,
  type CategoryKind,
  type InterviewCategory,
} from "@/lib/seo/categories";
import { isIndexable, summarize, type QuestionStatRow } from "@/lib/seo/indexabilityRules";

/**
 * Pure sitemap builders used by app/sitemap.ts. No database access, so they
 * can be unit-tested with fixture rows (scripts/tests/sitemap.test.mjs).
 */

export type SitemapEntry = MetadataRoute.Sitemap[number];

export function sitemapEntry(path: string, lastModified?: Date | null): SitemapEntry {
  return lastModified ? { url: absoluteUrl(path), lastModified } : { url: absoluteUrl(path) };
}

export function latestDate(...dates: Array<Date | null | undefined>): Date | null {
  let result: Date | null = null;
  for (const d of dates) {
    if (d && !isNaN(d.getTime()) && (!result || d > result)) result = d;
  }
  return result;
}

/**
 * Lowercased stored `category` values a category page shows: the canonical
 * dbCategory plus legacy values (e.g. Node.js questions are stored as
 * "Node.js", not "Node"). Matches the case-insensitive `^value$` page query.
 */
export function categoryDbKeys(category: InterviewCategory): Set<string> {
  const values = category.dbValues?.length ? category.dbValues : [category.dbCategory];
  return new Set(values.map((v) => v.trim().toLowerCase()));
}

/** Hub + level + type URLs for each category that meets the indexability gate. */
export function categoryEntries(
  kind: CategoryKind,
  categories: InterviewCategory[],
  rows: QuestionStatRow[]
): { entries: SitemapEntry[]; lastModified: Date | null } {
  const levels: readonly string[] = kind === "language" ? DIFFICULTY_LEVELS : EXPERIENCE_LEVELS;
  const entries: SitemapEntry[] = [];
  let sectionLatest: Date | null = null;

  for (const category of categories) {
    const keys = categoryDbKeys(category);
    const inCategory = (row: QuestionStatRow) => keys.has(row.category);

    const hub = summarize(rows, inCategory);
    if (!isIndexable(hub.count)) continue; // filters are subsets, so they are empty too
    entries.push(sitemapEntry(categoryPath(kind, category.slug), hub.lastModified));
    sectionLatest = latestDate(sectionLatest, hub.lastModified);

    for (const level of levels) {
      const s = summarize(rows, (r) => inCategory(r) && r.level === level);
      if (isIndexable(s.count)) entries.push(sitemapEntry(categoryPath(kind, category.slug, level), s.lastModified));
    }
    for (const type of QUESTION_TYPES) {
      const s = summarize(rows, (r) => inCategory(r) && r.type === type);
      if (isIndexable(s.count)) entries.push(sitemapEntry(categoryPath(kind, category.slug, type), s.lastModified));
    }
  }

  return { entries, lastModified: sectionLatest };
}

/** Keep the first entry for each URL (defensive: no URL is ever listed twice). */
export function dedupeEntries(entries: SitemapEntry[]): SitemapEntry[] {
  const seen = new Set<string>();
  return entries.filter((e) => (seen.has(e.url) ? false : (seen.add(e.url), true)));
}
