/**
 * Non-production deployment detection for indexing protection.
 *
 * Vercel already sends `X-Robots-Tag: noindex` on *.vercel.app preview URLs,
 * but NOT when a preview is served from a custom branch domain (for example
 * staging.devvlt.com). next.config.ts and app/robots.ts use this to cover that
 * case themselves.
 *
 * Fail-safe direction: only an explicit VERCEL_ENV of "preview" or
 * "development" counts as non-production. Production, local `next start`, and
 * any host without VERCEL_ENV keep normal indexing, so a missing variable can
 * never de-index the live site. Promoting a preview to production rebuilds it
 * with production variables, so the flag does not carry over.
 *
 * Dependency-free (also imported by next.config.ts and unit tests).
 */
export function isNonProductionDeployment(env: Record<string, string | undefined> = process.env): boolean {
  return env.VERCEL_ENV === "preview" || env.VERCEL_ENV === "development";
}

export const NOINDEX_HEADER = { key: "X-Robots-Tag", value: "noindex, nofollow" } as const;
