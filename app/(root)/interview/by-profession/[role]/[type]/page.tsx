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

// Generate static params for all profession + type combinations
export async function generateStaticParams() {
  const types = ["technical", "behavioral"];

  const params: Array<{ role: string; type: string }> = [];

  professions.forEach((item) => {
    types.forEach((type) => {
      params.push({
        role: item.category,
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
  params: Promise<{ role: string; type: string }>;
}): Promise<Metadata> {
  const { role, type } = await params;

  const questionCount = await getQuestionCount({
    category: role,
    type,
    model: "profession",
  });

  return generateInterviewMetadata({
    category: role,
    type,
    questionCount,
    isLanguage: false,
  });
}

const ProfessionTypePage = async ({
  params,
}: {
  params: Promise<{ role: string; type: string }>;
}) => {
  const { userId } = await auth();
  const { role, type } = await params;

  // Fetch filtered questions and user favorites
  const [questions, userFavorites] = await Promise.all([
    getQuestionsByFilters({
      category: role,
      type,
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
    type,
    isLanguage: false,
  });
  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems);

  const capitalizedRole = role.charAt(0).toUpperCase() + role.slice(1);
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
              <li className="font-medium text-gray-900 dark:text-white capitalize">{capitalizedType}</li>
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
              {capitalizedType} {capitalizedRole} Developer Interview Questions
            </h1>

            {/* SEO Introduction */}
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {type === "technical" ? (
                  <>
                    Excel in {capitalizedRole} {type} interviews with {questionCount}+ comprehensive coding questions,
                    system design scenarios, and problem-solving challenges. These questions cover the core technical
                    skills required for {capitalizedRole} developer positions at leading tech companies.
                  </>
                ) : (
                  <>
                    Master {capitalizedRole} {type} interview questions with {questionCount}+ carefully crafted questions
                    focusing on teamwork, communication, project management, and situational scenarios specific to
                    {capitalizedRole} developer roles.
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
          <RoleInterviewList
            InterviewData={questions}
            category={role}
            userFavorites={userFavorites}
          />

          {/* SEO Content: Role-Specific Guidance */}
          {questionCount > 0 && (
            <div className="mt-16 bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 capitalize">
                {capitalizedRole} {capitalizedType} Interview Preparation
              </h2>
              <div className="prose dark:prose-invert max-w-none">
                {type === "technical" ? (
                  <div className="space-y-4">
                    <p className="text-gray-700 dark:text-gray-300">
                      {capitalizedRole} technical interviews assess your ability to design, build, and optimize
                      software solutions. Prepare with these strategies:
                    </p>
                    <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2">
                      <li>Review core technologies and frameworks used in {capitalizedRole} development</li>
                      <li>Practice system design and architecture questions</li>
                      <li>Understand scalability, performance, and security considerations</li>
                      <li>Be ready to discuss trade-offs and design decisions</li>
                      <li>Prepare code samples from your past {capitalizedRole} projects</li>
                    </ul>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-gray-700 dark:text-gray-300">
                      {capitalizedRole} behavioral questions help interviewers understand your work style,
                      collaboration skills, and cultural fit. Key preparation areas:
                    </p>
                    <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2">
                      <li>Prepare examples of successful {capitalizedRole} projects and challenges overcome</li>
                      <li>Discuss how you collaborate with cross-functional teams</li>
                      <li>Share examples of mentoring, leadership, or initiative</li>
                      <li>Be ready to discuss failures and lessons learned</li>
                      <li>Demonstrate alignment with company values and role requirements</li>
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

export default ProfessionTypePage;
