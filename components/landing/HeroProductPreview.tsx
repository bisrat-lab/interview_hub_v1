"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type Sample = {
  id: string;
  label: string;
  icon: string;
  href: string;
  difficulty: "Easy" | "Medium";
  type: string;
  question: string;
  answer: string;
  code: { text: string; tone?: "comment" | "default" }[];
};

/**
 * Representative sample questions — one per stack — mirroring the format of
 * the real question pages (category, level, type, answer + code example).
 */
const SAMPLES: Sample[] = [
  {
    id: "js",
    label: "JavaScript",
    icon: "/icons/tech/javascript.svg",
    href: "/interview/language-specific/javascript",
    difficulty: "Easy",
    type: "Conceptual",
    question: "What is the difference between == and === in JavaScript?",
    answer:
      "=== compares both value and type with no conversion. == converts the operands to a common type first, which can produce surprising results.",
    code: [
      { text: "0 == '0'    // true  (string coerced)" },
      { text: "0 === '0'   // false (number vs string)" },
      { text: "null == undefined  // true", tone: "comment" },
    ],
  },
  {
    id: "react",
    label: "React",
    icon: "/icons/tech/react.svg",
    href: "/interview/language-specific/react",
    difficulty: "Medium",
    type: "Conceptual",
    question: "Why does React need a stable key prop when rendering lists?",
    answer:
      "Keys let React match items between renders. Using the array index can attach state to the wrong item when the list is reordered or filtered.",
    code: [
      { text: "{todos.map((todo) => (" },
      { text: "  <Todo key={todo.id} {...todo} />" },
      { text: "))}" },
    ],
  },
  {
    id: "next",
    label: "Next.js",
    icon: "/icons/tech/nextjs.svg",
    href: "/interview/language-specific/next",
    difficulty: "Medium",
    type: "Practical",
    question: "When should a component be a Client Component in the App Router?",
    answer:
      "Components are Server Components by default. Add \"use client\" only when you need state, effects, event handlers, or browser APIs.",
    code: [
      { text: "\"use client\";", tone: "comment" },
      { text: "export function LikeButton() {" },
      { text: "  const [liked, setLiked] = useState(false);" },
    ],
  },
];

export default function HeroProductPreview() {
  const [active, setActive] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const baseId = useId();
  const sample = SAMPLES[active];
  const answerId = `${baseId}-answer`;

  const select = (index: number) => {
    setActive(index);
    setShowAnswer(false);
  };

  const onTabKey = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next =
      e.key === "ArrowRight"
        ? (index + 1) % SAMPLES.length
        : (index - 1 + SAMPLES.length) % SAMPLES.length;
    select(next);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-[0_30px_80px_-30px_rgba(11,23,42,0.35)] dark:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
      {/* Window chrome */}
      <div className="flex items-center gap-3 border-b border-border bg-muted/50 px-4 py-3">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
        </div>
        <div className="font-code flex-1 truncate rounded-md bg-background/80 px-3 py-1 text-center text-[11px] text-muted-foreground">
          devvlt.com/interview/language-specific
        </div>
      </div>

      {/* Technology tabs */}
      <div
        role="tablist"
        aria-label="Sample question technology"
        className="flex gap-1 overflow-x-auto border-b border-border px-3 pt-3"
      >
        {SAMPLES.map((s, i) => {
          const selected = i === active;
          return (
            <button
              key={s.id}
              id={`${baseId}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => onTabKey(e, i)}
              className={cn(
                "relative -mb-px flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 rounded-t-lg px-3 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500",
                selected
                  ? "border border-b-card border-border bg-card text-foreground"
                  : "border border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              <Image src={s.icon} alt="" width={16} height={16} aria-hidden className={s.id === "next" ? "dark:invert" : undefined} />
              {s.label}
            </button>
          );
        })}
      </div>

      {/* Question panel */}
      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        className="p-5 sm:p-6 lg:pb-28"
      >
        <div key={sample.id} className="lp-swap space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-muted px-2.5 py-1 font-medium text-foreground">
              {sample.label}
            </span>
            <span
              className={cn(
                "rounded-full px-2.5 py-1 font-medium",
                sample.difficulty === "Easy"
                  ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-300"
                  : "bg-amber-50 text-amber-800 dark:bg-amber-400/10 dark:text-amber-300"
              )}
            >
              {sample.difficulty}
            </span>
            <span className="rounded-full bg-sky-50 px-2.5 py-1 font-medium text-sky-800 dark:bg-sky-400/10 dark:text-sky-300">
              {sample.type}
            </span>
            <span className="ml-auto hidden text-muted-foreground sm:inline">Sample question</span>
          </div>

          <p className="text-lg font-semibold leading-snug text-foreground sm:text-xl">
            {sample.question}
          </p>

          <button
            type="button"
            aria-expanded={showAnswer}
            aria-controls={answerId}
            onClick={() => setShowAnswer((v) => !v)}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold text-foreground transition-colors duration-200 hover:border-teal-600/50 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            {showAnswer ? "Hide answer" : "Show answer"}
            <ChevronDown
              aria-hidden
              className={cn("h-4 w-4 transition-transform duration-300", showAnswer && "rotate-180")}
            />
          </button>

          <div
            id={answerId}
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
              showAnswer ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            )}
            aria-hidden={!showAnswer}
          >
            <div className="overflow-hidden">
              <div className="space-y-3 pt-1">
                <p className="text-sm leading-relaxed text-muted-foreground">{sample.answer}</p>
                <pre className="font-code overflow-x-auto rounded-xl bg-navy p-4 text-[12.5px] leading-relaxed text-slate-200">
                  {sample.code.map((line, i) => (
                    <div key={i} className={line.tone === "comment" ? "text-teal-300" : undefined}>
                      {line.text}
                    </div>
                  ))}
                </pre>
              </div>
            </div>
          </div>

          <Link
            href={sample.href}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-800 dark:text-teal-300 dark:hover:text-teal-200"
          >
            More {sample.label} questions
            <ArrowRight
              aria-hidden
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
