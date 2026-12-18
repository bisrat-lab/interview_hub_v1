import React from "react";
import Link from "next/link";
import InterviewList from "@/components/InterviewList";
import { Button } from "@/components/ui/button";
import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import {
  getGuestInitialVisibleCount,
  getPublicQuestions,
  redactQuestionsForViewer,
} from "@/lib/interview/redaction";
import {
  getCachedGuestPublicQuestionIds,
  getCachedGuestQuickAnswerPreviews,
  getCachedUserFavorites,
} from "@/lib/data/cachedFetchers";
import { getQuestionsByFilters } from "@/lib/data/seo-fetchers";
import { generateInterviewMetadata } from "@/lib/seo/metadata-generator";
import { isGuestGroupedLayoutEnabled } from "@/lib/access/guestQuestionLayout";
import { generateFAQSchema, generateBreadcrumbSchema, generateJSONLD } from "@/lib/seo/structured-data";
import { getBreadcrumbItems } from "@/lib/seo/internal-links";
import {
  DIFFICULTY_LEVELS,
  LANGUAGE_CATEGORIES,
  QUESTION_TYPES,
  capitalize,
  resolveFilterPageOrNotFound,
  type FilterKind,
} from "@/lib/seo/categories";

// Revalidate this page every hour (3600 seconds)
export const revalidate = 3600;

// Generate static params for all language + filter combinations
export async function generateStaticParams() {
  const filters = [...DIFFICULTY_LEVELS, ...QUESTION_TYPES];
  return LANGUAGE_CATEGORIES.flatMap((item) =>
    filters.map((filter) => ({ category: item.slug, filter }))
  );
}

// Generate dynamic metadata for SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; filter: string }>;
}): Promise<Metadata> {
  const p = await params;
  const { category, filter, filterType } = resolveLanguageFilter(p.category, p.filter);

  // Same cached read as the page body, so the count is the rendered list length.
  const [questions, previews] = await Promise.all([
    getFilterPageQuestions(category.dbCategory, filter, filterType),
    getCachedGuestQuickAnswerPreviews("interview", category.dbCategory),
  ]);

  return generateInterviewMetadata({
    category,
    level: filterType === "level" ? filter : undefined,
    type: filterType === "type" ? filter : undefined,
    questionCount: questions.length,
    isLanguage: true,
    // Metadata is identical for every visitor, so describe what guests get.
    quickAnswerPreviewCount: countPreviewsOnPage(questions, previews),
  });
}

// Unknown category/filter -> 404; non-canonical casing/spacing -> 308.
function resolveLanguageFilter(categoryParam: string, filterParam: string) {
  const r = resolveFilterPageOrNotFound("language", categoryParam, filterParam);
  return { category: r.category, filter: r.filter, filterType: r.filterKind };
}

function countPreviewsOnPage(questions: ReadonlyArray<{ _id?: unknown }>, previews: ReadonlyMap<string, string>) {
  return questions.filter((q) => q._id != null && previews.has(String(q._id))).length;
}

// One definition of the query for metadata and page, so React cache() dedupes it.
function getFilterPageQuestions(dbCategory: string, filter: string, filterType: FilterKind) {
  return getQuestionsByFilters({
    category: dbCategory,
    level: filterType === "level" ? filter : undefined,
    type: filterType === "type" ? filter : undefined,
    model: "interview",
    // Easy first on type pages; on level pages this is most-liked first, as before.
    sortBy: "beginnerFirst",
  });
}

