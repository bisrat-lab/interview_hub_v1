import React from "react";
import Link from "next/link";
import RoleInterviewList from "@/components/RoleInterviewList";
import { Button } from "@/components/ui/button";
import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { getCachedUserFavorites } from "@/lib/data/cachedFetchers";
import { getQuestionsByFilters, getQuestionCount } from "@/lib/data/seo-fetchers";
import { professions } from "@/constants";
import { generateInterviewMetadata } from "@/lib/seo/metadata-generator";
import { generateFAQSchema, generateBreadcrumbSchema, generateJSONLD } from "@/lib/seo/structured-data";
import { getBreadcrumbItems } from "@/lib/seo/internal-links";

// Revalidate this page every hour (3600 seconds)
export const revalidate = 3600;

// Define valid filters
const EXPERIENCE_LEVELS = ["junior", "mid", "senior"];
const QUESTION_TYPES = ["technical", "behavioral"];

// Helper function to determine filter type
function getFilterType(filter: string): "level" | "type" | null {
  if (EXPERIENCE_LEVELS.includes(filter.toLowerCase())) {
    return "level";
  }
  if (QUESTION_TYPES.includes(filter.toLowerCase())) {
    return "type";
  }
  return null;
}

// Generate static params for all profession + filter combinations
export async function generateStaticParams() {
  const filters = [...EXPERIENCE_LEVELS, ...QUESTION_TYPES];
  const params: Array<{ role: string; filter: string }> = [];

  professions.forEach((item) => {
    filters.forEach((filter) => {
      params.push({
        role: item.category.toLowerCase(),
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
  params: Promise<{ role: string; filter: string }>;
}): Promise<Metadata> {
  const { role, filter } = await params;
  const filterType = getFilterType(filter);

  if (!filterType) {
    return {
      title: "Not Found",
      robots: "noindex, nofollow",
    };
  }

  const queryParams =
    filterType === "level"
      ? { category: role, level: filter, model: "profession" as const }
      : { category: role, type: filter, model: "profession" as const };

  const questionCount = await getQuestionCount(queryParams);

  return generateInterviewMetadata({
    category: role,
    level: filterType === "level" ? filter : undefined,
    type: filterType === "type" ? filter : undefined,
    questionCount,
    isLanguage: false,
  });
}

const ProfessionFilterPage = async ({
  params,
}: {
  params: Promise<{ role: string; filter: string }>;
}) => {
  const { userId } = await auth();
  const { role, filter } = await params;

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
      ? { category: role, level: filter, model: "profession" as const, sortBy: "likes" as const }
      : { category: role, type: filter, model: "profession" as const, sortBy: "likes" as const };

  // Fetch filtered questions and user favorites
  const [questions, userFavorites] = await Promise.all([
    getQuestionsByFilters(queryParams),
    userId ? getCachedUserFavorites(userId) : Promise.resolve([]),
  ]);

  const questionCount = questions.length;

  // Generate structured data
  const faqSchema = generateFAQSchema(questions);
  const breadcrumbItems = getBreadcrumbItems({
    category: role,
    level: filterType === "level" ? filter : undefined,
    type: filterType === "type" ? filter : undefined,
    isLanguage: false,
  });
  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems);

  const capitalizedRole = role.charAt(0).toUpperCase() + role.slice(1);
  const capitalizedFilter = filter.charAt(0).toUpperCase() + filter.slice(1);

  const levelLabel =
    filter === "junior"
      ? "Junior"
      : filter === "mid"
      ? "Mid-Level"
      : filter === "senior"
      ? "Senior"
      : capitalizedFilter;

  const pageTitle =
    filterType === "level"
      ? `${levelLabel} ${capitalizedRole} Developer Interview Questions`
      : `${capitalizedFilter} ${capitalizedRole} Interview Questions`;

  const pageDescription =
    filterType === "level"
      ? `Ace your ${levelLabel.toLowerCase()} ${capitalizedRole} developer interview with ${questionCount}+ carefully curated interview questions. From fundamental concepts to advanced topics, our question bank helps you prepare for ${filter}-level positions at top tech companies.`
      : `Prepare for your ${capitalizedRole} interview with ${questionCount}+ ${filter} interview questions. Practice ${filter} questions commonly asked at leading companies and improve your ${capitalizedRole} interview performance.`;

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
                <Link href="/interview/by-profession" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  By Profession
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href={`/interview/by-profession/${role}`} className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  {capitalizedRole}
                </Link>
              </li>
              <li>/</li>
              <li className="font-medium text-gray-900 dark:text-white">{levelLabel}</li>
            </ol>
          </nav>

          {/* Back Button */}
          <div className="mb-6">
            <Button asChild className="inline-block px-4 py-2 rounded">
              <Link href={`/interview/by-profession/${role}`}>
                ← Back to All {capitalizedRole} Questions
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
                <span className="px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 font-medium">
                  {levelLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Question List */}
          <RoleInterviewList
            InterviewData={questions}
            category={role}
            userFavorites={userFavorites}
          />

          {/* SEO Content: Why These Questions Matter */}
          {questionCount > 0 && (
            <div className="mt-16 bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Why Practice {filterType === "level" ? levelLabel : capitalizedFilter} {capitalizedRole} Questions?
              </h2>
              <div className="prose dark:prose-invert max-w-none">
                <p className="text-gray-700 dark:text-gray-300">
                  {filterType === "level"
                    ? `${levelLabel} ${capitalizedRole} interview questions are tailored for developers at the ${filter} experience level. These questions reflect the expectations and technical depth appropriate for ${filter}-level positions. By practicing these questions, you'll be well-prepared for interviews at companies hiring for ${filter} ${capitalizedRole} roles.`
                    : `${capitalizedFilter} interview questions are crucial for ${capitalizedRole} positions. These questions help interviewers evaluate your problem-solving skills, communication abilities, and team dynamics. Mastering these will help you stand out in competitive ${capitalizedRole} interviews.`}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ProfessionFilterPage;
