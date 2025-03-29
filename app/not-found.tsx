import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 - Page Not Found | DevVlt",
  description: "Oops! This page doesn’t exist on DevVlt. Return to our interview prep hub to continue your journey.",
  robots: "noindex", // Prevents search engines from indexing the 404 page
  openGraph: {
    title: "404 - Page Not Found | DevVlt",
    description: "Lost? This page isn’t in our galaxy. Head back to DevVlt’s interview prep tools!",
    url: "https://devvlt.com/not-found", // Optional: can be dynamic or omitted
    type: "website",
    images: [
      {
        url: "https://devvlt.com/images/og-404.jpg",
        width: 1200,
        height: 630,
        alt: "DevVlt 404 - Page Not Found",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "404 - Page Not Found | DevVlt",
    description: "This page is lost in space. Return to DevVlt for interview prep!",
    images: "https://devvlt.com/images/og-404.jpg",
  },
};
const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 star-bg overflow-hidden relative">
      {/* Floating Celestial Bodies */}
      <Image alt='moon' src='/moon.svg' height={300} width={300} className="moon absolute animate-float-moon"/>
  

      {/* Main Content */}
      <div className="text-center animate-fade-in relative z-10">
        <h1 className="text-6xl md:text-8xl font-extrabold text-purple-600 dark:text-purple-400">
          404
        </h1>
        <p className="text-2xl md:text-3xl text-gray-700 dark:text-gray-300 mt-4">
          Lost in the galaxy?
        </p>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          This page is orbiting somewhere else. Let’s head back.
        </p>
        <Link href="/">
          <span className="mt-6 inline-block bg-purple-600 text-white px-6 py-3 rounded-full hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 transition-colors">
            Return to Earth
          </span>
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;