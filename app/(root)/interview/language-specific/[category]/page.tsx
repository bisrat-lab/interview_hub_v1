import React from "react";
import Link from "next/link";
import InterviewList from "@/components/InterviewList";
import { Button } from "@/components/ui/button";
import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import {
  getCachedInterviewQuestionsByCategory,
  getCachedUserFavorites,
} from "@/lib/data/cachedFetchers";
import { tech } from "@/constants";

// Revalidate this page every hour (3600 seconds)
export const revalidate = 3600;

// Generate static params for all language categories at build time
export async function generateStaticParams() {
  return tech.map((item) => ({
    category: item.category.toLowerCase(),
  }));
}


// Generate dynamic metadata for SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const capitalizedCategory =
    category.charAt(0).toUpperCase() + category.slice(1);

  return {
    title: `${capitalizedCategory} Interview Questions - DevVlt`,
    description: `Master ${capitalizedCategory} interview questions with DevVlt’s coding prep tools.`,
    keywords: `${capitalizedCategory} interview, coding prep ${capitalizedCategory}, tech questions, developer interview`,
    openGraph: {
      title: `${capitalizedCategory} Interview Prep - DevVlt`,
      description: `Boost your ${capitalizedCategory} skills with DevVlt’s question vault.`,
      url: `https://devvlt.com/interview/language-specific/${category}`,
      type: "website",
      images: [
        {
          url: "https://devvlt.com/images/og-language-specific.jpg",
          width: 1200,
          height: 630,
          alt: `${capitalizedCategory} Interview Prep`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${capitalizedCategory} Interview Questions - DevVlt`,
      description: `Prepare for ${capitalizedCategory} interviews with DevVlt.`,
      images: "https://devvlt.com/images/og-language-specific.jpg",
    },
    alternates: {
      canonical: `https://devvlt.com/interview/language-specific/${category}`,
    },
    robots: "index, follow"
  };
}

const InterviewCategoryPage = async ({
  params,
}: {
  params: Promise<{ category: string }>;
}) => {
  const { userId } = await auth();
  const { category } = await params;

  // Use cached fetchers to avoid duplicate database queries
  const filteredQuestions = await getCachedInterviewQuestionsByCategory(category);
  const userFavorites = userId ? await getCachedUserFavorites(userId) : [];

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
        {category} Interview Questions
      </h1>

      <InterviewList
        InterviewData={filteredQuestions}
        category={category}
        userFavorites={userFavorites}
      />
    </div>
    </div>
  );
};

export default InterviewCategoryPage;
