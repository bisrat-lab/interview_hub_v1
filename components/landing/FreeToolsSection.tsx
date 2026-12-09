import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Briefcase, BookOpenText, Terminal, Info } from "lucide-react";
import { GUEST_FREE_CHALLENGE_COUNT, GUEST_FREE_QUESTION_COUNT } from "@/lib/access/freeTier";
import { CodeChallengeData, LANGUAGE_VERSIONS, professions, tech } from "@/constants";
import { Container, FreeTag, SectionHeading, delay } from "./primitives";

const LANGUAGE_LABELS: Record<string, string> = {
  javascript: "JavaScript",
  typescript: "TypeScript",
  python: "Python",
  java: "Java",
  csharp: "C#",
  php: "PHP",
};

const runLanguages = Object.keys(LANGUAGE_VERSIONS).map((k) => LANGUAGE_LABELS[k] ?? k);
const availableRoles = professions.filter((p) => p.launched);

function CardLink({ children }: { children: React.ReactNode }) {
  return (
    <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-teal-700 dark:text-teal-300">
      {children}
      <ArrowRight
        aria-hidden
        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
      />
    </span>
  );
}

const cardBase =
  "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-8 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-teal-600/40 hover:shadow-[0_24px_60px_-28px_rgba(11,23,42,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function IconTile({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-teal-600/20 bg-teal-50 text-teal-700 transition-transform duration-300 group-hover:scale-105 dark:border-teal-300/20 dark:bg-teal-300/10 dark:text-teal-300">
      {children}
    </span>
  );
}

export default function FreeToolsSection() {
  return (
    <section id="free-tools" aria-labelledby="free-tools-heading" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="free-tools-heading"
            eyebrow="Free practice tools"
            title={
              <>
                Everything you need to prepare —{" "}
                <span className="text-teal-700 dark:text-teal-300">for free</span>
              </>
            }
            description="Explore developer interview questions, practice coding, and build confidence at your own pace."
          />
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-6 lg:grid-rows-[auto_auto]">
          {/* 1 — Language-specific (feature card) */}
          <div data-reveal style={delay(0)} className="lg:col-span-4 lg:row-span-2">
            <Link href="/interview/language-specific" className={cardBase}>
              <div
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/10 blur-3xl transition-opacity duration-500 group-hover:opacity-80"
              />
              <div className="relative flex items-center justify-between">
                <IconTile>
                  <BookOpenText aria-hidden className="h-5 w-5" />
                </IconTile>
                <FreeTag />
              </div>
              <h3 className="relative mt-6 text-2xl font-bold tracking-tight text-foreground sm:text-[1.75rem]">
                Language-specific questions
              </h3>
              <p className="relative mt-3 max-w-md text-pretty leading-relaxed text-muted-foreground">
                Study the concepts interviewers actually probe — from closures and the event
                loop to rendering, routing, and version control — with answers and code examples.
              </p>

              <ul className="relative mt-8 grid grid-cols-3 gap-2.5 sm:grid-cols-6" aria-label="Available technologies">
                {tech.map((t) => (
                  <li
                    key={t.category}
                    className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-background/70 px-2 py-3 text-center transition-colors duration-300 group-hover:border-teal-600/20"
                  >
                    <Image src={t.icon} alt="" width={28} height={28} aria-hidden className={`h-7 w-7 ${t.icon.includes("nextjs") ? "dark:invert" : ""}`} />
                    <span className="text-[11px] font-medium leading-tight text-foreground">{t.title}</span>
                  </li>
                ))}
              </ul>

              <div className="relative mt-8 hidden rounded-2xl border border-border bg-background/70 sm:block">
                <p className="font-code border-b border-border px-4 py-2.5 text-[10px] uppercase tracking-wider text-muted-foreground">
                  Example topics · filter by Easy, Medium, Hard
                </p>
                <ul className="divide-y divide-border text-sm">
                  {[
                    ["How does the JavaScript event loop work?", "JavaScript", "Medium"],
                    ["What problem does useMemo solve?", "React", "Medium"],
                    ["Explain git rebase vs. git merge", "Git", "Easy"],
                  ].map(([q, topic, level]) => (
                    <li key={q} className="flex items-center gap-3 px-4 py-3">
                      <span className="min-w-0 flex-1 truncate font-medium text-foreground">{q}</span>
                      <span className="hidden text-xs text-muted-foreground md:inline">{topic}</span>
                      <span
                        className={
                          level === "Easy"
                            ? "rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-300"
                            : "rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-400/10 dark:text-amber-300"
                        }
                      >
                        {level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <CardLink>Explore technologies</CardLink>
            </Link>
          </div>

          {/* 2 — Role-based */}
          <div data-reveal style={delay(90)} className="lg:col-span-2">
            <Link href="/interview/by-profession" className={cardBase}>
              <div className="flex items-center justify-between">
                <IconTile>
                  <Briefcase aria-hidden className="h-5 w-5" />
                </IconTile>
                <FreeTag />
              </div>
              <h3 className="mt-6 text-xl font-bold tracking-tight text-foreground">
                Role-based interview questions
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Question sets organized around the job you&apos;re targeting.
              </p>
              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Roles with questions available">
                {availableRoles.map((r) => (
                  <li
                    key={r.category}
                    className="rounded-full border border-border px-2.5 py-1 text-xs font-medium text-foreground"
                  >
                    {r.title}
                  </li>
                ))}
              </ul>
              <CardLink>Browse job roles</CardLink>
            </Link>
          </div>

          {/* 3 — Coding challenges */}
          <div data-reveal style={delay(180)} className="lg:col-span-2">
            <Link href="/code-challenge" className={cardBase}>
              <div className="flex items-center justify-between">
                <IconTile>
                  <Terminal aria-hidden className="h-5 w-5" />
                </IconTile>
                <FreeTag />
              </div>
              <h3 className="mt-6 text-xl font-bold tracking-tight text-foreground">
                Coding challenges
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {CodeChallengeData.length} problem-solving exercises with hints. Write your
                solution in the browser and run it against test cases.
              </p>
              <p className="font-code mt-5 text-xs leading-relaxed text-muted-foreground">
                <span className="text-foreground">Run in:</span> {runLanguages.join(" · ")}
              </p>
              <CardLink>Start coding</CardLink>
            </Link>
          </div>
        </div>

        {/* Honest access note */}
        <p
          data-reveal
          className="mt-6 flex items-start gap-2.5 rounded-2xl border border-dashed border-border px-4 py-3 text-sm text-muted-foreground sm:items-center"
        >
          <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-teal-700 sm:mt-0 dark:text-teal-300" />
          <span>
            No sign-up needed to start: read up to {GUEST_FREE_QUESTION_COUNT} answers in every topic
            and open the first {GUEST_FREE_CHALLENGE_COUNT} coding challenges. A{" "}
            <Link href="/sign-up" className="font-semibold text-foreground underline decoration-teal-600/40 underline-offset-4 hover:decoration-teal-600">
              free account
            </Link>{" "}
            unlocks all of them.
          </span>
        </p>
      </Container>
    </section>
  );
}
