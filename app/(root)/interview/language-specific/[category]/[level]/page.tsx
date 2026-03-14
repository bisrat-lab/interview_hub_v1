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

// Generate static params for all language + level combinations
export async function generateStaticParams() {
  const levels = ["easy", "medium", "hard"];

  const params: Array<{ category: string; level: string }> = [];

  tech.forEach((item) => {
    levels.forEach((level) => {
      params.push({
        category: item.category.toLowerCase(),
        level: level,
      });
    });
  });

  return params;
}

// Generate dynamic metadata for SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; level: string }>;
}): Promise<Metadata> {
  const { category, level } = await params;

  const questionCount = await getQuestionCount({
    category,
    level,
    model: "interview",
  });

  return generateInterviewMetadata({
    category,
    level,
    questionCount,
    isLanguage: true,
  });
}

const LanguageLevelPage = async ({
  params,
}: {
  params: Promise<{ category: string; level: string }>;
}) => {
  const { userId } = await auth();
  const { category, level } = await params;

  // Fetch filtered questions and user favorites
  const [questions, userFavorites] = await Promise.all([
    getQuestionsByFilters({
      category,
      level,
      model: "interview",
      sortBy: "likes",
    }),
    userId ? getCachedUserFavorites(userId) : Promise.resolve([]),
  ]);

  const questionCount = questions.length;

  // Generate structured data
  const faqSchema = generateFAQSchema(questions);
  const breadcrumbItems = getBreadcrumbItems({
    category,
    level,
    isLanguage: true,
  });
  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems);

  const capitalizedCategory = category.charAt(0).toUpperCase() + category.slice(1);
  const capitalizedLevel = level.charAt(0).toUpperCase() + level.slice(1);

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
              <li className="font-medium text-gray-900 dark:text-white">{capitalizedLevel}</li>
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
              {capitalizedLevel} {capitalizedCategory} Interview Questions
            </h1>

            {/* SEO Introduction */}
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Master your {capitalizedCategory} interview with our collection of {questionCount}+ {level} difficulty
                interview questions and detailed answers. Whether you're just starting with {capitalizedCategory} or
                looking to solidify your fundamentals, these {level}-level questions cover essential concepts with
                expert explanations and practical code examples.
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
                  {level}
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
                Why Practice {capitalizedLevel} {capitalizedCategory} Questions?
              </h2>
              <div className="prose dark:prose-invert max-w-none">
                <p className="text-gray-700 dark:text-gray-300">
                  {capitalizedLevel} {capitalizedCategory} interview questions form the foundation of technical interviews
                  at companies of all sizes. By mastering these questions, you'll build confidence and demonstrate
                  solid understanding of {capitalizedCategory} fundamentals. Our curated collection includes real
                  questions asked at top tech companies.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default LanguageLevelPage;
