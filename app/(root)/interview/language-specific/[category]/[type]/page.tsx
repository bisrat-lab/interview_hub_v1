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

// Generate static params for all language + type combinations
export async function generateStaticParams() {
  const types = ["technical", "behavioral"];

  const params: Array<{ category: string; type: string }> = [];

  tech.forEach((item) => {
    types.forEach((type) => {
      params.push({
        category: item.category.toLowerCase(),
        type: type,
      });
    });
  });

  return params;
}

// Generate dynamic metadata for SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; type: string }>;
}): Promise<Metadata> {
  const { category, type } = await params;

  const questionCount = await getQuestionCount({
    category,
    type,
    model: "interview",
  });

  return generateInterviewMetadata({
    category,
    type,
    questionCount,
    isLanguage: true,
  });
}

const LanguageTypePage = async ({
  params,
}: {
  params: Promise<{ category: string; type: string }>;
}) => {
  const { userId } = await auth();
  const { category, type } = await params;

  // Fetch filtered questions and user favorites
  const [questions, userFavorites] = await Promise.all([
    getQuestionsByFilters({
      category,
      type,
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
    type,
    isLanguage: true,
  });
  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems);

  const capitalizedCategory = category.charAt(0).toUpperCase() + category.slice(1);
  const capitalizedType = type.charAt(0).toUpperCase() + type.slice(1);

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
              <li className="font-medium text-gray-900 dark:text-white">{capitalizedType}</li>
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
              {capitalizedType} {capitalizedCategory} Interview Questions
            </h1>

            {/* SEO Introduction */}
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {type === "technical" ? (
                  <>
                    Master {capitalizedCategory} {type} interview questions with our collection of {questionCount}+
                    coding and problem-solving challenges. These questions focus on practical {capitalizedCategory}
                    skills, algorithms, data structures, and real-world application development scenarios.
                  </>
                ) : (
                  <>
                    Prepare for {capitalizedCategory} {type} interview questions with {questionCount}+ situational
                    and experience-based questions. Learn how to articulate your {capitalizedCategory} experience,
                    discuss past projects, and demonstrate soft skills that complement your technical abilities.
                  </>
                )}
              </p>
            </div>

            {/* Question Stats */}
            <div className="mt-6 flex items-center gap-6 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-indigo-600 dark:text-indigo-400">{questionCount}</span>
                <span>Questions</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 font-medium capitalize">
                  {type}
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

          {/* SEO Content: Type-Specific Guidance */}
          {questionCount > 0 && (
            <div className="mt-16 bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                {capitalizedType} Interview Success Tips
              </h2>
              <div className="prose dark:prose-invert max-w-none">
                {type === "technical" ? (
                  <div className="space-y-4">
                    <p className="text-gray-700 dark:text-gray-300">
                      Technical {capitalizedCategory} questions test your coding ability, problem-solving skills,
                      and understanding of computer science fundamentals. Practice these strategies:
                    </p>
                    <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2">
                      <li>Think out loud - explain your thought process as you solve problems</li>
                      <li>Start with a brute force solution, then optimize</li>
                      <li>Ask clarifying questions about requirements and edge cases</li>
                      <li>Write clean, readable code with proper variable names</li>
                      <li>Test your solution with example inputs before submitting</li>
                    </ul>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-gray-700 dark:text-gray-300">
                      Behavioral questions assess your communication skills, teamwork ability, and how you handle
                      challenges. Use the STAR method (Situation, Task, Action, Result):
                    </p>
                    <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2">
                      <li>Prepare specific examples from your {capitalizedCategory} experience</li>
                      <li>Be honest about challenges and what you learned</li>
                      <li>Focus on your individual contributions to team projects</li>
                      <li>Highlight growth, learning, and problem-solving abilities</li>
                      <li>Connect your experiences to the role you're interviewing for</li>
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default LanguageTypePage;
