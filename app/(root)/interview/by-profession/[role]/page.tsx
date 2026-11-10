import React, { Suspense } from "react";
import { redactQuestionsForViewer } from "@/lib/interview/redaction";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { auth } from "@clerk/nextjs/server";
import RoleInterviewList from "@/components/RoleInterviewList";
import { Metadata } from "next";
import SkeletonCard from "@/components/SkeletonCard";
import {
  getCachedProfessionQuestionsByCategory,
  getCachedUserFavorites,
} from "@/lib/data/cachedFetchers";
import { getQuestionCount } from "@/lib/data/seo-fetchers";
import {
  PROFESSION_CATEGORIES,
  resolveCategoryOrNotFound,
  type InterviewCategory,
} from "@/lib/seo/categories";
import { generateCategoryHubMetadata } from "@/lib/seo/metadata-generator";

// Revalidate this page every hour (3600 seconds)
export const revalidate = 3600;

// Generate static params for all profession categories at build time
export async function generateStaticParams() {
  return PROFESSION_CATEGORIES.map((item) => ({ role: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ role: string }>;
}): Promise<Metadata> {
  const category = resolveCategoryOrNotFound("profession", (await params).role);
  const questionCount = await getQuestionCount({
    category: category.dbCategory,
    model: "profession",
  });
  return generateCategoryHubMetadata({ category, isLanguage: false, questionCount });
}

const InterviewByRolePage = async ({
  params,
}: {
  params: Promise<{ role: string }>;
}) => {
  // Unknown slug -> 404; case/space variant -> 308 to the canonical slug.
  // Resolved before auth(): /x.js-style paths skip the Clerk middleware.
  const category = resolveCategoryOrNotFound("profession", (await params).role);
  const { userId } = await auth();

  return (
    <div className=" bg-gray-50 dark:bg-inherit">
      <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 ">
        {/* Back Button */}
        <div className="mb-6 ">
          <Button asChild className="inline-block px-4 py-2  rounded">
            <Link href="/interview/by-profession">Back to Categories </Link>
          </Button>
        </div>

        <h1 className="text-3xl font-bold text-center mb-8">
          {category.name} Interview Questions
        </h1>
        <Suspense
          fallback={
            <div className="space-y-6">
              {[...Array(5)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          }
        >
          <InterviewContent userId={userId} category={category} />
        </Suspense>
      </div>
    </div>
  );
};

const InterviewContent = async ({
  userId,
  category,
}: {
  userId: string | null;
  category: InterviewCategory;
}) => {
  // Use cached fetchers - React cache() will deduplicate these calls
  const filteredQuestions = await getCachedProfessionQuestionsByCategory(category.dbCategory);
  const userFavorites = userId ? await getCachedUserFavorites(userId) : [];

  return (
    <RoleInterviewList
      InterviewData={redactQuestionsForViewer(filteredQuestions, Boolean(userId))}
      category={category.slug}
      userFavorites={userFavorites}
    />
  );
};

export default InterviewByRolePage;
