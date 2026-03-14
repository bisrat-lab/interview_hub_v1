import InterviewCard from '@/components/InterviewCard';
import React from 'react';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Language-Specific Interview Questions - DevVlt",
  description: "Explore language-specific interview questions to ace your tech interviews with DevVlt.",
  keywords: "language-specific interview, coding prep, tech interview questions, developer skills",
  openGraph: {
    title: "Language-Specific Interview Prep - DevVlt",
    description: "Master coding interviews with DevVlt’s language-specific question vault.",
    url: "https://devvlt.com/interview/language-specific",
    type: "website",
    images: [
      {
        url: "https://devvlt.com/images/og-language-specific.jpg",
        width: 1200,
        height: 630,
        alt: "Language-Specific Interview Prep",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Language-Specific Interview Questions - DevVlt",
    description: "Prep for coding interviews with DevVlt’s language-specific resources.",
    images: "https://devvlt.com/images/og-language-specific.jpg",
  },
  alternates: {
    canonical: "https://devvlt.com/interview/language-specific",
  },
  robots: "index, follow"
};

const LangBaseInterviewPage = async () => {
  return (
    <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-6">Language-Specific Interview Questions</h1>
      <InterviewCard/>
    </div>
  );
};

export default LangBaseInterviewPage;