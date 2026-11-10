/**
 * Free-tier access limits shared by server and client code.
 * Keep this module dependency-free: it is imported by client components.
 *
 * Access model (unchanged from the existing product behaviour):
 * - Anonymous visitors can read the first GUEST_FREE_QUESTION_COUNT questions
 *   of each interview question list, and the first GUEST_FREE_CHALLENGE_COUNT
 *   coding challenges of the catalogue (with their editorial solutions).
 * - Any signed-in user can access everything.
 *
 * The server enforces these rules (lib/interview/redaction.ts and
 * lib/access/freeChallenges.ts); the client only mirrors them for display.
 */

export const GUEST_FREE_QUESTION_COUNT = 5;
export const GUEST_FREE_CHALLENGE_COUNT = 6;
