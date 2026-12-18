import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE } from "@/lib/seo/site";
import React from 'react';

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Read the DevVlt disclaimer covering the accuracy and intended use of our interview questions, coding challenges, and AI-generated content.",
  keywords: "DevVlt Disclaimer, interview prep privacy, developer data policy",
  openGraph: {
    title: "DevVlt Disclaimer",
    description: "How to use DevVlt interview prep content and its limitations.",
    url: "https://www.devvlt.com/disclaimer",
    type: "website",
    siteName: "DevVlt",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "DevVlt" }],
  },
  alternates: { canonical: "https://www.devvlt.com/disclaimer" },
  robots: "index, follow",
};

const DisclaimerPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
          Disclaimer
        </h1>
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6 sm:p-8 space-y-6 text-gray-700 dark:text-gray-300">
          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              1. General Information
            </h2>
            <p className="mt-2">
              Devvlt provides role-specific interview questions, Language-Specific Interview Questions, and coding challenges. Some content is professional advice, but not all—use it to prepare at your own discretion.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              2. Content Sources
            </h2>
            <p className="mt-2">
              Some interview questions and answers are AI-generated, while others are real-world examples collected from various professional users and other sources. We aim for accuracy but can’t guarantee every detail reflects current industry standards.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              3. No Warranties
            </h2>
            <p className="mt-2">
              Our content is provided “as is.” We don’t warrant its completeness, accuracy, or applicability to your specific situation. Your use of our resources doesn’t guarantee interview success.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              4. Liability
            </h2>
            <p className="mt-2">
             DevVlt isn’t liable for any damages or losses from using our site, whether from AI-generated or real interview content. Proceed with your own judgment.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              5. Contact Us
            </h2>
            <p className="mt-2">
              Questions? Reach us at{' '}
              <a href="mailto:team@devpluspro.com" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                team@devpluspro.com
              </a>{' '}
              or{' '}
              <a href="https://t.me/devvlt" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                @devvlt on Telegram
              </a>.
            </p>
          </section>
        </div>
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
          Last Updated: March 19, 2025
        </p>
      </div>
    </div>
  );
};

export default DisclaimerPage;

