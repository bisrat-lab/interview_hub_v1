import React from "react";
import { Lock } from "lucide-react";
import type { InterviewQuestion } from "@/types";
import type { NumberedQuestion } from "@/lib/interview/guestGrouping";

/**
 * Compact list of guest-locked questions (Section C of the guest grouped
 * layout). Shows only the real stored title, its original Q-number and its
 * type label. The server has already stripped every answer field from these
 * objects (lib/interview/redaction.ts); this component reads nothing else.
 */
export default function LockedQuestionList({
  items,
  showLevel = false,
}: {
  items: ReadonlyArray<NumberedQuestion<InterviewQuestion>>;
  /** Show the level label (useful on pages that mix levels). */
  showLevel?: boolean;
}) {
  return (
    <ul role="list" className="divide-y divide-border/60 overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm">
      {items.map(({ question, position }) => {
        const labels = [showLevel ? question.level : null, question.type].filter(
          (label): label is string => typeof label === "string" && label.trim().length > 0
        );
        return (
          <li key={question._id} className="flex items-start gap-3 px-4 py-3 sm:px-5">
            <Lock className="mt-1 h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
            <span
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-mono text-xs font-semibold tabular-nums text-muted-foreground"
            >
              Q{String(position).padStart(2, "0")}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block break-words text-sm font-medium leading-6 text-foreground sm:text-[0.95rem]">
                {question.question}
                <span className="sr-only"> (answer requires a free account)</span>
              </span>
              {labels.length > 0 && (
                <span className="mt-0.5 block text-xs capitalize text-muted-foreground">{labels.join(" · ")}</span>
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
