import InterviewCard from '@/components/InterviewCard';
import React from 'react';
import type { Metadata } from "next";
import { Code2, Sparkles } from 'lucide-react';
import { getLanguageQuestionCounts } from '@/lib/data/seo-fetchers';

// Card counts come from the database; refresh hourly like the category pages.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Language-Specific Interview Questions",
  description: "Explore language-specific interview questions to ace your tech interviews with DevVlt.",
  keywords: "language-specific interview, coding prep, tech interview questions, developer skills",
  openGraph: {
    title: "Language-Specific Interview Prep - DevVlt",
    description: "Master coding interviews with DevVlt's language-specific question vault.",
    url: "https://www.devvlt.com/interview/language-specific",
    type: "website",
    images: [
      {
        url: "https://www.devvlt.com/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Language-Specific Interview Prep",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Language-Specific Interview Questions",
    description: "Prep for coding interviews with DevVlt's language-specific resources.",
    images: "https://www.devvlt.com/images/og-default.jpg",
  },
  alternates: {
    canonical: "https://www.devvlt.com/interview/language-specific",
  },
  robots: "index, follow"
};

const LangBaseInterviewPage = async () => {
  const questionCounts = await getLanguageQuestionCounts();
  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        {/* Background Elements */}
        <div className="absolute inset-0 code-pattern opacity-30" />
        <div className="absolute inset-0 noise-overlay" />
        <div className="absolute top-10 right-10 w-96 h-96 gradient-primary rounded-full blur-3xl opacity-20 animate-float" />

        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 relative z-10">
          <div className="max-w-3xl space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full surface-2 border border-border animate-scale-in">
              <Code2 className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-muted-foreground">
                11 Programming Languages
              </span>
            </div>

            {/* Title */}
            <h1 className="text-display text-foreground">
              Language-Specific <span className="gradient-text">Interview Questions</span>
            </h1>

            {/* Description */}
            <p className="text-xl text-muted-foreground leading-relaxed">
              Master your tech stack with curated interview questions for each programming language.
              From HTML to Python, we've got you covered with real-world examples and detailed explanations.
            </p>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6 pt-4">
              {[
                { value: "1,500+", label: "Questions" },
                { value: "11", label: "Languages" },
                { value: "25K+", label: "Learners" },
              ].map((stat, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full gradient-primary" />
                  <div>
                    <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <InterviewCard questionCounts={questionCounts} />
        </div>
      </section>
    </div>
  );
};

export default LangBaseInterviewPage;