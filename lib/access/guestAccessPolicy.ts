/**
 * Guest access policy switch (server-side configuration).
 *
 * Two policies, both enforced on the server before any data leaves it:
 *
 * - "preview" (default, current production behaviour)
 *   Fully free: the category's existing GUEST_FREE_QUESTION_COUNT questions
 *   (lib/access/freeTier.ts). Plus the editorially approved Medium
 *   quick-answer previews (lib/access/quickAnswerPreview.ts, 39 questions).
 *
 * - "strict" (proposed; docs/GLOBAL_GUEST_QUESTION_ACCESS_PLAN.md)
 *   Fully free: the same existing free questions, restricted to the entry
 *   level (Easy / Junior). Quick-answer previews are off: every other answer,
 *   Medium and Hard included, needs a free account. The approval allowlists
 *   are not touched, so switching back restores the exact previews.
 *
 * Signed-in users are unaffected by either policy. The policy is read from the
 * server environment only, never from the request or user agent, so guests
 * and crawlers always get identical access.
 *
 * Activation needs explicit owner approval. Until then the code default stays
 * "preview".
 *   Activate:  env GUEST_ACCESS_POLICY=strict    (redeploy/restart)
 *   Roll back: unset it or set GUEST_ACCESS_POLICY=preview (redeploy/restart)
 *
 * Dependency-free on purpose (imported by pure modules and unit tests).
 */

export type GuestAccessPolicy = "preview" | "strict";

/** Code default. Must stay "preview" until the owner approves the strict policy. */
export const DEFAULT_GUEST_ACCESS_POLICY: GuestAccessPolicy = "preview";

/**
 * The active policy. Only the exact values "strict" and "preview" are
 * recognised (case and whitespace insensitive). Anything else, including a
 * typo, falls back to the code default, so a bad value can never change
 * production access by accident.
 */
export function getGuestAccessPolicy(
  env: Record<string, string | undefined> = process.env,
  fallback: GuestAccessPolicy = DEFAULT_GUEST_ACCESS_POLICY
): GuestAccessPolicy {
  const raw = env.GUEST_ACCESS_POLICY?.trim().toLowerCase();
  return raw === "strict" || raw === "preview" ? raw : fallback;
}

export function isStrictGuestAccessPolicy(env: Record<string, string | undefined> = process.env): boolean {
  return getGuestAccessPolicy(env) === "strict";
}
