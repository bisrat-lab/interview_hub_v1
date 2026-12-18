import React from "react";
import RoleInterviewList from "@/components/RoleInterviewList";
import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { getPublicQuestions, redactQuestionsForViewer } from "@/lib/interview/redaction";
import { getCachedGuestPublicQuestionIds, getCachedUserFavorites } from "@/lib/data/cachedFetchers";
import { isGuestGroupedLayoutEnabled } from "@/lib/access/guestQuestionLayout";
import { getQuestionsByFilters } from "@/lib/data/seo-fetchers";
import { generateInterviewMetadata } from "@/lib/seo/metadata-generator";
import { generateFAQSchema, generateBreadcrumbSchema, generateJSONLD } from "@/lib/seo/structured-data";
import { getBreadcrumbItems } from "@/lib/seo/internal-links";
import {
  EXPERIENCE_LEVELS,
  PROFESSION_CATEGORIES,
  QUESTION_TYPES,
  capitalize,
  filterLabel,
  resolveFilterPageOrNotFound,
  type FilterKind,
} from "@/lib/seo/categories";
import RolePageHeader, { buildRoleQuickLinks } from "../../_components/RolePageHeader";

// Revalidate this page every hour (3600 seconds)
export const revalidate = 3600;

// Generate static params for all profession + filter combinations
export async function generateStaticParams() {
  const filters = [...EXPERIENCE_LEVELS, ...QUESTION_TYPES];
  return PROFESSION_CATEGORIES.flatMap((item) =>
    filters.map((filter) => ({ role: item.slug, filter }))
  );
}

// Unknown role/filter -> 404; non-canonical casing/spacing -> 308.
function resolveProfessionFilter(roleParam: string, filterParam: string) {
  const r = resolveFilterPageOrNotFound("profession", roleParam, filterParam);
  return { category: r.category, filter: r.filter, filterType: r.filterKind };
}

// One definition of the query for metadata and page, so React cache() dedupes it.
function getFilterPageQuestions(dbCategory: string, filter: string, filterType: FilterKind) {
  return getQuestionsByFilters({
    category: dbCategory,
    level: filterType === "level" ? filter : undefined,
    type: filterType === "type" ? filter : undefined,
    model: "profession",
    // Junior first on type pages; on level pages this is most-liked first, as before.
    sortBy: "beginnerFirst",
  });
}

// Generate dynamic metadata for SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ role: string; filter: string }>;
}): Promise<Metadata> {
  const p = await params;
  const { category, filter, filterType } = resolveProfessionFilter(p.role, p.filter);

  // Same cached read as the page body, so the count is the rendered list length.
  const questionCount = (await getFilterPageQuestions(category.dbCategory, filter, filterType)).length;

  return generateInterviewMetadata({
    category,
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
  const p = await params;
  // Resolved before auth(): /x.js-style paths skip the Clerk middleware.
  const { category: categoryInfo, filter, filterType } = resolveProfessionFilter(p.role, p.filter);
  const { userId } = await auth();
  const role = categoryInfo.slug;

  // Fetch filtered questions and user favorites
  const [questions, publicIds, userFavorites] = await Promise.all([
    getFilterPageQuestions(categoryInfo.dbCategory, filter, filterType),
    // The category-wide guest set (same as the main category page): this
    // filtered page shows only the public questions it contains and never
    // unlocks a new set of its own.
    getCachedGuestPublicQuestionIds("profession", categoryInfo.dbCategory),
    userId ? getCachedUserFavorites(userId) : Promise.resolve([]),
  ]);

  const questionCount = questions.length;
  // Guest grouped layout on level pages: presentation only, decided from
  // sign-in state and route. The list below is redacted identically either way.
  const groupedGuestLayout =
    !userId && isGuestGroupedLayoutEnabled({ model: "profession", categorySlug: role, filter });

  // Structured data: only category-public answers displayed on this page.
  const faqSchema = generateFAQSchema(getPublicQuestions(questions, publicIds));
  const breadcrumbItems = getBreadcrumbItems({
    category: categoryInfo,
    level: filterType === "level" ? filter : undefined,
    type: filterType === "type" ? filter : undefined,
    isLanguage: false,
  });
  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems);

  // Display name is the role (e.g. "Frontend Developer"), so no extra "Developer".
  const capitalizedRole = categoryInfo.name;
  const capitalizedFilter = capitalize(filter);
  const levelLabel = filterLabel("profession", filter);

  const pageTitle =
    filterType === "level"
      ? `${levelLabel} ${capitalizedRole} Interview Questions`
      : `${capitalizedFilter} ${capitalizedRole} Interview Questions`;

  const pageDescription =
    filterType === "level"
      ? `Ace your ${levelLabel.toLowerCase()} ${capitalizedRole} interview with ${questionCount}+ carefully curated interview questions. From fundamental concepts to advanced topics, our question bank helps you prepare for ${filter}-level positions at top tech companies.`
      : `Prepare for your ${capitalizedRole} interview with ${questionCount}+ ${filter} interview questions. Practice ${filter} questions commonly asked at leading companies and improve your ${capitalizedRole} interview performance.`;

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

      <div className="min-h-screen bg-background">
        <div className="container max-w-5xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-10">
          <RolePageHeader
            breadcrumbs={breadcrumbItems}
            eyebrow="Role-based interview prep"
            title={pageTitle}
            description={pageDescription}
            questionCount={questionCount}
            quickLinks={buildRoleQuickLinks(role, filter)}
          />

          {/* Question List */}
          <RoleInterviewList
            InterviewData={redactQuestionsForViewer(questions, Boolean(userId), publicIds)}
            category={role}
            userFavorites={userFavorites}
            guestLayout={groupedGuestLayout ? "grouped" : "default"}
            guestTopicLabel={`${filterType === "level" ? levelLabel : capitalizedFilter} ${capitalizedRole}`}
          />

          {/* SEO Content: Why These Questions Matter */}
          {questionCount > 0 && (
            <section className="mt-12 rounded-2xl border border-border/70 bg-card p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground md:text-2xl">
                Why Practice {filterType === "level" ? levelLabel : capitalizedFilter} {capitalizedRole} Questions?
              </h2>
              <p className="mt-3 text-base leading-7 text-muted-foreground">
                {filterType === "level"
                  ? `${levelLabel} ${capitalizedRole} interview questions are tailored for developers at the ${filter} experience level. These questions reflect the expectations and technical depth appropriate for ${filter}-level positions. By practicing these questions, you'll be well-prepared for interviews at companies hiring for ${filter} ${capitalizedRole} roles.`
                  : `${capitalizedFilter} interview questions are crucial for ${capitalizedRole} positions. These questions help interviewers evaluate your problem-solving skills, communication abilities, and team dynamics. Mastering these will help you stand out in competitive ${capitalizedRole} interviews.`}
              </p>
            </section>
          )}
        </div>
      </div>
    </>
  );
};

export default ProfessionFilterPage;
