"use client";
import React, { useEffect, useId, useMemo, useState } from "react";
import { InterviewQuestion } from "@/types";
import { BookOpenCheck, ChevronDown, Lock, RotateCcw, Search, SearchX, Sparkles } from "lucide-react";
import { useUser } from "@clerk/nextjs";
import { cn } from "@/lib/utils";
import LockedQuestionCard from "./LockedQuestionCard";
import UnlockQuestionsCTA from "./UnlockQuestionsCTA";
import { GUEST_INITIAL_VISIBLE_COUNT } from "@/lib/access/freeTier";
import QuestionCard from "./question/QuestionCard";
import type { QuestionContext } from "@/lib/interview/questionContent";
import { buildTaxonomyOptions, matchesQuestionFilters } from "@/lib/interview/taxonomy";
import { numberQuestions, partitionGuestQuestions } from "@/lib/interview/guestGrouping";
import GuestRegistrationCTA from "./question/GuestRegistrationCTA";
import LockedQuestionList from "./question/LockedQuestionList";

interface BaseInterviewListProps {
  InterviewData: InterviewQuestion[];
  category: string;
  userFavorites: string[];
  onLike: (questionId: string) => Promise<{
    success: boolean;
    likes: number;
    hasLiked: boolean;
  }>;
  levelOptions?: Array<{ value: string; label: string }>;
  /** Visible label of the level filter ("Difficulty" for languages, "Seniority" for roles). */
  levelLabel?: string;
  /** Hide the level filter, e.g. on a page that is already scoped to one level. */
  showLevelFilter?: boolean;
  /** Hide the question-type filter, e.g. on a page that is already scoped to one type. */
  showTypeFilter?: boolean;
  /** Card variant: section labels for language-specific or role-based questions. */
  cardContext?: QuestionContext;
  /** Theme accent: primary (language pages) or secondary (role pages). */
  accent?: "primary" | "secondary";
  /**
   * Keyword search only, no level/type dropdowns. Used where the page header
   * already provides level and type navigation (role-based pages).
   */
  searchOnly?: boolean;
  /**
   * Guest first-load window, from the server (getGuestInitialVisibleCount).
   * Defaults to GUEST_INITIAL_VISIBLE_COUNT. Display only: what a guest may
   * read was already decided and enforced on the server.
   */
  guestInitialVisibleCount?: number;
  /**
   * "grouped" (guest only, decided on the server by isGuestGroupedLayoutEnabled):
   * readable answers first, one registration CTA, then a compact list of the
   * locked titles. Presentation only; the data is the same redacted list.
   */
  guestLayout?: "default" | "grouped";
  /** Topic used in the grouped layout's section headings, e.g. "TypeScript Medium". */
  guestTopicLabel?: string;
}

const PAGE_SIZE = 5;
/** Locked titles shown per step in the grouped layout's compact list. */
const LOCKED_LIST_PAGE_SIZE = 10;
const SECTION_HEADING = "text-xl font-semibold tracking-tight text-foreground sm:text-2xl";

const FIELD_LABEL =
  "mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground";
const CONTROL =
  "h-11 w-full rounded-full border border-border bg-background text-base text-foreground shadow-sm transition-colors duration-200 sm:text-sm " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background " +
  "[color-scheme:light] dark:[color-scheme:dark]";

function FilterSelect({
  id,
  label,
  value,
  onChange,
  allLabel,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  allLabel: string;
  options: Array<{ value: string; label: string }>;
}) {
  return (
    <div className="min-w-0 sm:w-44">
      <label htmlFor={id} className={FIELD_LABEL}>
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(CONTROL, "cursor-pointer appearance-none pl-4 pr-10")}
        >
          <option value="">{allLabel}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
        />
      </div>
    </div>
  );
}

