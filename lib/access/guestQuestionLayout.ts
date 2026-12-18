/**
 * Guest "grouped" question layout (presentation only).
 *
 * On level pages, anonymous visitors see the questions they can read first
 * (fully free + any approved quick-answer previews). Then one compact
 * registration CTA. Then the remaining locked questions as a compact title
 * list instead of large blurred cards.
 *
 * Scope: every level page of every registered category.
 * - Language-Specific: /interview/language-specific/<slug>/{easy,medium,hard}
 * - Role-Based:        /interview/by-profession/<slug>/{junior,mid,senior}
 * Category hubs and question-type pages (technical/behavioral) keep the
 * existing card layout. Unregistered slugs never reach this gate: the
 * routes 404 first (lib/seo/categories.ts).
 *
 * This switch changes LAYOUT ONLY. It never changes what a guest may read.
 * That is decided before the data leaves the server by
 * redactQuestionsForViewer (lib/interview/redaction.ts), using the free-tier
 * IDs, the fingerprint-verified preview map and the guest access policy
 * (lib/access/guestAccessPolicy.ts). A page rendered with or without this
 * layout ships the identical redacted list.
 *
 * Decided on the server from sign-in state and the route only (never the
 * user agent), so guests and crawlers get the same markup.
 *
 * Rollback (each restores the previous card layout; access is unaffected):
 * - All pages:  env GUEST_GROUPED_LAYOUT=off (restart/redeploy).
 * - Some pages: env GUEST_GROUPED_LAYOUT_DISABLED_PAGES, comma-separated
 *               "<model>:<slug>:<level>" keys where any segment may be "*",
 *               e.g. "interview:typescript:medium", "profession:*:*",
 *               "interview:*:hard" (restart/redeploy).
 */

export type GuestLayoutModel = "interview" | "profession";

/**
 * Level filters that get the grouped layout, per model. Mirrors
 * DIFFICULTY_LEVELS / EXPERIENCE_LEVELS in lib/seo/categories.ts (a unit test
 * keeps them in sync). Kept local so this module stays dependency-free.
 */
export const GUEST_GROUPED_LAYOUT_LEVELS: Readonly<Record<GuestLayoutModel, readonly string[]>> = {
  interview: ["easy", "medium", "hard"],
  profession: ["junior", "mid", "senior"],
};

function isOff(value: string | undefined): boolean {
  const flag = value?.trim().toLowerCase();
  return flag === "off" || flag === "false" || flag === "0" || flag === "disabled";
}

export function isGuestGroupedLayoutGloballyEnabled(env: Record<string, string | undefined> = process.env): boolean {
  return !isOff(env.GUEST_GROUPED_LAYOUT);
}

export function guestGroupedLayoutKey(model: GuestLayoutModel, categorySlug: string, filter: string): string {
  return `${model}:${categorySlug}:${filter}`.toLowerCase();
}

/** Disabled-page patterns from env GUEST_GROUPED_LAYOUT_DISABLED_PAGES (malformed entries are ignored). */
export function getDisabledLayoutPatterns(env: Record<string, string | undefined> = process.env): string[][] {
  return (env.GUEST_GROUPED_LAYOUT_DISABLED_PAGES ?? "")
    .split(",")
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean)
    .map((entry) => entry.split(":"))
    .filter((parts) => parts.length === 3 && parts.every((p) => p.length > 0));
}

function matchesPattern(key: string, pattern: string[]): boolean {
  const parts = key.split(":");
  return pattern.every((segment, i) => segment === "*" || segment === parts[i]);
}

export function isGuestGroupedLayoutEnabled(
  page: { model: GuestLayoutModel; categorySlug: string; filter: string },
  env: Record<string, string | undefined> = process.env
): boolean {
  if (!isGuestGroupedLayoutGloballyEnabled(env)) return false;
  const filter = page.filter.toLowerCase();
  if (!GUEST_GROUPED_LAYOUT_LEVELS[page.model]?.includes(filter)) return false;
  const key = guestGroupedLayoutKey(page.model, page.categorySlug, filter);
  return !getDisabledLayoutPatterns(env).some((pattern) => matchesPattern(key, pattern));
}
