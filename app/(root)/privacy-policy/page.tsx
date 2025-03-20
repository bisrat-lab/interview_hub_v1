'use client';
import Link from 'next/link';
import React from 'react';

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
              Welcome to InterviewPrep! We’re committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you use our website, which offers role-specific interview questions, coding challenges, and behavioral interview resources.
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
              <Link href="mailto:support@interviewprep.com" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                support@interviewprep.com
              </Link>{' '}
              or{' '}
              <Link href="https://t.me/interviewprep" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                @InterviewPrep on Telegram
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