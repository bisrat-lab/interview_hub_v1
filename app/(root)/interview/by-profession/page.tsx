import ProfessionsCard from "@/components/ProfessionsCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Role-Specific Interview Questions - DevVlt",
  description: "Explore Role-specific interview questions to ace your tech interviews with DevVlt.",
  keywords: "by-profession interview, coding prep, tech interview questions, developer skills",
  openGraph: {
    title: "Role-Specific Interview Prep - DevVlt",
    description: "Master coding interviews with DevVlt’s Role-specific question vault.",
    url: "https://devvlt.com/interview/by-profession",
    type: "website",
    images: [
      {
        url: "https://devvlt.com/images/og-by-profession.jpg",
        width: 1200,
        height: 630,
        alt: "Role-Specific Interview Prep",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Role-Specific Interview Questions - DevVlt",
    description: "Prep for coding interviews with DevVlt’s Role-specific resources.",
    images: "https://devvlt.com/images/og-by-profession.jpg",
  },
  alternates: {
    canonical: "https://devvlt.com/interview/by-profession",
  },
  robots: "index, follow",
};

const ByProfessionPage = () => {
  return (
    <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
      <div className=" md:flex justify-between mb-4">
        <h1 className="text-base md:text-2xl font-bold mb-3 md:mb-6">
          Role-Based Interview Questions
        </h1>
        <Button asChild>
          <Link href="/interview/by-profession/new">+ Post Question</Link>
        </Button>
      </div>
      <ProfessionsCard />
    </div>
  );
};

export default ByProfessionPage;
