import Link from "next/link";
import { ArrowRight, Check, Code2, Sparkles, FlaskConical } from "lucide-react";
import { CodeChallengeData } from "@/constants";
import HeroProductPreview from "./HeroProductPreview";
import { CTA, Container, delay } from "./primitives";

const challenge = CodeChallengeData.find((c) => c.id === "two-sum") ?? CodeChallengeData[0];

export default function LandingHero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border"
    >
      {/* Restrained ambient background: masked grid + one soft brand glow */}
      <div aria-hidden className="lp-grid-bg pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-brand/20 blur-[120px] dark:bg-brand/15"
      />

      <Container className="relative pb-16 pt-12 sm:pt-16 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Copy */}
          <div className="min-w-0 lg:col-span-6">
            <p
              className="lp-enter inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-3 py-1.5 text-xs font-medium text-foreground shadow-sm backdrop-blur sm:text-sm"
              style={delay(0)}
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal-700 text-white dark:bg-teal-300 dark:text-navy">
                <Code2 aria-hidden className="h-3 w-3" strokeWidth={2.5} />
              </span>
              Your developer interview preparation hub
            </p>

            <h1
              id="hero-heading"
              className="lp-enter mt-6 text-balance text-[2.25rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-foreground sm:text-6xl lg:text-[4.25rem]"
              style={delay(80)}
            >
              Prepare for your next tech interview.{" "}
              <span className="relative inline-block text-teal-700 sm:whitespace-nowrap dark:text-teal-300">
                Start for free.
                <svg
                  aria-hidden
                  viewBox="0 0 300 12"
                  preserveAspectRatio="none"
                  className="lp-draw absolute -bottom-1.5 left-0 h-3 w-full text-brand"
                >
                  <path
                    d="M2 9 C 70 3, 150 2, 298 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    pathLength={1}
                  />
                </svg>
              </span>
            </h1>

            <p
              className="lp-enter mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
              style={delay(160)}
            >
              Practice real interview questions with easy-to-remember answers. Solve coding
              challenges and build confidence with AI mock interviews.
            </p>

            <div
              className="lp-enter mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={delay(240)}
            >
              <CTA href="/interview" variant="primary" className="px-6 text-center text-[15px] sm:px-7">
                Explore free interview questions
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </CTA>
              <CTA href="/code-challenge" variant="secondary" className="px-6 text-[15px] sm:px-7">
                <Code2 aria-hidden className="h-4 w-4" />
                Start coding practice
              </CTA>
            </div>

            <Link
              href="/ai/interview"
              className="lp-enter group mt-5 inline-flex min-h-[40px] items-center gap-2 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              style={delay(300)}
            >
              <Sparkles aria-hidden className="h-4 w-4 text-teal-700 dark:text-teal-300" />
              Or try an AI mock interview
              <ArrowRight
                aria-hidden
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>

            <ul
              className="lp-enter mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-6 text-sm text-muted-foreground"
              style={delay(360)}
            >
              {[
                "Free questions and answers",
                "Coding challenges",
                "Learn at your own pace",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check aria-hidden className="h-4 w-4 text-teal-700 dark:text-teal-300" strokeWidth={2.5} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Product showcase */}
          <div className="lp-enter relative min-w-0 lg:col-span-6 lg:pl-6" style={delay(200)}>
            <HeroProductPreview />

            {/* Compact coding challenge preview (real challenge data) */}
            <Link
              href="/code-challenge"
              aria-label={`Solve ${challenge.title} free (${challenge.difficulty} coding challenge)`}
              className="group mt-4 block rounded-2xl border border-border bg-card p-3.5 shadow-lg transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-teal-600/40 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 lg:absolute lg:-bottom-8 lg:-right-5 lg:mt-0 lg:w-[248px]"
            >
              <div className="lp-float">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-code inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    <FlaskConical aria-hidden className="h-3.5 w-3.5 text-teal-700 dark:text-teal-300" />
                    Coding challenge
                  </span>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-300">
                    {challenge.difficulty}
                  </span>
                </div>
                <p className="mt-2 font-semibold text-foreground">{challenge.title}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {challenge.category} · {challenge.testCases.length} test cases
                </p>
                <p className="font-code mt-2.5 truncate rounded-lg bg-muted px-3 py-1.5 text-[12px] text-foreground">
                  {challenge.functionName}(nums, target)
                </p>
                <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-teal-700 dark:text-teal-300">
                  Solve it free
                  <ArrowRight aria-hidden className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