const LanguageFilterPage = async ({
  params,
}: {
  params: Promise<{ category: string; filter: string }>;
}) => {
  const p = await params;
  // Resolved before auth(): /node.js-style paths skip the Clerk middleware.
  const { category: categoryInfo, filter, filterType } = resolveLanguageFilter(p.category, p.filter);
  const { userId } = await auth();
  const category = categoryInfo.slug;

  // Fetch filtered questions and user favorites
  const [questions, publicIds, previews, userFavorites] = await Promise.all([
    getFilterPageQuestions(categoryInfo.dbCategory, filter, filterType),
    // The category-wide guest set (same as the main category page): this
    // filtered page shows only the public questions it contains and never
    // unlocks a new set of its own.
    getCachedGuestPublicQuestionIds("interview", categoryInfo.dbCategory),
    // Quick-answer pilot previews: one canonical set per category (never per filter).
    getCachedGuestQuickAnswerPreviews("interview", categoryInfo.dbCategory),
    userId ? getCachedUserFavorites(userId) : Promise.resolve([]),
  ]);

  const questionCount = questions.length;
  const previewCount = countPreviewsOnPage(questions, previews);
  // Guest grouped layout (all level pages): presentation only, decided from sign-in
  // state and route. The list below is redacted identically either way.
  const groupedGuestLayout =
    !userId && isGuestGroupedLayoutEnabled({ model: "interview", categorySlug: category, filter });

  // Structured data: only category-public (fully free) answers displayed on
  // this page. Quick-answer previews are deliberately left out of FAQ markup
  // in the pilot (see docs/SEO_PHASE2A_HYBRID_PREVIEW_REPORT.md).
  const faqSchema = generateFAQSchema(getPublicQuestions(questions, publicIds));
  const breadcrumbItems = getBreadcrumbItems({
    category: categoryInfo,
    level: filterType === "level" ? filter : undefined,
    type: filterType === "type" ? filter : undefined,
    isLanguage: true,
  });
  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems);

  const capitalizedCategory = categoryInfo.name;
  const capitalizedFilter = capitalize(filter);

  const pageTitle =
    filterType === "level"
      ? `${capitalizedFilter} ${capitalizedCategory} Interview Questions`
      : `${capitalizedFilter} ${capitalizedCategory} Interview Questions`;

  const pageDescription =
    filterType === "level"
      ? `Master your ${capitalizedCategory} interview with our collection of ${questionCount}+ ${filter} difficulty interview questions and detailed answers. Whether you're just starting with ${capitalizedCategory} or looking to solidify your fundamentals, these ${filter}-level questions cover essential concepts with expert explanations and practical code examples.`
      : `Prepare for your ${capitalizedCategory} interview with ${questionCount}+ ${filter} interview questions. Practice ${filter} questions commonly asked at top tech companies and improve your ${capitalizedCategory} interview skills.`;

  return (
    <>
      {/* JSON-LD Structured Data */}
      {faqSchema.mainEntity.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={generateJSONLD(faqSchema)}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={generateJSONLD(breadcrumbSchema)}
      />

      <div className="bg-gray-50 dark:bg-inherit">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
          {/* Breadcrumb Navigation */}
          <nav className="mb-6 text-sm">
            <ol className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
              <li>
                <Link href="/" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/interview" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Interview
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/interview/language-specific" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Language-Specific
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href={`/interview/language-specific/${category}`} className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  {capitalizedCategory}
                </Link>
              </li>
              <li>/</li>
              <li className="font-medium text-gray-900 dark:text-white">{capitalizedFilter}</li>
            </ol>
          </nav>

          {/* Back Button */}
          <div className="mb-6">
            <Button asChild className="inline-block px-4 py-2 rounded">
              <Link href={`/interview/language-specific/${category}`}>
                ← Back to All {capitalizedCategory} Questions
              </Link>
            </Button>
          </div>

          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {pageTitle}
            </h1>

            {/* SEO Introduction */}
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {pageDescription}
              </p>
            </div>

            {/* Question Stats */}
            <div className="mt-6 flex items-center gap-6 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-indigo-600 dark:text-indigo-400">{questionCount}</span>
                <span>Questions</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 font-medium capitalize">
                  {filter}
                </span>
              </div>
            </div>

            {!userId && previewCount > 0 && (
              <p className="mt-4 text-sm text-muted-foreground">
                {previewCount} quick interview {previewCount === 1 ? "answer is" : "answers are"} free to read
                below. Full explanations, code examples, common mistakes, and follow-up questions are available
                with a free account.
              </p>
            )}
          </div>

          {/* Question List */}
          <InterviewList
            InterviewData={redactQuestionsForViewer(questions, Boolean(userId), publicIds, previews)}
            category={category}
            userFavorites={userFavorites}
            guestInitialVisibleCount={getGuestInitialVisibleCount(questions, previews)}
            guestLayout={groupedGuestLayout ? "grouped" : "default"}
            guestTopicLabel={`${capitalizedCategory} ${capitalizedFilter}`}
          />

          {/* SEO Content: Why These Questions Matter */}
          {questionCount > 0 && (
            <div className="mt-16 bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Why Practice {capitalizedFilter} {capitalizedCategory} Questions?
              </h2>
              <div className="prose dark:prose-invert max-w-none">
                <p className="text-gray-700 dark:text-gray-300">
                  {filterType === "level"
                    ? `${capitalizedFilter} ${capitalizedCategory} interview questions form the foundation of technical interviews at companies of all sizes. By mastering these questions, you'll build confidence and demonstrate solid understanding of ${capitalizedCategory} fundamentals. Our curated collection includes real questions asked at top tech companies.`
                    : `${capitalizedFilter} interview questions are essential for ${capitalizedCategory} positions. These questions help interviewers assess your problem-solving approach, communication skills, and cultural fit. Practice these to confidently articulate your experience and thought process during interviews.`}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default LanguageFilterPage;
