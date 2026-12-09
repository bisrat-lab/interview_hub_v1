import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, Check, Code2 } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { delay } from "@/components/landing/primitives";

function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="DevVlt home"
      className="group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <span
        className={
          onDark
            ? "flex h-9 w-9 items-center justify-center rounded-xl bg-teal-300 text-navy shadow-sm transition-transform duration-300 group-hover:-rotate-6"
            : "flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-teal-300 shadow-sm transition-transform duration-300 group-hover:-rotate-6 dark:bg-teal-300 dark:text-navy"
        }
      >
        <Code2 className="h-5 w-5" strokeWidth={2.5} aria-hidden />
      </span>
      <span
        className={`text-[1.3rem] font-extrabold tracking-tight ${onDark ? "text-white" : "text-foreground"}`}
        style={{ fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif" }}
      >
        Dev<span className={onDark ? "text-teal-300" : "text-teal-700 dark:text-teal-300"}>Vlt</span>
      </span>
    </Link>
  );
}

export type AuthHighlight = { title: string; body: string };

export function AuthShell({
  eyebrow,
  title,
  description,
  panelTitle,
  panelDescription,
  highlights,
  panelVisual,
  agreementVerb,
  children,
}: {
  eyebrow: string;
  title: string;
  description: ReactNode;
  panelTitle: ReactNode;
  panelDescription: string;
  highlights: AuthHighlight[];
  panelVisual?: ReactNode;
  agreementVerb: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Brand panel — always navy, mirrors the landing page's dark surfaces */}
      <aside className="relative hidden w-[46%] max-w-[680px] overflow-hidden bg-navy text-white lg:flex lg:flex-col">
        <div aria-hidden className="lp-grid-bg-dark pointer-events-none absolute inset-0" />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-32 h-[460px] w-[460px] rounded-full bg-brand/25 blur-[120px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 right-[-15%] h-[420px] w-[420px] rounded-full bg-cyan-400/15 blur-[120px]"
        />

        <div className="relative flex flex-1 flex-col px-10 py-10 xl:px-14 xl:py-12">
          <Logo onDark />

          <div className="my-auto max-w-md py-12">
            <p className="font-code lp-enter inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-teal-300" style={delay(0)}>
              <span aria-hidden className="h-px w-6 bg-current opacity-60" />
              Developer Interview Vault
            </p>
            <p
              className="lp-enter mt-5 text-balance text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] xl:text-[2.75rem]"
              style={delay(80)}
            >
              {panelTitle}
            </p>
            <p className="lp-enter mt-5 text-pretty text-base leading-relaxed text-slate-300" style={delay(160)}>
              {panelDescription}
            </p>

            <ul className="mt-8 space-y-4">
              {highlights.map((h, i) => (
                <li key={h.title} className="lp-enter flex gap-3" style={delay(240 + i * 70)}>
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-300/15 text-teal-300 ring-1 ring-teal-300/30">
                    <Check aria-hidden className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-white">{h.title}</span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-slate-400">{h.body}</span>
                  </span>
                </li>
              ))}
            </ul>

            {panelVisual && (
              <div className="lp-enter mt-10" style={delay(480)}>
                {panelVisual}
              </div>
            )}
          </div>

          <p className="text-xs text-slate-500">© {new Date().getFullYear()} DevVlt. Built for developers.</p>
        </div>
      </aside>

      {/* Form panel */}
      <main className="relative flex flex-1 flex-col overflow-hidden">
        <div aria-hidden className="lp-grid-bg pointer-events-none absolute inset-0" />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-[-20%] h-[420px] w-[420px] rounded-full bg-brand/15 blur-[120px] dark:bg-brand/10"
        />

        <header className="relative z-10 flex items-center justify-between gap-4 px-4 py-5 sm:px-8">
          <div className="lg:hidden">
            <Logo />
          </div>
          <Link
            href="/"
            className="hidden min-h-[44px] items-center gap-2 rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 lg:inline-flex"
          >
            <ArrowLeft aria-hidden className="h-4 w-4" />
            Back to home
          </Link>
          <ThemeToggle />
        </header>

        <div className="relative z-10 flex flex-1 items-center justify-center px-4 pb-12 pt-2 sm:px-8">
          <div className="w-full max-w-[420px]">
            <div className="lp-enter" style={delay(60)}>
              <p className="font-code inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">
                <span aria-hidden className="h-px w-6 bg-current opacity-60" />
                {eyebrow}
              </p>
              <h1 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-[2rem]">
                {title}
              </h1>
              <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                {description}
              </p>
            </div>

            <div
              className="lp-enter mt-8 rounded-3xl border border-border bg-card p-5 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.35)] sm:p-7 dark:bg-background dark:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.7)]"
              style={delay(140)}
            >
              {/* Reserve height so Clerk's client mount doesn't shift the page */}
              <div className="min-h-[360px]">{children}</div>
            </div>

            <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
              By {agreementVerb}, you agree to our{" "}
              <Link href="/terms-conditions" className="font-medium text-foreground underline-offset-4 hover:text-teal-700 hover:underline dark:hover:text-teal-300">
                Terms
              </Link>{" "}
              and{" "}
              <Link href="/privacy-policy" className="font-medium text-foreground underline-offset-4 hover:text-teal-700 hover:underline dark:hover:text-teal-300">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
