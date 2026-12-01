/**
 * Free-tier access limits shared by server and client code.
 * Keep this module dependency-free: it is imported by client components.
 *
 * Access model (unchanged from the existing product behaviour):
 * - Anonymous visitors can read GUEST_FREE_QUESTION_COUNT answers per
 *   category: the first entries of the category's beginner-first order
 *   (level rank, then `_id`). That one set is shared by every view of the
 *   category (main page, level/type filter pages, search, Load More), so
 *   filtering never unlocks a different set. See
 *   selectGuestPublicQuestionIds in lib/data/questionQuery.ts.
 * - Anonymous visitors can also open the first GUEST_FREE_CHALLENGE_COUNT
 *   coding challenges of the catalogue (with their editorial solutions).
 * - Any signed-in user can access everything.
 *
 * The server enforces these rules (lib/interview/redaction.ts and
 * lib/access/freeChallenges.ts); the client only mirrors them for display.
 */

export const GUEST_FREE_QUESTION_COUNT = 8;

/** Locked cards a guest sees after the free ones before "Load more" (display only). */
export const GUEST_PREVIEW_LOCKED_COUNT = 3;

/**
 * Number of list entries server-rendered for a guest on first load. FAQ
 * structured data only uses public questions inside this window, so the
 * markup matches content that is actually displayed on the page.
 */
export const GUEST_INITIAL_VISIBLE_COUNT = GUEST_FREE_QUESTION_COUNT + GUEST_PREVIEW_LOCKED_COUNT;
export const GUEST_FREE_CHALLENGE_COUNT = 6;
