"use client";
import React, { useEffect, useId, useState } from "react";
import Link from "next/link";
import { Check, LockOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { SIGN_IN_URL, SIGN_UP_URL, buildSignInHref } from "@/lib/auth/signInRedirect";

const LINK =
  "inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold transition-all duration-200 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const UNLOCKS = [
  "Full answers to every question",
  "Detailed explanations and code examples",
  "Common mistakes and follow-up questions",
] as const;

const THEME = {
  primary: { border: "border-primary/30", gradient: "gradient-primary", icon: "text-primary" },
  secondary: { border: "border-secondary/30", gradient: "gradient-secondary", icon: "text-secondary" },
} as const;

/** Heading copy: "remaining" only when free answers are shown above the CTA. */
export function guestCtaHeading(lockedCount: number, hasReadable: boolean): string {
  if (lockedCount === 1) return hasReadable ? "Unlock the remaining answer for free" : "Unlock this answer for free";
  return hasReadable
    ? `Unlock the remaining ${lockedCount} answers for free`
    : `Unlock all ${lockedCount} answers for free`;
}

/**
 * Compact free-registration CTA for the guest grouped layout (Section B).
 * Sits between the readable answers (if any) and the locked question list.
 * Return URLs go through buildSignInHref, which only forwards same-site paths.
 */
export default function GuestRegistrationCTA({
  lockedCount,
  hasReadable = true,
  accent = "primary",
}: {
  lockedCount: number;
  /** Whether free answers are shown above (changes the heading copy). */
  hasReadable?: boolean;
  /** primary (language pages) or secondary (role pages). */
  accent?: "primary" | "secondary";
}) {
  const headingId = useId();
  const theme = THEME[accent];
  // Server render / no-JS: plain auth URLs. After mount, return the visitor here.
  const [hrefs, setHrefs] = useState({ signUp: SIGN_UP_URL, signIn: SIGN_IN_URL });
  useEffect(() => {
    const here = `${window.location.pathname}${window.location.search}`;
    setHrefs({ signUp: buildSignInHref(here, SIGN_UP_URL), signIn: buildSignInHref(here, SIGN_IN_URL) });
  }, []);

  return (
    <section
      aria-labelledby={headingId}
      className={cn("relative overflow-hidden rounded-2xl border bg-card p-5 shadow-sm sm:p-6", theme.border)}
    >
      <div aria-hidden="true" className={cn("absolute inset-0 opacity-[0.06]", theme.gradient)} />
      <div className="relative z-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <h2 id={headingId} className="flex items-center gap-2 text-lg font-semibold text-foreground sm:text-xl">
            <LockOpen className={cn("h-5 w-5 shrink-0", theme.icon)} aria-hidden="true" />
            {guestCtaHeading(lockedCount, hasReadable)}
          </h2>
          <ul role="list" className="mt-3 grid gap-1.5 text-sm text-muted-foreground sm:grid-cols-3 sm:gap-3">
            {UNLOCKS.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check className={cn("mt-0.5 h-4 w-4 shrink-0", theme.icon)} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted-foreground">No credit card required.</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Link href={hrefs.signUp} className={cn(LINK, theme.gradient, "text-white shadow-md hover:shadow-lg")}>
            Create free account
          </Link>
          <Link href={hrefs.signIn} className={`${LINK} border-2 border-border text-foreground hover:bg-muted`}>
            Sign in
          </Link>
        </div>
      </div>
    </section>
  );
}
