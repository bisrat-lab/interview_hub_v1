import React from "react";
import Link from "next/link";
import InterviewList from "@/components/InterviewList";
import { Button } from "@/components/ui/button";
import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { getCachedUserFavorites } from "@/lib/data/cachedFetchers";
import { getQuestionsByFilters, getQuestionCount } from "@/lib/data/seo-fetchers";
import { tech } from "@/constants";
import { generateInterviewMetadata } from "@/lib/seo/metadata-generator";
import { generateFAQSchema, generateBreadcrumbSchema, generateJSONLD } from "@/lib/seo/structured-data";
import { getBreadcrumbItems } from "@/lib/seo/internal-links";

// Revalidate this page every hour (3600 seconds)
export const revalidate = 3600;

// Define valid filters
const DIFFICULTY_LEVELS = ["easy", "medium", "hard"];
const QUESTION_TYPES = ["technical", "behavioral"];

// Helper function to determine filter type
function getFilterType(filter: string): "level" | "type" | null {
  if (DIFFICULTY_LEVELS.includes(filter.toLowerCase())) {
    return "level";
  }
  if (QUESTION_TYPES.includes(filter.toLowerCase())) {
    return "type";
  }
  return null;
}

// Generate static params for all language + filter combinations
export async function generateStaticParams() {
  const filters = [...DIFFICULTY_LEVELS, ...QUESTION_TYPES];
  const params: Array<{ category: string; filter: string }> = [];

  tech.forEach((item) => {
    filters.forEach((filter) => {
      params.push({
        category: item.category.toLowerCase(),
        filter: filter,
      });
    });
  });

  return params;
}

// Generate dynamic metadata for SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; filter: string }>;
}): Promise<Metadata> {
  const { category, filter } = await params;
  const filterType = getFilterType(filter);

  if (!filterType) {
    return {
      title: "Not Found",
      robots: "noindex, nofollow",
    };
  }

  const queryParams =
    filterType === "level"
      ? { category, level: filter, model: "interview" as const }
      : { category, type: filter, model: "interview" as const };

  const questionCount = await getQuestionCount(queryParams);

  return generateInterviewMetadata({
    category,
    level: filterType === "level" ? filter : undefined,
    type: filterType === "type" ? filter : undefined,
    questionCount,
    isLanguage: true,
  });
}

const LanguageFilterPage = async ({
  params,
}: {
  params: Promise<{ category: string; filter: string }>;
}) => {
  const { userId } = await auth();
  const { category, filter } = await params;

  const filterType = getFilterType(filter);

  // If invalid filter, show 404
  if (!filterType) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          The page you're looking for doesn't exist.
        </p>
        <Button asChild>
          <Link href="/interview">Back to Interview Hub</Link>
        </Button>
      </div>
    );
  }

  // Build query parameters based on filter type
  const queryParams =
    filterType === "level"
      ? { category, level: filter, model: "interview" as const, sortBy: "likes" as const }
      : { category, type: filter, model: "interview" as const, sortBy: "likes" as const };

  // Fetch filtered questions and user favorites
  const [questions, userFavorites] = await Promise.all([
    getQuestionsByFilters(queryParams),
    userId ? getCachedUserFavorites(userId) : Promise.resolve([]),
  ]);

  const questionCount = questions.length;

  // Generate structured data
  const faqSchema = generateFAQSchema(questions);
  const breadcrumbItems = getBreadcrumbItems({
    category,
    level: filterType === "level" ? filter : undefined,
    type: filterType === "type" ? filter : undefined,
    isLanguage: true,
  });
  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems);

  const capitalizedCategory = category.charAt(0).toUpperCase() + category.slice(1);
  const capitalizedFilter = filter.charAt(0).toUpperCase() + filter.slice(1);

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={generateJSONLD(faqSchema)}
      />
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
          </div>

          {/* Question List */}
          <InterviewList
            InterviewData={questions}
            category={category}
            userFavorites={userFavorites}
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
