import "server-only";

import { GUEST_INITIAL_VISIBLE_COUNT } from "@/lib/access/freeTier";
import { NO_QUICK_ANSWER_PREVIEWS, type GuestQuickAnswerPreviews } from "@/lib/access/quickAnswerPreview";

interface AnswerBearingQuestion {
  _id?: unknown;
  answer?: string;
  description?: string;
  codeExample?: string;
}

export type ViewerQuestion<T> = T & { isLocked?: boolean; quickAnswerPreview?: boolean };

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

/**
 * Quick-answer preview (SEO Phase 2A pilot): the locked preview plus the one
 * verified quickAnswer string, and nothing else from the answer. Built from
 * the allow-list again (never by deleting keys), so detailedExplanation,
 * codeExample, codeExplanation, realWorldExample, commonMistakes,
 * followUpQuestions, references, description and the legacy `answer` can
 * never ride along. `quickAnswer` comes from the fingerprint-verified preview
 * map, not from the list document. Stays `isLocked: true`: every protected
 * field is still withheld, and consumers that only know `isLocked` keep
 * treating it as locked. Key order matters to
 * scripts/security/phase0-security-check.mjs (`quickAnswerPreview` before
 * `isLocked`).
 */
function toQuickAnswerPreview<T extends AnswerBearingQuestion>(question: T, quickAnswer: string): ViewerQuestion<T> {
  const source = question as Record<string, unknown>;
  const preview: Record<string, unknown> = {};
  for (const key of LOCKED_PREVIEW_KEYS) {
    if (key in source) preview[key] = source[key];
  }
  preview.quickAnswer = quickAnswer;
  preview.answer = "";
  preview.quickAnswerPreview = true;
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
 *
 * `previews` (SEO Phase 2A pilot, getCachedGuestQuickAnswerPreviews) lets a
 * locked question additionally carry its reviewed quickAnswer. Fully public
 * questions are never downgraded to a preview. The decision depends only on
 * sign-in state and question ID — never on the user agent.
 */
export function redactQuestionsForViewer<T extends AnswerBearingQuestion>(
  questions: T[],
  isSignedIn: boolean,
  publicIds: GuestPublicIds,
  previews: GuestQuickAnswerPreviews = NO_QUICK_ANSWER_PREVIEWS
): ViewerQuestion<T>[] {
  if (isSignedIn) return questions;

  const ids = toIdSet(publicIds);
  return questions.map((question) => {
    if (isPublic(question, ids)) return question;
    const quickAnswer = question._id != null ? previews.get(String(question._id)) : undefined;
    return quickAnswer ? toQuickAnswerPreview(question, quickAnswer) : toLockedPreview(question);
  });
}

/**
 * How many list entries a guest gets server-rendered on first load: the
 * usual window, stretched (on pages that opt in) so every quick-answer
 * preview on the page is in the initial HTML rather than behind "Load more".
 */
export function getGuestInitialVisibleCount(
  questions: ReadonlyArray<{ _id?: unknown }>,
  previews: GuestQuickAnswerPreviews
): number {
  let last = -1;
  questions.forEach((question, i) => {
    if (question._id != null && previews.has(String(question._id))) last = i;
  });
  return Math.max(GUEST_INITIAL_VISIBLE_COUNT, last + 1);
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