const BaseInterviewList: React.FC<BaseInterviewListProps> = ({
  InterviewData,
  userFavorites,
  onLike,
  levelOptions = [
    { value: "easy", label: "Easy" },
    { value: "medium", label: "Medium" },
    { value: "hard", label: "Hard" },
  ],
  levelLabel = "Difficulty",
  showLevelFilter = true,
  showTypeFilter = true,
  cardContext = "language",
  accent = "primary",
  searchOnly = false,
  guestInitialVisibleCount = GUEST_INITIAL_VISIBLE_COUNT,
  guestLayout = "default",
  guestTopicLabel,
}) => {
  const { user } = useUser();
  const uid = useId();
  const [showAnswers, setShowAnswers] = useState<{ [key: string]: boolean }>(
    {}
  );
  const [likes, setLikes] = useState<{ [key: string]: number | undefined }>({});
  const [userLikes, setUserLikes] = useState<{ [key: string]: boolean }>({});
  const [filters, setFilters] = useState({
    level: "",
    type: "",
    search: "",
  });
  const [visibleItems, setVisibleItems] = useState(PAGE_SIZE);
  const [visibleLocked, setVisibleLocked] = useState(LOCKED_LIST_PAGE_SIZE);

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setVisibleItems(PAGE_SIZE);
    setVisibleLocked(LOCKED_LIST_PAGE_SIZE);
  };

  const handleResetFilters = () => {
    setFilters({ level: "", type: "", search: "" });
    setVisibleItems(PAGE_SIZE);
    setVisibleLocked(LOCKED_LIST_PAGE_SIZE);
  };

  const handleToggleAnswer = (id: string) => {
    setShowAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    const initialLikes: { [key: string]: number | undefined } = {};
    const initialUserLikes: { [key: string]: boolean } = {};
    InterviewData.forEach((question) => {
      initialLikes[question._id] = question.likes;
      initialUserLikes[question._id] = userFavorites.includes(question._id);
    });
    setLikes(initialLikes);
    setUserLikes(initialUserLikes);
  }, [InterviewData, userFavorites]);

  const handleLike = async (questionId: string) => {
    if (!user) {
      alert("Please sign in to like questions.");
      return;
    }
    try {
      const result = await onLike(questionId);
      if (result.success) {
        setLikes((prev) => ({ ...prev, [questionId]: result.likes }));
        setUserLikes((prev) => ({ ...prev, [questionId]: result.hasLiked }));
      }
    } catch (error) {
      console.error("Error handling like:", error);
    }
  };

  // Type options come from the data itself, one per normalized value, so
  // legacy case variants ("Technical"/"technical") show as a single option.
  // The filter only appears when there is something to choose between.
  const typeOptions = useMemo(
    () => buildTaxonomyOptions(InterviewData.map((q) => q.type)),
    [InterviewData]
  );

  // Level and type compare normalized keys; search is unchanged.
  const filteredData = InterviewData.filter((question) =>
    matchesQuestionFilters(question, filters)
  );

  // Which answers a guest may read is decided and enforced server-side
  // (lib/interview/redaction.ts); here it only sizes the first page.
  const isAuthenticated = !!user;

  const minVisibleForGuests = guestInitialVisibleCount;
  const actualVisibleItems = !isAuthenticated && visibleItems < minVisibleForGuests
    ? minVisibleForGuests
    : visibleItems;

  const visibleData = filteredData.slice(0, actualVisibleItems);
  const hasMoreItems = visibleData.length < filteredData.length;

  const hasActiveFilters = Boolean(filters.level || filters.type || filters.search);
  const showLevelSelect = !searchOnly && showLevelFilter;
  const showTypeSelect = !searchOnly && showTypeFilter && typeOptions.length > 1;
  const filterNoun = searchOnly ? "search" : "filters";
  const resetLabel = searchOnly ? "Reset search" : "Reset filters";
  const total = InterviewData.length;
  const resultSummary = hasActiveFilters
    ? `${filteredData.length} of ${total} ${total === 1 ? "question" : "questions"} match your ${filterNoun}`
    : `${total} ${total === 1 ? "question" : "questions"}`;

  const accentHover =
    accent === "secondary"
      ? "hover:border-secondary/50 hover:bg-secondary/5"
      : "hover:border-primary/50 hover:bg-primary/5";

  // Guest grouped layout: stable partition of the filtered list. Q-numbers are
  // positions in the full server-sorted list, so grouping and filtering never
  // renumber a question.
  const isGrouped = guestLayout === "grouped";
  const grouped = useMemo(() => {
    if (!isGrouped) return null;
    const matching = numberQuestions(InterviewData).filter(({ question }) =>
      matchesQuestionFilters(question, filters)
    );
    return partitionGuestQuestions(matching);
  }, [isGrouped, InterviewData, filters]);

  const emptyState = hasActiveFilters ? (
    <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center">
      <SearchX aria-hidden="true" className="mx-auto h-10 w-10 text-muted-foreground" />
      <h2 className="mt-4 text-lg font-semibold text-foreground">No questions match your {filterNoun}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
        {searchOnly
          ? "Try a shorter or different keyword, or reset the search to see every question."
          : "Try a shorter keyword or a different level, or clear the filters to see every question."}
      </p>
      <button
        type="button"
        onClick={handleResetFilters}
        className={cn(
          "mt-6 inline-flex h-11 items-center gap-2 rounded-full border-2 border-border px-5 text-sm font-semibold text-foreground transition-colors duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          accentHover
        )}
      >
        <RotateCcw aria-hidden="true" className="h-4 w-4" />
        {resetLabel}
      </button>
    </div>
  ) : (
    <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center">
      <Sparkles aria-hidden="true" className="mx-auto h-10 w-10 text-muted-foreground" />
      <h2 className="mt-4 text-lg font-semibold text-foreground">No questions here yet</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
        We&apos;re preparing questions for this topic. Check back soon or explore another category.
      </p>
    </div>
  );

  const topic = guestTopicLabel ? `${guestTopicLabel} ` : "";

  return (
    <div>
      {/* Search and filters */}
      <section
        aria-label={searchOnly ? "Search questions" : "Search and filter questions"}
        className="mb-6 rounded-2xl border border-border/70 bg-card p-4 shadow-sm sm:p-5"
      >
        <div
          className={cn(
            "flex flex-col gap-4 sm:flex-row sm:items-end",
            searchOnly ? "gap-3" : "sm:flex-wrap"
          )}
        >
          <div className="min-w-0 flex-1 sm:min-w-[16rem]">
            <label
              htmlFor={`${uid}-search`}
              className={searchOnly ? "sr-only" : FIELD_LABEL}
            >
              {searchOnly ? "Search questions" : "Search"}
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              />
              <input
                id={`${uid}-search`}
                type="search"
                inputMode="search"
                autoComplete="off"
                placeholder="Search questions by keyword"
                value={filters.search}
                onChange={(e) => handleFilterChange("search", e.target.value)}
                className={cn(CONTROL, "pl-10 pr-4 placeholder:text-muted-foreground")}
              />
            </div>
          </div>

          {showLevelSelect && (
            <FilterSelect
              id={`${uid}-level`}
              label={levelLabel}
              value={filters.level}
              onChange={(value) => handleFilterChange("level", value)}
              allLabel="All levels"
              options={levelOptions}
            />
          )}

          {showTypeSelect && (
            <FilterSelect
              id={`${uid}-type`}
              label="Question type"
              value={filters.type}
              onChange={(value) => handleFilterChange("type", value)}
              allLabel="All types"
              options={typeOptions}
            />
          )}

          <button
            type="button"
            onClick={handleResetFilters}
            disabled={!hasActiveFilters}
            className={cn(
              "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border-2 border-border px-5 text-sm font-semibold text-foreground transition-colors duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              "disabled:cursor-not-allowed disabled:opacity-50",
              hasActiveFilters && accentHover
            )}
          >
            <RotateCcw aria-hidden="true" className="h-4 w-4" />
            {resetLabel}
          </button>
        </div>

        <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">
          {resultSummary}
        </p>
      </section>

      {grouped ? (
        <div className="space-y-10">
          {grouped.readable.length === 0 && grouped.locked.length === 0 && emptyState}

          {/* Section A: answers a guest can read (fully free + approved quick answers) */}
          {grouped.readable.length > 0 && (
            <section aria-labelledby={`${uid}-free`}>
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <h2 id={`${uid}-free`} className={cn(SECTION_HEADING, "flex items-center gap-2")}>
                  <BookOpenCheck
                    aria-hidden="true"
                    className={cn("h-5 w-5 shrink-0", accent === "secondary" ? "text-secondary" : "text-primary")}
                  />
                  Free {topic}interview answers
                </h2>
                <p className="text-sm text-muted-foreground">
                  {grouped.readable.length} {grouped.readable.length === 1 ? "question" : "questions"}
                </p>
              </div>
              <div className="space-y-4 sm:space-y-5">
                {grouped.readable.map(({ question, position }) => {
                  const isPreview = question.quickAnswerPreview === true;
                  return (
                    <QuestionCard
                      key={question._id}
                      question={question}
                      index={position - 1}
                      isExpanded={Boolean(showAnswers[question._id])}
                      onToggle={() => handleToggleAnswer(question._id)}
                      likes={likes[question._id] ?? question.likes ?? 0}
                      hasLiked={Boolean(userLikes[question._id])}
                      onLike={() => handleLike(question._id)}
                      context={cardContext}
                      accent={accent}
                      quickAnswerPreview={isPreview}
                      titleAs="h3"
                    />
                  );
                })}
              </div>
            </section>
          )}

          {/* Section B: one registration CTA */}
          {grouped.locked.length > 0 && (
            <GuestRegistrationCTA
              lockedCount={grouped.locked.length}
              hasReadable={grouped.readable.length > 0}
              accent={accent}
            />
          )}

          {/* Section C: remaining questions, titles only */}
          {grouped.locked.length > 0 && (
            <section aria-labelledby={`${uid}-more`}>
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <h2 id={`${uid}-more`} className={cn(SECTION_HEADING, "flex items-center gap-2")}>
                  <Lock aria-hidden="true" className="h-4 w-4 shrink-0 text-muted-foreground" />
                  {/* "More" only when free answers precede this list. */}
                  {grouped.readable.length > 0 ? `More ${topic}interview questions` : `${topic}interview questions`}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {grouped.locked.length} {grouped.locked.length === 1 ? "question" : "questions"} · free account
                </p>
              </div>
              <LockedQuestionList
                items={grouped.locked.slice(0, visibleLocked)}
                // Level label only where the page mixes levels (not on a level page).
                showLevel={new Set(InterviewData.map((q) => q.level?.toLowerCase())).size > 1}
              />
              {grouped.locked.length > visibleLocked && (
                <div className="mt-6 flex flex-col items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setVisibleLocked((n) => n + LOCKED_LIST_PAGE_SIZE)}
                    className={cn(
                      "inline-flex h-11 items-center rounded-full border-2 border-border px-6 text-sm font-semibold text-foreground shadow-sm transition-colors duration-200",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                      accentHover
                    )}
                  >
                    Show more questions
                  </button>
                  <p className="text-xs text-muted-foreground">
                    Showing {Math.min(visibleLocked, grouped.locked.length)} of {grouped.locked.length}
                  </p>
                </div>
              )}
            </section>
          )}
        </div>
      ) : (
        <>
          {/* Interview Questions List */}
          <div className="space-y-4 sm:space-y-5">
            {visibleData.length > 0 ? (
              visibleData.map((question, index) => {
                // The server decides what is locked (lib/interview/redaction.ts) and
                // strips locked answers before they reach the client. This flag
                // only controls presentation.
                const isPreview = question.quickAnswerPreview === true;
                if (question.isLocked === true && !isPreview) {
                  return <LockedQuestionCard key={question._id} question={question} />;
                }

                return (
                  <QuestionCard
                    key={question._id}
                    question={question}
                    index={index}
                    isExpanded={Boolean(showAnswers[question._id])}
                    onToggle={() => handleToggleAnswer(question._id)}
                    likes={likes[question._id] ?? question.likes ?? 0}
                    hasLiked={Boolean(userLikes[question._id])}
                    onLike={() => handleLike(question._id)}
                    context={cardContext}
                    accent={accent}
                    quickAnswerPreview={isPreview}
                  />
                );
              })
            ) : (
              emptyState
            )}
          </div>

          {/* CTA for unauthenticated users */}
          {!isAuthenticated && filteredData.some((question) => question.isLocked === true) && (
            <UnlockQuestionsCTA />
          )}

          {/* Load More Button */}
          {hasMoreItems && (
            <div className="mt-8 flex flex-col items-center gap-2">
              <button
                type="button"
                // Grow from what is on screen (a guest may start above visibleItems).
                onClick={() => setVisibleItems(() => actualVisibleItems + PAGE_SIZE)}
                className={cn(
                  "inline-flex h-11 items-center rounded-full border-2 border-border px-6 text-sm font-semibold text-foreground shadow-sm transition-colors duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  accentHover
                )}
              >
                Load more questions
              </button>
              <p className="text-xs text-muted-foreground">
                Showing {visibleData.length} of {filteredData.length}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default BaseInterviewList;
