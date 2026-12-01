import React from "react";
import Link from "next/link";
import InterviewList from "@/components/InterviewList";
import { Button } from "@/components/ui/button";
import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { redactQuestionsForViewer } from "@/lib/interview/redaction";
import {
  getCachedGuestPublicQuestionIds,
  getCachedInterviewQuestionsByCategory,
  getCachedUserFavorites,
} from "@/lib/data/cachedFetchers";
import { LANGUAGE_CATEGORIES, resolveCategoryOrNotFound } from "@/lib/seo/categories";
import { generateCategoryHubMetadata } from "@/lib/seo/metadata-generator";

// Revalidate this page every hour (3600 seconds)
export const revalidate = 3600;

// Generate static params for all language categories at build time
export async function generateStaticParams() {
  return LANGUAGE_CATEGORIES.map((item) => ({ category: item.slug }));
}

// Generate dynamic metadata for SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const category = resolveCategoryOrNotFound("language", (await params).category);
  // Same cached read as the page body (string cache key), so the count is the
  // length of the list actually rendered and costs no extra query.
  const questions = await getCachedInterviewQuestionsByCategory(category.dbCategory);
  return generateCategoryHubMetadata({ category, isLanguage: true, questionCount: questions.length });
}

const InterviewCategoryPage = async ({
  params,
}: {
  params: Promise<{ category: string }>;
}) => {
  // Unknown slug -> 404; case/space/alias variant -> 308 to the canonical slug.
  // Resolved before auth(): /node.js-style paths skip the Clerk middleware.
  const category = resolveCategoryOrNotFound("language", (await params).category);
  const { userId } = await auth();

  // Cached fetchers: the question list is shared with generateMetadata.
  const [filteredQuestions, publicIds, userFavorites] = await Promise.all([
    getCachedInterviewQuestionsByCategory(category.dbCategory),
    // The category-wide guest set, shared with the filter pages.
    getCachedGuestPublicQuestionIds("interview", category.dbCategory),
    userId ? getCachedUserFavorites(userId) : Promise.resolve([]),
  ]);

  return (
    <div className=" bg-gray-50 dark:bg-inherit">


    <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <div className="mb-6">
        <Button asChild className="inline-block px-4 py-2  rounded">
          <Link href="/interview/language-specific">Back to Categories </Link>
        </Button>
      </div>

      <h1 className="text-3xl font-bold text-center mb-8">
        {category.name} Interview Questions
      </h1>

      <InterviewList
        InterviewData={redactQuestionsForViewer(filteredQuestions, Boolean(userId), publicIds)}
        category={category.slug}
        userFavorites={userFavorites}
      />
    </div>
    </div>
  );
};

export default InterviewCategoryPage;
