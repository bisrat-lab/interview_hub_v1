import "server-only";

import { CodeChallengeData } from "@/constants";
import { GUEST_FREE_CHALLENGE_COUNT } from "@/lib/access/freeTier";

const FREE_CHALLENGE_IDS: ReadonlySet<string> = new Set(
  CodeChallengeData.slice(0, GUEST_FREE_CHALLENGE_COUNT).map((challenge) => challenge.id)
);

/**
 * Free challenges are defined by their position in the canonical catalogue
 * (the order /code-challenge renders), never by UI filters.
 */
export function isFreeChallengeId(challengeId: unknown): boolean {
  return typeof challengeId === "string" && FREE_CHALLENGE_IDS.has(challengeId);
}
