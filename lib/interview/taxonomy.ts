/**
 * Application-level normalization of question taxonomy values (level, type)
 * for comparisons, filter options and client-side filtering.
 *
 * Stored documents are never rewritten here. Legacy data keeps values such as
 * "Technical" next to "technical" and "Conceptual" next to "conceptual"; only
 * the comparison key is normalized so those variants count as one value.
 *
 * Normalization folds letter case and surrounding/repeated whitespace only.
 * Distinct words are never merged ("coding" stays separate from "technical",
 * "problem-solving" stays separate from "problem solving").
 *
 * Client-safe: no server or database imports.
 */

export interface TaxonomyOption {
  /** Normalized comparison key (lowercase). */
  value: string;
  /** Display label derived from the stored values. */
  label: string;
}

/** Comparison key for a stored or requested level/type value. */
export function taxonomyKey(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

function tidy(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}

function capitalizeFirst(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/**
 * One option per normalized value, so "Technical" and "technical" produce a
 * single "Technical" option. The label prefers a stored variant that is
 * already capitalized ("API Design and Development" keeps its casing) and
 * otherwise capitalizes the first letter, as the list did before.
 * Options are ordered by key so the order is stable across renders.
 */
export function buildTaxonomyOptions(values: Iterable<unknown>): TaxonomyOption[] {
  const variants = new Map<string, Set<string>>();
  for (const raw of values) {
    const key = taxonomyKey(raw);
    if (!key) continue;
    let set = variants.get(key);
    if (!set) {
      set = new Set();
      variants.set(key, set);
    }
    set.add(tidy(raw as string));
  }
  return Array.from(variants, ([key, set]) => ({
    value: key,
    // Code-unit sort puts "Conceptual" before "conceptual".
    label: capitalizeFirst(Array.from(set).sort()[0]),
  })).sort((a, b) => (a.value < b.value ? -1 : a.value > b.value ? 1 : 0));
}

export interface QuestionFilterState {
  level: string;
  type: string;
  search: string;
}

interface FilterableQuestion {
  question?: unknown;
  level?: unknown;
  type?: unknown;
}

/** Client-side list filter: level and type compare normalized keys. */
export function matchesQuestionFilters(
  question: FilterableQuestion,
  filters: QuestionFilterState
): boolean {
  if (filters.level && taxonomyKey(question.level) !== taxonomyKey(filters.level)) return false;
  if (filters.type && taxonomyKey(question.type) !== taxonomyKey(filters.type)) return false;
  if (filters.search) {
    const title = typeof question.question === "string" ? question.question : "";
    if (!title.toLowerCase().includes(filters.search.toLowerCase())) return false;
  }
  return true;
}
