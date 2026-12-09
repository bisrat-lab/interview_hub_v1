import { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from "@/lib/seo/site";
import Link from 'next/link';
import React from 'react';

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Read DevVlt’s terms for using our interview prep and coding platform.",
  keywords: "DevVlt terms, interview prep terms, coding platform rules",
  openGraph: {
    title: "DevVlt Terms & Conditions",
    description: "Understand the terms of using DevVlt’s interview prep tools.",
    url: "https://www.devvlt.com/terms-conditions",
    type: "website",
    siteName: "DevVlt",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "DevVlt" }],
  },
  alternates: { canonical: "https://www.devvlt.com/terms-conditions" },
  robots: "index, follow",
};


const TermsConditionsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
          Terms and Conditions
        </h1>
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6 sm:p-8 space-y-6 text-gray-700 dark:text-gray-300">
          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2">
              By using DevVlt, you agree to these Terms and Conditions. Our site provides interview questions, coding challenges, and behavioral interview resources. If you don’t agree, please don’t use our services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              2. Use of Content
            </h2>
            <p className="mt-2">
              You may use our content for personal, non-commercial purposes. Some questions are AI-generated, others are real-world examples. Copying or redistributing our material without permission is prohibited.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              3. User Conduct
            </h2>
            <div className="mt-2">
              You agree not to:
              <ul className="list-disc pl-5 mt-1">
                <li>Use our site for illegal purposes.</li>
                <li>Attempt to hack or disrupt our services.</li>
                <li>Share our content as your own.</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              4. Limitation of Liability
            </h2>
            <p className="mt-2">
              We strive to provide accurate resources, but we’re not liable for errors, omissions, or outcomes from using our content. Use at your own risk.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              5. Contact Us
            </h2>
            <div className="mt-2">
              Questions? Reach us at{' '}
              <Link href="mailto:support@interviewprep.com" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                support@devvlt.com
              </Link>{' '}
              or{' '}
              <Link href="https://t.me/interviewprep" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                @devvlt on Telegram
              </Link>.
            </div>
          </section>
        </div>
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
          Last Updated: March 19, 2025
        </p>
      </div>
    </div>
  );
};

export default TermsConditionsPage;