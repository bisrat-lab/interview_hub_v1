"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { SIGN_IN_URL, SIGN_UP_URL, buildSignInHref } from "@/lib/auth/signInRedirect";

const LINK =
  "inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition-colors duration-200 sm:min-h-9 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/**
 * Subtle note under a public quick answer (SEO Phase 2A pilot). The rest of
 * the answer was never sent to this browser; this only explains how to get it.
 */
export default function QuickAnswerPreviewNote() {
  // Server render / no-JS: plain auth URLs. After mount, return the visitor here.
  const [hrefs, setHrefs] = useState({ signUp: SIGN_UP_URL, signIn: SIGN_IN_URL });
  useEffect(() => {
    const here = `${window.location.pathname}${window.location.search}`;
    setHrefs({ signUp: buildSignInHref(here, SIGN_UP_URL), signIn: buildSignInHref(here, SIGN_IN_URL) });
  }, []);

  return (
    <aside className="rounded-xl border border-dashed border-border bg-background/60 p-3.5 sm:p-4">
      <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <BookOpen className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
        Full explanation available with a free account
      </p>
      <p className="mt-1 text-sm leading-6 text-muted-foreground">
        Want the complete explanation? Create a free account to explore code examples, real-world scenarios,
        common mistakes, and follow-up questions.
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Link href={hrefs.signUp} className={`${LINK} gradient-primary text-white shadow-sm hover:shadow-md`}>
          Sign up free
        </Link>
        <Link href={hrefs.signIn} className={`${LINK} border-2 border-border text-foreground hover:bg-muted`}>
          Sign in
        </Link>
      </div>
    </aside>
  );
}
