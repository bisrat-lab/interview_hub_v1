import React, { Suspense } from "react";
import { redactQuestionsForViewer } from "@/lib/interview/redaction";
import { auth } from "@clerk/nextjs/server";
import RoleInterviewList from "@/components/RoleInterviewList";
import { Metadata } from "next";
import SkeletonCard from "@/components/SkeletonCard";
import {
  getCachedGuestPublicQuestionIds,
  getCachedProfessionQuestionsByCategory,
  getCachedUserFavorites,
} from "@/lib/data/cachedFetchers";
import {
  PROFESSION_CATEGORIES,
  resolveCategoryOrNotFound,
  type InterviewCategory,
} from "@/lib/seo/categories";
import { generateCategoryHubMetadata } from "@/lib/seo/metadata-generator";
import { getBreadcrumbItems } from "@/lib/seo/internal-links";
import RolePageHeader, { buildRoleQuickLinks } from "../_components/RolePageHeader";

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
  // Same cached read as the page body (string cache key), so the count is the
  // length of the list actually rendered and costs no extra query.
  const questions = await getCachedProfessionQuestionsByCategory(category.dbCategory);
  return generateCategoryHubMetadata({ category, isLanguage: false, questionCount: questions.length });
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
    <div className="min-h-screen bg-background">
      <div className="container max-w-5xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-10">
        <RolePageHeader
          breadcrumbs={getBreadcrumbItems({ category, isLanguage: false })}
          eyebrow="Role-based interview prep"
          title={`${category.name} Interview Questions`}
          description={`Practice the questions ${category.name} interviews actually cover, from junior fundamentals to senior-level scenarios. Search the list, or narrow it by seniority and question type.`}
          quickLinks={buildRoleQuickLinks(category.slug)}
        />
        <Suspense
          fallback={
            <div className="space-y-4" aria-busy="true" aria-label="Loading questions">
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
  // Cached fetchers: the question list is shared with generateMetadata.
  const [filteredQuestions, publicIds, userFavorites] = await Promise.all([
    getCachedProfessionQuestionsByCategory(category.dbCategory),
    // The category-wide guest set, shared with the filter pages.
    getCachedGuestPublicQuestionIds("profession", category.dbCategory),
    userId ? getCachedUserFavorites(userId) : Promise.resolve([]),
  ]);

  return (
    <RoleInterviewList
      InterviewData={redactQuestionsForViewer(filteredQuestions, Boolean(userId), publicIds)}
      category={category.slug}
      userFavorites={userFavorites}
    />
  );
};

export default InterviewByRolePage;
