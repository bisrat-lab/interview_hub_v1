import React, { Suspense } from "react";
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
import { professions } from "@/constants";

// Revalidate this page every hour (3600 seconds)
export const revalidate = 3600;

// Generate static params for all profession categories at build time
export async function generateStaticParams() {
  return professions.map((item) => ({
    role: item.category,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ role: string }>;
}): Promise<Metadata> {
  const { role } = await params;
  const capitalizedRole = role.charAt(0).toUpperCase() + role.slice(1);

  return {
    title: `${capitalizedRole} Interview Questions - DevVlt`,
    description: `Prepare for ${capitalizedRole} interviews with expert-curated questions on DevVlt.`,
    keywords: `${capitalizedRole} interview, tech role prep, ${capitalizedRole} coding questions, developer interview`,
    openGraph: {
      title: `${capitalizedRole} Interview Prep - DevVlt`,
      description: `Ace your ${capitalizedRole} interview with DevVlt’s tailored question vault.`,
      url: `https://devvlt.com/interview/by-profession/${role}`,
      type: "website",
      images: [
        {
          url: "https://devvlt.com/images/og-interview.jpg",
          width: 1200,
          height: 630,
          alt: `${capitalizedRole} Interview Prep`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${capitalizedRole} Interview Questions - DevVlt`,
      description: `Boost your ${capitalizedRole} interview skills with DevVlt.`,
      images: "https://devvlt.com/images/og-interview.jpg",
    },
    alternates: {
      canonical: `https://devvlt.com/interview/by-profession/${role}`,
    },
    robots: "index, follow",
  };
}

const InterviewByRolePage = async ({
  params,
}: {
  params: Promise<{ role: string }>;
}) => {
  const { userId } = await auth();
  const { role } = await params;

  return (
    <div className=" bg-gray-50 dark:bg-inherit">
      <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 ">
        {/* Back Button */}
        <div className="mb-6 ">
          <Button asChild className="inline-block px-4 py-2  rounded">
            <Link href="/interview/by-profession">Back to Categories </Link>
          </Button>
        </div>

        <h1 className="text-3xl font-bold text-center mb-8 capitalize">
          {role} Interview Questions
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
          <InterviewContent userId={userId} role={role} />
        </Suspense>
      </div>
    </div>
  );
};

const InterviewContent = async ({
  userId,
  role,
}: {
  userId: string | null;
  role: string;
}) => {
  // Use cached fetchers - React cache() will deduplicate these calls
  const filteredQuestions = await getCachedProfessionQuestionsByCategory(role);
  const userFavorites = userId ? await getCachedUserFavorites(userId) : [];

  return (
    <RoleInterviewList
      InterviewData={filteredQuestions}
      category={role}
      userFavorites={userFavorites}
    />
  );
};

export default InterviewByRolePage;
