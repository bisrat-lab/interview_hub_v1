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

// Generate static params for all profession + level combinations
export async function generateStaticParams() {
  const levels = ["junior", "mid", "senior"];

  const params: Array<{ role: string; level: string }> = [];

  professions.forEach((item) => {
    levels.forEach((level) => {
      params.push({
        role: item.category,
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
  params: Promise<{ role: string; level: string }>;
}): Promise<Metadata> {
  const { role, level } = await params;

  const questionCount = await getQuestionCount({
    category: role,
    level,
    model: "profession",
  });

  return generateInterviewMetadata({
    category: role,
    level,
    questionCount,
    isLanguage: false,
  });
}

const ProfessionLevelPage = async ({
  params,
}: {
  params: Promise<{ role: string; level: string }>;
}) => {
  const { userId } = await auth();
  const { role, level } = await params;

  // Fetch filtered questions and user favorites
  const [questions, userFavorites] = await Promise.all([
    getQuestionsByFilters({
      category: role,
      level,
      model: "profession",
      sortBy: "likes",
    }),
    userId ? getCachedUserFavorites(userId) : Promise.resolve([]),
  ]);

  const questionCount = questions.length;

  // Generate structured data
  const faqSchema = generateFAQSchema(questions);
  const breadcrumbItems = getBreadcrumbItems({
    category: role,
    level,
    isLanguage: false,
  });
  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems);

  const capitalizedRole = role.charAt(0).toUpperCase() + role.slice(1);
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
                <Link href="/interview/by-profession" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  By Profession
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href={`/interview/by-profession/${role}`} className="hover:text-indigo-600 dark:hover:text-indigo-400 capitalize">
                  {capitalizedRole}
                </Link>
              </li>
              <li>/</li>
              <li className="font-medium text-gray-900 dark:text-white capitalize">{capitalizedLevel}</li>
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
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 capitalize">
              {capitalizedLevel} {capitalizedRole} Developer Interview Questions
            </h1>

            {/* SEO Introduction */}
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Excel in your {capitalizedLevel}-level {capitalizedRole} developer interview with {questionCount}+
                carefully curated interview questions. Perfect for developers at the {level} experience level,
                these questions cover essential skills, best practices, and real-world scenarios you'll encounter
                in {capitalizedRole} roles at top tech companies.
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
          <RoleInterviewList
            InterviewData={questions}
            category={role}
            userFavorites={userFavorites}
          />

          {/* SEO Content: Career Insights */}
          {questionCount > 0 && (
            <div className="mt-16 bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 capitalize">
                {capitalizedLevel} {capitalizedRole} Career Path
              </h2>
              <div className="prose dark:prose-invert max-w-none">
                <p className="text-gray-700 dark:text-gray-300">
                  As a {level}-level {capitalizedRole} developer, you're expected to demonstrate proficiency in core
                  technologies and problem-solving abilities. These interview questions are designed to help you
                  showcase your skills and prepare for technical discussions with hiring managers and senior engineers.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ProfessionLevelPage;
