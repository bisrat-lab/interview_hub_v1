import { Compass, ListChecks, Trophy } from "lucide-react";
import { Container, SectionHeading, delay } from "./primitives";

const STEPS = [
  {
    icon: Compass,
    title: "Choose your path",
    body: "Pick a technology, a programming language, or the job role you're interviewing for.",
  },
  {
    icon: ListChecks,
    title: "Practice and improve",
    body: "Work through interview questions with answers, then solve coding challenges against real test cases.",
  },
  {
    icon: Trophy,
    title: "Get interview ready",
    body: "Walk in confident. When you want extra reps, add AI mock interviews and a personalized study plan.",
    note: "AI practice is optional",
  },
];

export default function HowItWorks() {
  return (
    <section
      aria-labelledby="how-heading"
      className="border-y border-border bg-slate-50/70 py-20 sm:py-28 dark:bg-white/[0.02]"
    >
      <Container>
        <SectionHeading
          id="how-heading"
          align="center"
          eyebrow="How DevVlt works"
          title="Your interview preparation journey starts here"
        />

        <ol className="relative mt-14 grid gap-5 md:grid-cols-3 md:gap-6">
          {/* Connector line (desktop) */}
          <span
            aria-hidden
            className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-9 hidden h-px bg-gradient-to-r from-teal-600/0 via-teal-600/40 to-teal-600/0 md:block"
          />
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              data-reveal
              style={delay(i * 110)}
              className="relative flex gap-5 rounded-3xl border border-border bg-card p-6 md:flex-col md:items-center md:gap-0 md:p-8 md:text-center"
            >
              <div className="relative shrink-0">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-700 text-white shadow-[0_10px_24px_-10px_rgba(15,118,110,0.7)] dark:bg-teal-300 dark:text-navy">
                  <step.icon aria-hidden className="h-5 w-5" />
                </span>
                <span className="font-code absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full border border-border bg-background px-1.5 text-[10px] font-semibold text-foreground">
                  0{i + 1}
                </span>
              </div>
              <div className="md:mt-6">
                <h3 className="text-lg font-bold tracking-tight text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                {step.note && (
                  <p className="font-code mt-3 text-[11px] uppercase tracking-wider text-teal-700 dark:text-teal-300">
                    {step.note}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
