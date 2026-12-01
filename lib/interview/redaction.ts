import "server-only";

import { GUEST_INITIAL_VISIBLE_COUNT } from "@/lib/access/freeTier";

interface AnswerBearingQuestion {
  _id?: unknown;
  answer?: string;
  description?: string;
  codeExample?: string;
}

export type ViewerQuestion<T> = T & { isLocked?: boolean };

/**
 * Fields a locked question may expose: just enough for the locked preview card
 * and the client-side filters. This is an allow-list on purpose — any content
 * field added later (quickAnswer, detailedExplanation, commonMistakes, ...) is
 * withheld from locked viewers by default.
 *
 * `_id` must stay first: scripts/security/phase0-security-check.mjs locates
 * each locked object in the RSC payload by its leading `{"_id"`.
 */
const LOCKED_PREVIEW_KEYS = ["_id", "question", "category", "level", "type", "likes"] as const;

function toLockedPreview<T extends AnswerBearingQuestion>(question: T): ViewerQuestion<T> {
  const source = question as Record<string, unknown>;
  const preview: Record<string, unknown> = {};
  for (const key of LOCKED_PREVIEW_KEYS) {
    if (key in source) preview[key] = source[key];
  }
  // Keep `answer` as an empty string for consumers that expect the key.
  preview.answer = "";
  preview.isLocked = true;
  return preview as ViewerQuestion<T>;
}

/** The category's guest-public IDs, from getCachedGuestPublicQuestionIds. */
export type GuestPublicIds = readonly string[] | ReadonlySet<string>;

function toIdSet(publicIds: GuestPublicIds): ReadonlySet<string> {
  return publicIds instanceof Set ? publicIds : new Set(publicIds as readonly string[]);
}

function isPublic(question: AnswerBearingQuestion, ids: ReadonlySet<string>): boolean {
  return question._id != null && ids.has(String(question._id));
}

/**
 * Prepare a question list for the current viewer before it crosses the
 * server→client boundary (props, RSC payload, HTML, hydration data).
 *
 * Signed-in users receive the full list. Anonymous visitors receive full
 * content only for questions in `publicIds` — the category-wide guest set
 * (selectGuestPublicQuestionIds), so a filtered page shows only the public
 * questions it happens to contain and never unlocks new ones. Everything
 * else keeps only its title/metadata (for the "locked" preview), has every
 * answer-content field removed, and is flagged `isLocked`.
 */
export function redactQuestionsForViewer<T extends AnswerBearingQuestion>(
  questions: T[],
  isSignedIn: boolean,
  publicIds: GuestPublicIds
): ViewerQuestion<T>[] {
  if (isSignedIn) return questions;

  const ids = toIdSet(publicIds);
  return questions.map((question) => (isPublic(question, ids) ? question : toLockedPreview(question)));
}

/**
 * Questions whose answers are publicly visible and displayed on a page, in
 * display order. Structured data must be built from this subset only: it is
 * what anonymous visitors and crawlers can actually see on first load,
 * independent of who requested the page. `questions` is the page's list in
 * display order; only its first GUEST_INITIAL_VISIBLE_COUNT entries are
 * server-rendered for guests, so public questions further down are left out.
 */
export function getPublicQuestions<T extends AnswerBearingQuestion>(
  questions: T[],
  publicIds: GuestPublicIds
): T[] {
  const ids = toIdSet(publicIds);
  return questions.slice(0, GUEST_INITIAL_VISIBLE_COUNT).filter((question) => isPublic(question, ids));
}
