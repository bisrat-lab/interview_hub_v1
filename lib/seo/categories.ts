import { notFound, permanentRedirect } from "next/navigation";
import { tech, professions } from "@/constants";
import { toCategorySlug } from "@/lib/seo/site";

/**
 * Single registry of the interview category URLs that exist.
 *
 * - `slug`       canonical URL segment (lowercase, hyphenated)
 * - `name`       human display name used in titles, H1s and breadcrumbs
 * - `dbCategory` value stored in the questions collection
 * - `aliases`    legacy URL segments that 308 to `slug`
 *
 * Anything that does not resolve here is a 404 (previously every slug
 * rendered a 200 "<Slug> Interview Questions" page).
 */
export interface InterviewCategory {
  slug: string;
  name: string;
  dbCategory: string;
  aliases: string[];
}

export type CategoryKind = "language" | "profession";

// Display names where `constants` titles are not what users search for.
const LANGUAGE_NAMES: Record<string, string> = {
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript",
  react: "React",
  java: "Java",
  next: "Next.js",
  node: "Node.js",
  git: "Git",
  "data-analytics": "Data Analytics",
};

const LANGUAGE_ALIASES: Record<string, string[]> = {
  // Legacy DB value "Node.js" was linked from the difficulty/type hubs.
  node: ["node.js", "nodejs"],
  next: ["next.js", "nextjs"],
};

const PROFESSION_NAMES: Record<string, string> = {
  sp: "SharePoint Developer",
  mulesoft: "MuleSoft Developer",
  // Role name, and avoids an identical title to the language page.
  "data-analytics": "Data Analyst",
};

const PROFESSION_ALIASES: Record<string, string[]> = {};

/**
 * Categories that are not in `constants.tech` but are linked from the UI
 * (components/InterviewCard.tsx keeps its own card list, and /interview links
 * python), so they must keep resolving. Python has published questions;
 * Angular and SQL are currently empty, so they render 200 + noindex until
 * content exists (see lib/seo/indexability.ts).
 */
const EXTRA_LANGUAGES: InterviewCategory[] = [
  { slug: "python", name: "Python", dbCategory: "Python", aliases: [] },
  { slug: "angular", name: "Angular", dbCategory: "Angular", aliases: [] },
  { slug: "sql", name: "SQL", dbCategory: "SQL", aliases: [] },
];

export const LANGUAGE_CATEGORIES: InterviewCategory[] = [
  ...tech.map((item) => {
    const slug = toCategorySlug(item.category);
    return {
      slug,
      name: LANGUAGE_NAMES[slug] ?? item.title,
      dbCategory: item.category,
      aliases: LANGUAGE_ALIASES[slug] ?? [],
    };
  }),
  ...EXTRA_LANGUAGES,
];

export const PROFESSION_CATEGORIES: InterviewCategory[] = professions.map((item) => {
  const slug = toCategorySlug(item.category);
  return {
    slug,
    name: PROFESSION_NAMES[slug] ?? item.title,
    dbCategory: item.category,
    aliases: PROFESSION_ALIASES[slug] ?? [],
  };
});

export const DIFFICULTY_LEVELS = ["easy", "medium", "hard"] as const;
export const EXPERIENCE_LEVELS = ["junior", "mid", "senior"] as const;
export const QUESTION_TYPES = ["technical", "behavioral"] as const;

export const EXPERIENCE_LABELS: Record<string, string> = {
  junior: "Junior",
  mid: "Mid-Level",
  senior: "Senior",
};

export function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function categoriesFor(kind: CategoryKind): InterviewCategory[] {
  return kind === "language" ? LANGUAGE_CATEGORIES : PROFESSION_CATEGORIES;
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

/** Find a category by URL segment (canonical slug, case/space variant or alias). */
export function findCategory(kind: CategoryKind, param: string): InterviewCategory | undefined {
  const normalized = toCategorySlug(safeDecode(param));
  return categoriesFor(kind).find(
    (c) => c.slug === normalized || c.aliases.includes(normalized)
  );
}

/** Map a stored question category (e.g. "Node.js", "react") to its URL category. */
export function findCategoryByDbValue(
  kind: CategoryKind,
  dbValue: string | undefined | null
): InterviewCategory | undefined {
  if (!dbValue) return undefined;
  return findCategory(kind, dbValue);
}

export function categoryBasePath(kind: CategoryKind): string {
  return kind === "language" ? "/interview/language-specific" : "/interview/by-profession";
}

export function categoryPath(kind: CategoryKind, slug: string, filter?: string): string {
  return `${categoryBasePath(kind)}/${slug}${filter ? `/${filter}` : ""}`;
}

/**
 * Resolve a route param to a category for a page render.
 * Unknown -> 404. Non-canonical form (case, space, alias) -> 308 to canonical.
 */
export function resolveCategoryOrNotFound(
  kind: CategoryKind,
  param: string,
  filter?: string
): InterviewCategory {
  const category = findCategory(kind, param);
  if (!category) notFound();
  if (safeDecode(param) !== category.slug) {
    permanentRedirect(categoryPath(kind, category.slug, filter));
  }
  return category;
}

export type FilterKind = "level" | "type";

export function getFilterKind(kind: CategoryKind, filter: string): FilterKind | null {
  const levels: readonly string[] = kind === "language" ? DIFFICULTY_LEVELS : EXPERIENCE_LEVELS;
  if (levels.includes(filter)) return "level";
  if ((QUESTION_TYPES as readonly string[]).includes(filter)) return "type";
  return null;
}

/**
 * Resolve /<base>/<category>/<filter>. Unknown category or filter -> 404.
 * Case/space/alias variants -> one 308 to the canonical lowercase URL.
 */
export function resolveFilterPageOrNotFound(
  kind: CategoryKind,
  categoryParam: string,
  filterParam: string
): { category: InterviewCategory; filter: string; filterKind: FilterKind } {
  const category = findCategory(kind, categoryParam);
  const filter = safeDecode(filterParam).toLowerCase();
  const filterKind = getFilterKind(kind, filter);
  if (!category || !filterKind) notFound();
  if (safeDecode(categoryParam) !== category.slug || safeDecode(filterParam) !== filter) {
    permanentRedirect(categoryPath(kind, category.slug, filter));
  }
  return { category, filter, filterKind };
}

export function filterLabel(kind: CategoryKind, filter: string): string {
  if (kind === "profession" && EXPERIENCE_LABELS[filter]) return EXPERIENCE_LABELS[filter];
  return capitalize(filter);
}
