/**
 * Builds MongoDB filters for question pages.
 *
 * Matching stays case-insensitive and anchored (`^value$`, flag `i`) because
 * stored values are not normalized yet: e.g. category "react" and "git" are
 * lowercase while their canonical values are "React" and "Git", and types mix
 * "Technical"/"technical". Switching to exact equality must wait until the
 * stored data is migrated (see docs / DB audit), or those pages would empty.
 *
 * Pure module (no database or framework imports; the registry is plain data) so it can be unit-tested.
 */

import { taxonomyKey } from "@/lib/interview/taxonomy";
import { GUEST_FREE_QUESTION_COUNT } from "@/lib/access/freeTier";
import { LANGUAGE_REGISTRY } from "@/constants/languageCategories";

export type QuestionModelKind = "interview" | "profession";

/** Escape a value before embedding it in a RegExp (prevents regex injection). */
export function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Stored category values that predate the canonical `dbCategory` and must
 * keep appearing on its pages, keyed by the lowercase canonical value.
 * Language entries come from `legacyDbValues` in constants/languageCategories.ts
 * (e.g. Node page "Node" also shows "Node.js"). Case-only variants ("react",
 * "git") need no entry: matching is already case-insensitive.
 */
const LEGACY_CATEGORY_VALUES: Record<QuestionModelKind, Record<string, readonly string[]>> = {
  interview: Object.fromEntries(
    LANGUAGE_REGISTRY.filter((l) => l.legacyDbValues?.length).map((l) => [
      l.dbCategory.toLowerCase(),
      l.legacyDbValues ?? [],
    ])
  ),
  profession: {},
};

/** Canonical value first, then known legacy values (deduplicated, case-insensitive). */
export function storedCategoryValues(model: QuestionModelKind, dbCategory: string): string[] {
  const legacy = LEGACY_CATEGORY_VALUES[model][dbCategory.toLowerCase()] ?? [];
  const seen = new Set<string>();
  const values: string[] = [];
  for (const value of [dbCategory, ...legacy]) {
    const key = value.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    values.push(value);
  }
  return values;
}

/** Anchored, case-insensitive match for any of `values` (each escaped). */
export function caseInsensitiveExact(values: readonly string[]): RegExp {
  if (values.length === 0) throw new Error("caseInsensitiveExact requires at least one value");
  const body = values.map(escapeRegExp).join("|");
  return new RegExp(values.length === 1 ? `^${body}$` : `^(?:${body})$`, "i");
}

export interface QuestionFilterInput {
  model: QuestionModelKind;
  category?: string;
  level?: string;
  type?: string;
}

export type QuestionMongoFilter = Partial<Record<"category" | "level" | "type", { $regex: RegExp }>>;

/** Mongo filter shared by list, count and breakdown queries so they always agree. */
export function buildQuestionFilter({ model, category, level, type }: QuestionFilterInput): QuestionMongoFilter {
  const filter: QuestionMongoFilter = {};
  if (category) filter.category = { $regex: caseInsensitiveExact(storedCategoryValues(model, category)) };
  if (level) filter.level = { $regex: caseInsensitiveExact([level]) };
  if (type) filter.type = { $regex: caseInsensitiveExact([type]) };
  return filter;
}

/**
 * Beginner-first display order per model, as stored level values (audit
 * 2026-11-18: interview levels are exactly easy/medium/hard, profession
 * levels exactly junior/mid/senior). Comparison folds case/whitespace via
 * taxonomyKey, so capitalized legacy variants ("Easy", "Junior") rank the same.
 */
export const BEGINNER_FIRST_LEVELS: Record<QuestionModelKind, readonly string[]> = {
  interview: ["easy", "medium", "hard"],
  profession: ["junior", "mid", "senior"],
};

/** Position of `level` in the beginner-first order; unknown/missing levels rank last. */
export function levelRank(model: QuestionModelKind, level: unknown): number {
  const order = BEGINNER_FIRST_LEVELS[model];
  const i = order.indexOf(taxonomyKey(level));
  return i === -1 ? order.length : i;
}

interface SortableQuestion {
  _id?: unknown;
  level?: unknown;
  likes?: unknown;
}

/**
 * How questions are ordered within one level:
 * - "id": by `_id` ascending (creation order), which is what the unsorted hub
 *   queries returned in practice, now made explicit instead of relying on
 *   MongoDB natural order.
 * - "likes": most liked first (the filter pages' previous order), then `_id`.
 */
export type WithinLevelOrder = "id" | "likes";

