"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Lock } from "lucide-react";
import { InterviewQuestion } from "@/types";
import { SIGN_IN_URL, buildSignInHref } from "@/lib/auth/signInRedirect";
import QuestionBadges from "./QuestionBadges";

interface LockedQuestionCardProps {
  question: InterviewQuestion;
}

/**
 * Preview for a question whose answer the viewer may not see. The server has
 * already removed every answer field (lib/interview/redaction.ts); this card
 * only has the title and metadata to show.
 */
const LockedQuestionCard: React.FC<LockedQuestionCardProps> = ({ question }) => {
  // Server render / no-JS: plain sign-in URL. After mount, add the current
  // list URL (path + query) so Clerk sends the visitor back here.
  const [signInHref, setSignInHref] = useState(SIGN_IN_URL);
  useEffect(() => {
    const { pathname, search } = window.location;
    setSignInHref(buildSignInHref(`${pathname}${search}`));
  }, []);

  return (
    <article className="relative overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm">
      <h2 className="sr-only">{question.question} (locked)</h2>

      {/* Blurred preview */}
      <div aria-hidden="true" className="pointer-events-none select-none px-4 pb-5 pt-5 blur-sm sm:px-6 md:px-8 md:pt-6">
        <div className="flex flex-wrap items-center gap-2">
          <QuestionBadges category={question.category} level={question.level} type={question.type} />
        </div>
        <p className="mt-3 line-clamp-2 text-lg font-semibold leading-snug text-foreground md:text-xl">
          {question.question}
        </p>
        <div className="mt-4 h-10 w-36 rounded-full bg-muted" />
      </div>

      {/* Lock overlay */}
      <div className="absolute inset-0 flex items-center justify-center bg-background/60 backdrop-blur-[2px]">
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card shadow-sm">
            <Lock className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
          </span>
          <p className="text-sm font-semibold text-foreground">Question locked</p>
          <p className="text-xs text-muted-foreground">
            <Link
              href={signInHref}
              className="rounded-sm font-semibold text-primary underline underline-offset-2 transition-colors duration-200 hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Sign in
            </Link>{" "}
            for free to read the answer
          </p>
        </div>
      </div>
    </article>
  );
};

export default LockedQuestionCard;
