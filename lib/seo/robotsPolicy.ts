import type { MetadataRoute } from "next";

/**
 * Crawler policy (reviewed 2026-12-02 against each vendor's documentation).
 *
 * robots.txt is a crawl hint, not a security boundary. Admin, account, billing
 * and API routes are protected by middleware and server-side auth; premium
 * answers are redacted on the server. The disallows below only keep
 * well-behaved crawlers out of pages that have no search value.
 *
 * A crawler obeys only the most specific group that names it and ignores the
 * `*` group, so every named "allowed" group repeats the same disallow list.
 *
 * 1. Search and user-requested fetchers: allowed on public content.
 *    - Googlebot, Bingbot: classic search (also feed Google AI Overviews / Bing Copilot).
 *    - OAI-SearchBot: ChatGPT search results.
 *    - ChatGPT-User: fetches a page when a ChatGPT user asks about it. OpenAI
 *      notes robots.txt "may not apply" to user-initiated fetches.
 *    - Claude-SearchBot: Claude search indexing. Claude-User: user-requested fetches.
 *    - PerplexityBot: Perplexity search results. (Perplexity-User generally
 *      ignores robots.txt, so it is not listed.)
 *
 * 2. Model-training crawlers: disallowed (owner's existing policy; change only
 *    as a deliberate business decision).
 *    - GPTBot (OpenAI), ClaudeBot (Anthropic), CCBot (Common Crawl).
 *    - Google-Extended: NOT a crawler; a control token. Blocking it opts out of
 *      Gemini model training and Gemini Apps / Vertex AI grounding. Google
 *      states it does not affect Google Search inclusion or ranking. AI
 *      Overviews are served from Googlebot's index, which stays allowed.
 *
 * Removed: `anthropic-ai` and `Claude-Web` (no longer in Anthropic's docs).
 */

/** Paths no crawler needs: auth, private account areas, admin, APIs, auth-gated forms. */
export const PRIVATE_PATHS = [
  "/admin",
  "/admin/*",
  "/api",
  "/api/*",
  "/sign-in",
  "/sign-in/*",
  "/sign-up",
  "/sign-up/*",
  "/profile",
  "/profile/*",
  "/billing",
  "/billing/*",
  "/hub",
  "/hub/*",
  "/ai",
  "/ai/*",
  // Auth-gated "share a question" forms (redirect to sign-in).
  "/interview/by-profession/new",
  "/interview/language-specific/new",
];

export const PUBLIC_PATHS = [
  "/",
  "/blog",
  "/blog/*",
  "/interview",
  "/interview/*",
  "/code-challenge",
  "/pricing",
  "/contact",
  "/privacy-policy",
  "/terms-conditions",
  "/disclaimer",
];

/** Search engines and AI search / user-requested fetchers: public content allowed. */
export const SEARCH_AND_USER_AGENTS = [
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
];

/** Model-training crawlers and training-control tokens: fully disallowed. */
export const TRAINING_AGENTS = ["GPTBot", "ClaudeBot", "CCBot", "Google-Extended"];

/** Pure robots policy. app/robots.ts adds the sitemap URL. Dependency-free for unit tests. */
export function robotsRules(): MetadataRoute.Robots["rules"] {
  return [
    { userAgent: "*", allow: PUBLIC_PATHS, disallow: PRIVATE_PATHS },
    { userAgent: SEARCH_AND_USER_AGENTS, allow: PUBLIC_PATHS, disallow: PRIVATE_PATHS },
    { userAgent: TRAINING_AGENTS, disallow: "/" },
  ];
}
