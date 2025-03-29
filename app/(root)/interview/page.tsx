import InterviewTypeCard from '@/components/InterviewTypeCard';
import { Metadata } from 'next';
import React from 'react';

export const interviewMetadata: Metadata = {
  title: "Interview Prep Questions - DevVlt",
  description: "Explore role-specific & language-based interview questions on DevVlt.",
  keywords: "interview questions, tech interview prep, coding interview",
  openGraph: {
    title: "DevVlt Interview Prep",
    description: "Master interviews with DevVlt’s tailored question vault.",
    url: "https://devvlt.com/interview",
    type: "website",
  },
  robots: "noindex, nofollow",
};

const InterviewPage = async () => {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen antialiased">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 py-16 text-white">
        <div className="absolute inset-0 bg-[url('/grid-pattern.png')] opacity-10" />
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Choose Your Interview Prep
          </h1>
          <p className="text-lg md:text-xl text-gray-100 max-w-2xl mx-auto">
            Unlock the perfect set of questions to ace your next interview with tailored options.
          </p>
        </div>
      </section>

      {/* Interview Types Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white">
          Explore Question Types
        </h2>
        <InterviewTypeCard />
      </section>
    </div>
  );
};

export default InterviewPage;



