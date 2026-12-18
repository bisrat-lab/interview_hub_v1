/**
 * Pure helpers for the guest grouped layout (see lib/access/guestQuestionLayout.ts).
 * Client-safe: no server imports. Presentation only — the input list was
 * already redacted on the server, so grouping can neither reveal nor hide
 * answer content.
 */

export interface GuestGroupable {
  _id: string;
  isLocked?: boolean;
  quickAnswerPreview?: boolean;
}

export interface NumberedQuestion<T> {
  question: T;
  /** 1-based position in the page's full, server-sorted list. Stable across grouping and filtering. */
  position: number;
}

/** Attach each question's original 1-based position (the "Q01" number). */
export function numberQuestions<T>(questions: readonly T[]): NumberedQuestion<T>[] {
  return questions.map((question, i) => ({ question, position: i + 1 }));
}

/**
 * Readable by a guest: a fully free question (not locked) or an approved
 * quick-answer preview. Mirrors BaseInterviewList's card choice exactly.
 */
export function isGuestReadable(question: GuestGroupable): boolean {
  return question.isLocked !== true || question.quickAnswerPreview === true;
}

/**
 * Stable partition: readable questions first, locked after, each keeping its
 * original relative order and position. Every input entry lands in exactly
 * one group (no duplicates, nothing dropped).
 */
export function partitionGuestQuestions<T extends GuestGroupable>(
  entries: readonly NumberedQuestion<T>[]
): { readable: NumberedQuestion<T>[]; locked: NumberedQuestion<T>[] } {
  const readable: NumberedQuestion<T>[] = [];
  const locked: NumberedQuestion<T>[] = [];
  for (const entry of entries) {
    (isGuestReadable(entry.question) ? readable : locked).push(entry);
  }
  return { readable, locked };
}
