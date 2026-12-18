"use client";
import React, { useId, useMemo, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  Briefcase,
  ChevronDown,
  Code2,
  ExternalLink,
  ListOrdered,
  MessageSquareText,
  ThumbsUp,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { InterviewQuestion } from "@/types";
import QuestionBadges from "@/components/QuestionBadges";
import {
  getSectionLabels,
  resolveQuestionContent,
  type QuestionContext,
} from "@/lib/interview/questionContent";
import QuestionMarkdown from "./QuestionMarkdown";
import QuestionCodeBlock from "./QuestionCodeBlock";
import QuickAnswerPreviewNote from "./QuickAnswerPreviewNote";

interface QuestionCardProps {
  question: InterviewQuestion;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
  likes: number;
  hasLiked: boolean;
  onLike: () => void;
  /** "role" switches to role-oriented section labels. Defaults to the language-specific card. */
  context?: QuestionContext;
  /** Theme accent: primary (emerald, language pages) or secondary (blue, role pages). */
  accent?: "primary" | "secondary";
  /**
   * Guest quick-answer preview (SEO Phase 2A pilot): the server sent only the
   * reviewed quickAnswer. Adds the free-account note under it.
   */
  quickAnswerPreview?: boolean;
  /**
   * Heading level of the question title. Defaults to h2 (unchanged markup).
   * The guest grouped layout nests cards under a section h2, so it passes h3;
   * the card's section headings then step down to h4.
   */
  titleAs?: "h2" | "h3";
}

const ACCENT = {
  primary: {
    rail: "gradient-primary",
    border: "border-primary/40",
    hoverBorder: "hover:border-primary/40",
    toggleOpen: "border-primary/50 bg-primary/10",
    toggleHover: "hover:border-primary/50 hover:bg-primary/5",
  },
  secondary: {
    rail: "gradient-secondary",
    border: "border-secondary/40",
    hoverBorder: "hover:border-secondary/40",
    toggleOpen: "border-secondary/50 bg-secondary/10",
    toggleHover: "hover:border-secondary/50 hover:bg-secondary/5",
  },
} as const;

function SectionHeading({
  icon: Icon,
  children,
  className,
  as: Tag = "h3",
}: {
  icon: React.ElementType;
  children: React.ReactNode;
  className?: string;
  as?: "h3" | "h4";
}) {
  return (
    <Tag
      className={cn(
        "mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em]",
        className ?? "text-muted-foreground"
      )}
    >
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      {children}
    </Tag>
  );
}

/**
 * Interview question card shared by the language-specific and role-based
 * sections (`context` / `accent` select the variant).
 *
 * Renders legacy documents (answer + codeExample) and structured v2 documents
 * with the same component; every section renders only when its data exists.
 * Progressive disclosure: "Show answer" reveals the primary answer (quick
 * answer, or the legacy answer); "Learn more" reveals the deeper sections
 * (explanation, code, real-world example, mistakes, follow-ups, references).
 * Hiding the answer also collapses "Learn more", so it always reopens on the
 * short answer.
 *
 * Both panels stay in the DOM (toggled with `hidden`) so the content is in the
 * server HTML for crawlers; the server has already removed all answer content
 * from locked questions before it reaches this component.
 */
export default function QuestionCard({
  question,
  index,
  isExpanded,
  onToggle,
  likes,
  hasLiked,
  onLike,
  context = "language",
  accent = "primary",
  quickAnswerPreview = false,
  titleAs: TitleTag = "h2",
}: QuestionCardProps) {
  const sub = TitleTag === "h3" ? "h4" : "h3";
  const uid = useId();
  const titleId = `${uid}-title`;
  const panelId = `${uid}-panel`;
  const moreId = `${uid}-more`;
  const [learnMoreOpen, setLearnMoreOpen] = useState(false);
  // Reset policy: whenever the answer is hidden (by this card or by the parent
  // list), the deeper content collapses too. Adjusting state during render
  // avoids a flash of the expanded state on the next open.
  if (!isExpanded && learnMoreOpen) setLearnMoreOpen(false);
  const content = useMemo(() => resolveQuestionContent(question), [question]);
  const labels = getSectionLabels(question, context);
  const theme = ACCENT[accent];
  const number = String(index + 1).padStart(2, "0");
  const hasDeeperContent = Boolean(
    content.explanation ||
      content.code ||
      content.realWorldExample ||
      content.commonMistakes.length ||
      content.followUpQuestions.length ||
      content.references.length
  );
  // "Learn more" only makes sense when there is a primary answer to sit above it.
  const deeperCollapsible = Boolean(content.primaryAnswer) && hasDeeperContent;

  const codeSection = content.code && (
    <section>
      <SectionHeading as={sub} icon={Code2}>{labels.code}</SectionHeading>
      <QuestionCodeBlock code={content.code.source} language={content.code.language} />
      {content.code.explanation && (
        <QuestionMarkdown
          source={content.code.explanation}
          category={question.category}
          className="mt-2.5 text-sm leading-6 text-muted-foreground"
        />
      )}
    </section>
  );

  const realWorldSection = content.realWorldExample && (
    <section className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] p-3.5 sm:p-4">
      <SectionHeading as={sub} icon={Briefcase} className="text-emerald-800 dark:text-emerald-300">
        {labels.realWorld}
      </SectionHeading>
      <QuestionMarkdown source={content.realWorldExample} category={question.category} />
    </section>
  );

  return (
    <article
      aria-labelledby={titleId}
      className={cn(
        "group relative overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm",
        "transition-[border-color,box-shadow] duration-300",
        isExpanded
          ? cn(theme.border, "shadow-lg")
          : cn("border-border/70 hover:shadow-md", theme.hoverBorder)
      )}
    >
      {/* Accent rail */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-y-0 left-0 w-1 transition-opacity duration-300",
          theme.rail,
          isExpanded ? "opacity-100" : "opacity-0 group-hover:opacity-60"
        )}
      />

      {/* 1. Question header */}
      <header className="px-4 pb-3.5 pt-4 sm:px-6 md:px-8 md:pb-4 md:pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="text-mono text-xs font-semibold text-muted-foreground tabular-nums"
            aria-hidden="true"
          >
            Q{number}
          </span>
          <QuestionBadges category={question.category} level={question.level} type={question.type} />
        </div>

        <TitleTag
          id={titleId}
          className="mt-2 break-words text-lg font-semibold leading-snug tracking-tight text-foreground md:text-xl"
        >
          {question.question}
        </TitleTag>

        <div className="mt-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isExpanded}
            aria-controls={panelId}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-4 text-sm font-semibold sm:min-h-10",
              "transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              isExpanded
                ? cn(theme.toggleOpen, "text-foreground")
                : cn("border-border", theme.toggleHover)
            )}
          >
            {quickAnswerPreview
              ? isExpanded
                ? "Hide quick answer"
                : "Show quick answer"
              : isExpanded
                ? "Hide answer"
                : "Show answer"}
            <ChevronDown
              aria-hidden="true"
              className={cn(
                "h-4 w-4 transition-transform duration-300 motion-reduce:transition-none",
                isExpanded && "rotate-180"
              )}
            />
          </button>

          <button
            type="button"
            onClick={onLike}
            aria-pressed={hasLiked}
            aria-label={`${hasLiked ? "Unlike" : "Like"} this question (${likes} ${likes === 1 ? "like" : "likes"})`}
            className={cn(
              "inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-3 text-sm font-medium sm:min-h-10",
              "transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              hasLiked
                ? "bg-rose-500/10 text-rose-600 ring-1 ring-inset ring-rose-500/30 dark:text-rose-300"
                : "bg-muted text-muted-foreground hover:bg-muted/70 hover:text-foreground"
            )}
          >
            <ThumbsUp
              aria-hidden="true"
              className={cn("h-4 w-4", hasLiked && "fill-current")}
            />
            <span className="tabular-nums">{likes}</span>
          </button>
        </div>
      </header>

      {/* Answer panel */}
      <div
        id={panelId}
        role="region"
        aria-labelledby={titleId}
        hidden={!isExpanded}
        className="border-t border-border/60 bg-muted/20 px-4 py-4 sm:px-6 md:px-8 md:py-5 animate-in fade-in-0 slide-in-from-top-1 duration-300 motion-reduce:animate-none"
      >
        <div className="space-y-5">
          {/* 2. Quick interview answer / generic legacy Answer, then the "Learn more" control */}
          {content.primaryAnswer && (
            <div className="space-y-3">
              {content.answerVariant === "quick" ? (
                <section className="rounded-xl border border-blue-500/20 border-l-4 border-l-blue-500 bg-blue-500/[0.06] p-3.5 sm:p-4 dark:bg-blue-400/[0.07]">
                  <SectionHeading as={sub} icon={Zap} className="text-blue-700 dark:text-blue-300">
                    Quick interview answer
                  </SectionHeading>
                  <QuestionMarkdown
                    source={content.primaryAnswer}
                    category={question.category}
                    className="text-base leading-7 text-foreground"
                  />
                </section>
              ) : (
                <section>
                  <SectionHeading as={sub} icon={MessageSquareText}>Answer</SectionHeading>
                  <QuestionMarkdown source={content.primaryAnswer} category={question.category} />
                </section>
              )}

              {quickAnswerPreview && <QuickAnswerPreviewNote />}

              {deeperCollapsible && (
                <button
                  type="button"
                  onClick={() => setLearnMoreOpen((open) => !open)}
                  aria-expanded={learnMoreOpen}
                  aria-controls={moreId}
                  aria-describedby={titleId}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold sm:min-h-10",
                    "transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    learnMoreOpen
                      ? cn(theme.toggleOpen, "text-foreground")
                      : cn("border-border text-foreground", theme.toggleHover)
                  )}
                >
                  {learnMoreOpen ? "Show less" : "Learn more"}
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      "h-4 w-4 transition-transform duration-300 motion-reduce:transition-none",
                      learnMoreOpen && "rotate-180"
                    )}
                  />
                </button>
              )}
            </div>
          )}

          {/* Deeper content: always server-rendered, visually collapsed until "Learn more". */}
          <div
            id={moreId}
            hidden={!hasDeeperContent || (deeperCollapsible && !learnMoreOpen)}
            className="space-y-5 animate-in fade-in-0 duration-200 motion-reduce:animate-none"
          >
            {/* 3. Detailed explanation */}
            {content.explanation && (
              <section>
                <SectionHeading as={sub} icon={BookOpen}>Detailed explanation</SectionHeading>
                <QuestionMarkdown source={content.explanation} category={question.category} />
              </section>
            )}

            {/* 4./5. Code example and real-world example (scenario first for behavioral role questions) */}
            {labels.realWorldFirst ? (
              <>
                {realWorldSection}
                {codeSection}
              </>
            ) : (
              <>
                {codeSection}
                {realWorldSection}
              </>
            )}

            {/* 6. Common interview mistakes */}
            {content.commonMistakes.length > 0 && (
              <section className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-3.5 sm:p-4">
                <SectionHeading as={sub} icon={AlertTriangle} className="text-amber-800 dark:text-amber-300">
                  Common interview mistakes
                </SectionHeading>
                <ul role="list" className="space-y-1.5">
                  {content.commonMistakes.map((mistake, i) => (
                    <li key={i} className="flex gap-2.5 text-[0.95rem] leading-7 text-foreground/90">
                      <span
                        aria-hidden="true"
                        className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500"
                      />
                      <QuestionMarkdown source={mistake} category={question.category} className="min-w-0" />
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 7. Follow-up questions */}
            {content.followUpQuestions.length > 0 && (
              <section>
                <SectionHeading as={sub} icon={ListOrdered}>Follow-up questions</SectionHeading>
                {/* role="list" keeps list semantics in Safari when list-style is removed */}
                <ol role="list" className="space-y-1.5">
                  {content.followUpQuestions.map((followUp, i) => (
                    <li key={i} className="flex gap-3 text-[0.95rem] leading-7 text-foreground/90">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300"
                      >
                        {i + 1}
                      </span>
                      <QuestionMarkdown source={followUp} category={question.category} className="min-w-0" />
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {content.references.length > 0 && (
              <section className="border-t border-border/60 pt-3">
                <SectionHeading as={sub} icon={ExternalLink}>References</SectionHeading>
                <ul className="flex flex-wrap gap-2">
                  {content.references.map((ref) => (
                    <li key={ref.url}>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border px-3 text-xs font-medium text-foreground transition-colors duration-200 hover:border-primary/50 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {ref.title}
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {!content.hasAnyContent && (
            <p className="text-sm text-muted-foreground">An answer for this question is coming soon.</p>
          )}
        </div>
      </div>
    </article>
  );
}
