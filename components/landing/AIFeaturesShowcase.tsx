import Link from "next/link";
import { ArrowRight, Bot, Coins, FileText, MessageSquare, Sparkles, User } from "lucide-react";
import { CTA, Container, Eyebrow, SectionHeading, delay } from "./primitives";

/** Interface preview of the AI interview flow (technical / behavioral / pressure). */
function InterviewMock() {
  return (
    <div aria-hidden className="rounded-2xl border border-white/10 bg-navy-800/80 p-4 sm:p-5">
      <div className="flex flex-wrap gap-1.5">
        {["Technical", "Behavioral", "Pressure mode"].map((t, i) => (
          <span
            key={t}
            className={
              i === 0
                ? "rounded-full bg-teal-300 px-2.5 py-1 text-[11px] font-semibold text-navy"
                : "rounded-full border border-white/15 px-2.5 py-1 text-[11px] font-medium text-slate-300"
            }
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-4 space-y-3 text-[13px] leading-relaxed">
        <div className="flex gap-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-300/15 text-teal-300">
            <Bot className="h-3.5 w-3.5" />
          </span>
          <p className="rounded-2xl rounded-tl-sm bg-white/[0.06] px-3.5 py-2.5 text-slate-200">
            How would you prevent unnecessary re-renders in a large React list?
          </p>
        </div>
        <div className="flex flex-row-reverse gap-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-slate-300">
            <User className="h-3.5 w-3.5" />
          </span>
          <p className="rounded-2xl rounded-tr-sm bg-teal-300/10 px-3.5 py-2.5 text-slate-200">
            I&apos;d memoize row components and keep item keys stable…
          </p>
        </div>
        <div className="flex gap-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-300/15 text-teal-300">
            <Bot className="h-3.5 w-3.5" />
          </span>
          <p className="rounded-2xl rounded-tl-sm bg-white/[0.06] px-3.5 py-2.5 text-slate-200">
            <span className="font-code mr-1.5 text-[10px] uppercase tracking-wider text-teal-300">
              Follow-up
            </span>
            When would memoization not help?
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
        <p className="font-code text-[10px] uppercase tracking-wider text-slate-400">Example feedback</p>
        <ul className="mt-2 space-y-1.5 text-[12.5px] text-slate-300">
          <li className="flex gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
            Strength: clear reasoning about stable keys
          </li>
          <li className="flex gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
            Improve: mention list virtualization for very long lists
          </li>
        </ul>
      </div>
    </div>
  );
}

/** Interface preview of the job-description driven prep plan. */
function JobPrepMock() {
  return (
    <div aria-hidden className="rounded-2xl border border-white/10 bg-navy-800/80 p-4 sm:p-5">
      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
        <p className="font-code flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-slate-400">
          <FileText className="h-3 w-3" /> Job description
        </p>
        <p className="mt-2 line-clamp-2 text-[12.5px] leading-relaxed text-slate-300">
          Frontend Engineer — build accessible React and TypeScript interfaces, own performance,
          collaborate on design systems…
        </p>
      </div>

      <p className="font-code mt-4 text-[10px] uppercase tracking-wider text-slate-400">Extracted skills</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {["React", "TypeScript", "Accessibility", "Performance", "Design systems"].map((s) => (
          <span key={s} className="rounded-full border border-teal-300/25 bg-teal-300/10 px-2.5 py-1 text-[11px] font-medium text-teal-200">
            {s}
          </span>
        ))}
      </div>

      <p className="font-code mt-4 text-[10px] uppercase tracking-wider text-slate-400">Your plan</p>
      <ol className="mt-2 space-y-2 text-[12.5px]">
        {[
          ["Day 1", "Core React patterns + targeted questions"],
          ["Day 2", "TypeScript & typing component APIs"],
          ["Day 3", "Coding challenge practice"],
        ].map(([day, task]) => (
          <li key={day} className="flex items-center gap-3 rounded-lg bg-white/[0.04] px-3 py-2">
            <span className="font-code w-11 shrink-0 text-[11px] text-teal-300">{day}</span>
            <span className="text-slate-200">{task}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <span aria-hidden className="mt-2 h-1 w-3 shrink-0 rounded-full bg-teal-300" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function AIFeaturesShowcase() {
  return (
    <section
      id="ai"
      aria-labelledby="ai-heading"
      className="relative scroll-mt-20 overflow-hidden border-y border-white/5 bg-navy py-20 dark:bg-[#060E1C] text-white sm:py-28"
    >
      <div aria-hidden className="lp-grid-bg-dark pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-400/20 blur-[120px]"
      />

      <Container className="relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="ai-heading"
            tone="dark"
            eyebrow="DevVlt AI · Next step"
            title="Ready to take your preparation further?"
            description="Practice realistic interviews and create personalized preparation plans with DevVlt AI."
          />
          <p
            data-reveal
            className="inline-flex max-w-sm items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-300"
          >
            <Coins aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
            <span>
              Requires a free account. Each session uses 5 credits, and new accounts include 5.{" "}
              <Link href="/pricing" className="font-semibold text-white underline decoration-teal-300/50 underline-offset-4 hover:decoration-teal-300">
                See pricing
              </Link>
            </span>
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {/* AI Mock Interview */}
          <article
            data-reveal
            style={delay(0)}
            className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-teal-300/30 sm:p-8"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-300/15 text-teal-300">
                <MessageSquare aria-hidden className="h-5 w-5" />
              </span>
              <Eyebrow tone="dark">AI mock interview</Eyebrow>
            </div>
            <h3 className="mt-5 text-2xl font-bold tracking-tight text-white">
              Rehearse with an interviewer that listens
            </h3>
            <p className="mt-3 leading-relaxed text-slate-300">
              Answer each question in your own words, get follow-ups based on what you said, then
              review a report of how you did.
            </p>
            <FeatureList
              items={[
                "Technical interview simulation",
                "Behavioral interview practice",
                "Follow-up questions",
                "AI feedback & performance report",
              ]}
            />
            <div className="mt-8">
              <InterviewMock />
            </div>
            <div className="mt-8">
              <CTA href="/ai/interview" variant="onDark">
                <Sparkles aria-hidden className="h-4 w-4" />
                Explore AI interviews
                <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </CTA>
            </div>
          </article>

          {/* AI Job Prep */}
          <article
            data-reveal
            style={delay(120)}
            className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-teal-300/30 sm:p-8"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-300/15 text-teal-300">
                <FileText aria-hidden className="h-5 w-5" />
              </span>
              <Eyebrow tone="dark">AI job prep planner</Eyebrow>
            </div>
            <h3 className="mt-5 text-2xl font-bold tracking-tight text-white">
              Turn a job description into a study plan
            </h3>
            <p className="mt-3 leading-relaxed text-slate-300">
              Paste the posting (and optionally your resume). DevVlt pulls out the key skills and
              builds preparation around them.
            </p>
            <FeatureList
              items={[
                "Job-description-based preparation",
                "Personalized interview questions",
                "Relevant coding practice",
                "Structured day-by-day roadmap",
              ]}
            />
            <div className="mt-8">
              <JobPrepMock />
            </div>
            <div className="mt-8">
              <CTA href="/ai/job-prep" variant="onDarkGhost">
                Create your study plan
                <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </CTA>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
