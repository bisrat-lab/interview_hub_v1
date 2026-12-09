/**
 * Pure indexability rules shared by pages, the sitemap and unit tests.
 * No database or server-only imports (see lib/seo/indexability.ts for the data).
 */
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