function idKey(id: unknown): string {
  // ObjectIds (or their 24-hex string form after serialization) compare in
  // creation order as fixed-length hex strings.
  return id == null ? "" : String(id);
}

function likeCount(likes: unknown): number {
  return typeof likes === "number" && Number.isFinite(likes) ? likes : 0;
}

/**
 * Deterministic beginner-first order: level rank (Easy → Medium → Hard or
 * Junior → Mid → Senior), then the within-level order, then `_id` as the
 * final tie-breaker. Returns a new array; the input is not mutated.
 *
 * Display order only. Guest eligibility is decided separately, per category,
 * by selectGuestPublicQuestionIds (always "id" within level, never likes).
 */
export function sortQuestionsBeginnerFirst<T extends SortableQuestion>(
  questions: readonly T[],
  model: QuestionModelKind,
  within: WithinLevelOrder = "id"
): T[] {
  return questions
    .map((question) => ({ question, rank: levelRank(model, question.level), id: idKey(question._id) }))
    .sort((a, b) => {
      if (a.rank !== b.rank) return a.rank - b.rank;
      if (within === "likes") {
        const diff = likeCount(b.question.likes) - likeCount(a.question.likes);
        if (diff !== 0) return diff;
      }
      return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
    })
    .map((entry) => entry.question);
}

/**
 * The category's guest-public question IDs: the first GUEST_FREE_QUESTION_COUNT
 * entries of the beginner-first order with `_id` as the within-level order.
 *
 * Pass the whole category (never a level/type-filtered subset, a search result
 * or a page of results), so every view of the category shares one set. Likes,
 * timestamps and natural order play no part: the result only changes when
 * questions are added to or removed from the category. Categories with fewer
 * questions than the allowance get all of them.
 */
export function selectGuestPublicQuestionIds<T extends SortableQuestion>(
  categoryQuestions: readonly T[],
  model: QuestionModelKind,
  {
    entryLevelOnly = false,
  }: {
    /**
     * Strict guest access policy (lib/access/guestAccessPolicy.ts): keep only
     * selected questions at the entry level (Easy / Junior), so a category
     * with fewer entry-level questions than the allowance never makes a
     * Medium/Hard (Mid/Senior) answer fully free. It only removes IDs from
     * the existing set; it never adds a different question.
     */
    entryLevelOnly?: boolean;
  } = {}
): string[] {
  const entryLevel = BEGINNER_FIRST_LEVELS[model][0];
  return sortQuestionsBeginnerFirst(categoryQuestions, model, "id")
    .slice(0, GUEST_FREE_QUESTION_COUNT)
    .filter((question) => !entryLevelOnly || taxonomyKey(question.level) === entryLevel)
    .map((question) => idKey(question._id))
    .filter((id) => id !== "");
}

export interface CategoryBreakdownRow {
  /** Stored category value (may be a legacy variant), or null when missing. */
  category: string | null;
  count: number;
  sampleQuestions: string[];
}

export interface CategoryBreakdownGroup {
  slug: string;
  name: string;
  count: number;
  sampleQuestions: string[];
}

/**
 * Merge per-stored-value rows into one entry per canonical category page
 * (e.g. "Node" + "Node.js" -> node, "react" -> React). Rows whose category
 * has no page are counted in `total` but get no card, as before. Groups are
 * ordered by `order` (the category registry order) for a stable layout.
 */
export function mergeCategoryBreakdown(
  rows: readonly CategoryBreakdownRow[],
  resolve: (stored: string | null) => { slug: string; name: string } | undefined,
  order: readonly string[],
  samplesPerGroup = 2
): { total: number; groups: CategoryBreakdownGroup[] } {
  let total = 0;
  const groups = new Map<string, CategoryBreakdownGroup>();
  // Canonical spelling first so its samples lead (e.g. "Node" before "Node.js").
  const sorted = [...rows].sort((a, b) => b.count - a.count);
  for (const row of sorted) {
    total += row.count;
    const info = resolve(row.category);
    if (!info) continue;
    const group = groups.get(info.slug) ?? { slug: info.slug, name: info.name, count: 0, sampleQuestions: [] };
    group.count += row.count;
    for (const q of row.sampleQuestions) {
      if (group.sampleQuestions.length < samplesPerGroup) group.sampleQuestions.push(q);
    }
    groups.set(info.slug, group);
  }
  const rank = (slug: string) => {
    const i = order.indexOf(slug);
    return i === -1 ? Number.MAX_SAFE_INTEGER : i;
  };
  return {
    total,
    groups: [...groups.values()].sort((a, b) => rank(a.slug) - rank(b.slug) || a.slug.localeCompare(b.slug)),
  };
}
