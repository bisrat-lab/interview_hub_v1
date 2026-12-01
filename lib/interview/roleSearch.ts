/**
 * Role catalog types and search for the /interview/by-profession browse page.
 *
 * Pure and dependency-free (type-only imports), so it is safe in the client
 * bundle and in unit tests. The catalog itself is built on the server by
 * lib/interview/roleCatalog.ts.
 */
import type { CareerGlyph, RoleGroupId } from "@/constants/roleCategories";

export type RoleLevel = "junior" | "mid" | "senior";

export interface RoleLevelCoverage {
  level: RoleLevel;
  label: string;
  count: number;
  href: string;
}

export interface RoleCatalogEntry {
  /** Route slug for existing roles, registry id for proposed roles. */
  id: string;
  name: string;
  description: string;
  /** One-line summary for the compact role card. */
  tagline: string;
  glyph: CareerGlyph;
  group: RoleGroupId;
  groupName: string;
  icon: string | null;
  aliases: string[];
  skills: string[];
  /** "available" only when the role has a route AND published questions. */
  status: "available" | "coming-soon";
  /** Role page URL; null when the role must not be linked. */
  href: string | null;
  /** Live count from `professionquestions` (0 for proposed roles). */
  questionCount: number;
  /** Seniority levels that have at least one question, beginner first. */
  levels: RoleLevelCoverage[];
  /** Curated featured flag AND available. */
  featured: boolean;
  /** Metadata-only role with no route. */
  proposed: boolean;
}

export interface RoleMatch {
  entry: RoleCatalogEntry;
  /** Lower is better: 0 name, 1 alias, 2 skill, 3 category. */
  rank: number;
  /** The alias or skill that matched, when the name itself did not. */
  matchedTerm: string | null;
}

/** Lowercase, fold accents, keep characters meaningful in tech names (c#, c++, .net, node.js). */
export function normalizeSearchText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9+#.]+/g, " ")
    .replace(/\.+(\s|$)/g, "$1") // trailing dots ("api." -> "api"); keeps ".net", "node.js"
    .trim();
}

function tokens(value: string): string[] {
  const normalized = normalizeSearchText(value);
  return normalized ? normalized.split(/\s+/) : [];
}

/**
 * Every query token must prefix-match a word of `text` ("api" matches
 * "APIs" and "API-led", "aws" matches "AWS"), so short queries do not match
 * arbitrary substrings in the middle of words.
 */
function matchesAll(queryTokens: string[], text: string): boolean {
  const words = tokens(text);
  const joined = words.join(" ");
  return queryTokens.every(
    (q) => words.some((w) => w.startsWith(q)) || (q.includes(".") && joined.includes(q))
  );
}

/** Match one role against a query. Returns null when it does not match. */
export function matchRole(entry: RoleCatalogEntry, query: string): RoleMatch | null {
  const q = tokens(query);
  if (q.length === 0) return { entry, rank: 0, matchedTerm: null };

  if (matchesAll(q, `${entry.name} ${entry.id}`)) return { entry, rank: 0, matchedTerm: null };
  const alias = entry.aliases.find((a) => matchesAll(q, a));
  if (alias) return { entry, rank: 1, matchedTerm: alias };
  const skill = entry.skills.find((s) => matchesAll(q, s));
  if (skill) return { entry, rank: 2, matchedTerm: skill };
  if (matchesAll(q, entry.groupName)) return { entry, rank: 3, matchedTerm: null };
  // A query mixing fields, e.g. "frontend react".
  const everything = [entry.name, entry.id, entry.groupName, ...entry.aliases, ...entry.skills].join(" ");
  if (matchesAll(q, everything)) return { entry, rank: 3, matchedTerm: null };
  return null;
}

/**
 * Filter by career group and query. Available roles come first, then better
 * matches; ties keep catalog order (stable sort), so the layout does not jump.
 */
export function searchRoles(
  catalog: readonly RoleCatalogEntry[],
  query: string,
  group: RoleGroupId | "all" = "all"
): RoleMatch[] {
  const matches: RoleMatch[] = [];
  for (const entry of catalog) {
    if (group !== "all" && entry.group !== group) continue;
    const match = matchRole(entry, query);
    if (match) matches.push(match);
  }
  const statusRank = (m: RoleMatch) => (m.entry.status === "available" ? 0 : 1);
  return matches.sort((a, b) => statusRank(a) - statusRank(b) || a.rank - b.rank);
}
