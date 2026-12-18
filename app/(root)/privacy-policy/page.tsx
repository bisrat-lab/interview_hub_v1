import { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from "@/lib/seo/site";
import Link from 'next/link';
import React from 'react';

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how DevVlt protects your data during interview prep.",
  keywords: "DevVlt privacy, interview prep privacy, developer data policy",
  openGraph: {
    title: "DevVlt Privacy Policy",
    description: "Your privacy matters. See how DevVlt safeguards your info.",
    url: "https://www.devvlt.com/privacy-policy",
    type: "website",
    siteName: "DevVlt",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "DevVlt" }],
  },
  alternates: { canonical: "https://www.devvlt.com/privacy-policy" },
  robots: "index, follow",
};

const PrivacyPolicyPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
          Privacy Policy
        </h1>
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6 sm:p-8 space-y-6 text-gray-700 dark:text-gray-300">
          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              1. Introduction
            </h2>
            <p className="mt-2">
              Welcome to DevVlt! We’re committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you use our website, which offers role-specific interview questions, coding challenges, and behavioral interview resources.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              2. Information We Collect
            </h2>
            <div className="mt-2">
              We may collect:
              <ul className="list-disc pl-5 mt-1">
                <li>Email addresses or Telegram handles when you contact us.</li>
                <li>Usage data (e.g., pages visited, time spent) to improve our services.</li>
                <li>No personally identifiable information is required to access our content.</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              3. How We Use Your Information
            </h2>
            <div className="mt-2">
              Your information helps us:
              <ul className="list-disc pl-5 mt-1">
                <li>Respond to your inquiries via email or Telegram.</li>
                <li>Enhance our interview prep resources.</li>
                <li>Analyze website performance anonymously.</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              4. Data Sharing and Security
            </h2>
            <p className="mt-2">
              We don’t sell or share your personal data with third parties, except as required by law. We use reasonable measures to protect your information, though no system is 100% secure.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              5. Contact Us
            </h2>
            <p className="mt-2">
              Questions? Reach us at{' '}
              <Link href="mailto:team@devpluspro.com" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                team@devpluspro.com
              </Link>{' '}
              or{' '}
              <Link href="https://t.me/devvlt" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                @devvlt on Telegram
              </Link>.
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

export default PrivacyPolicyPage;