import "server-only";

import { GUEST_FREE_QUESTION_COUNT } from "@/lib/access/freeTier";

interface AnswerBearingQuestion {
  answer?: string;
  description?: string;
  codeExample?: string;
}

export type ViewerQuestion<T> = T & { isLocked?: boolean };

/**
 * Prepare a question list for the current viewer before it crosses the
 * server→client boundary (props, RSC payload, HTML, hydration data).
 *
 * Signed-in users receive the full list. Anonymous visitors receive full
 * content only for the first GUEST_FREE_QUESTION_COUNT questions; the rest
 * keep their title/metadata (for the "locked" preview) but have answer,
 * description and code example removed and are flagged `isLocked`.
 */
export function redactQuestionsForViewer<T extends AnswerBearingQuestion>(
  questions: T[],
  isSignedIn: boolean
): ViewerQuestion<T>[] {
  if (isSignedIn) return questions;

  return questions.map((question, index) => {
    if (index < GUEST_FREE_QUESTION_COUNT) return question;
    // Remove the keys entirely (not set to undefined) so nothing about the
    // locked content is serialized into the RSC payload.
    const locked: ViewerQuestion<T> = { ...question, answer: "", isLocked: true };
    delete locked.description;
    delete locked.codeExample;
    return locked;
  });
}

/**
 * Questions whose answers are publicly visible on a page. Structured data
 * must be built from this subset only: it is what anonymous visitors and
 * crawlers can actually access, independent of who requested the page.
 */
export function getPublicQuestions<T>(questions: T[]): T[] {
  return questions.slice(0, GUEST_FREE_QUESTION_COUNT);
}
