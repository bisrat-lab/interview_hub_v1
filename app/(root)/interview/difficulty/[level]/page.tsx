import React from "react";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { getCachedUserFavorites } from "@/lib/data/cachedFetchers";
import { getQuestionsByDifficulty, getQuestionCount } from "@/lib/data/seo-fetchers";
import { generateDifficultyMetadata } from "@/lib/seo/metadata-generator";
import { generateFAQSchema, generateBreadcrumbSchema, generateJSONLD } from "@/lib/seo/structured-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Revalidate this page every hour
export const revalidate = 3600;

// Generate static params for all difficulty levels
export async function generateStaticParams() {
  return [
    { level: "easy" },
    { level: "medium" },
    { level: "hard" },
  ];
}

// Generate dynamic metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ level: string }>;
}): Promise<Metadata> {
  const { level } = await params;
  return generateDifficultyMetadata(level);
}

const DifficultyHubPage = async ({
  params,
}: {
  params: Promise<{ level: string }>;
}) => {
  const { userId } = await auth();
  const { level } = await params;

  // Fetch questions for this difficulty level
  const [questions, questionCount] = await Promise.all([
    getQuestionsByDifficulty(level, 50),
    getQuestionCount({ level, model: "interview" }),
  ]);

  const userFavorites = userId ? await getCachedUserFavorites(userId) : [];

  // Generate structured data
  const faqSchema = generateFAQSchema(questions);
  const breadcrumbItems = [
    { name: "Home", url: "https://devvlt.com" },
    { name: "Interview", url: "https://devvlt.com/interview" },
    { name: "Difficulty", url: "https://devvlt.com/interview" },
    { name: level.charAt(0).toUpperCase() + level.slice(1), url: `https://devvlt.com/interview/difficulty/${level}` },
  ];
  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems);

  const capitalizedLevel = level.charAt(0).toUpperCase() + level.slice(1);

  // Group questions by category
  const questionsByCategory = questions.reduce((acc: any, question: any) => {
    if (!acc[question.category]) {
      acc[question.category] = [];
    }
    acc[question.category].push(question);
    return acc;
  }, {});

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={generateJSONLD(faqSchema)}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={generateJSONLD(breadcrumbSchema)}
      />

      <div className="bg-gray-50 dark:bg-inherit min-h-screen">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
          {/* Breadcrumb Navigation */}
          <nav className="mb-6 text-sm">
            <ol className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
              <li>
                <Link href="/" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/interview" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Interview
                </Link>
              </li>
              <li>/</li>
              <li className="font-medium text-gray-900 dark:text-white">{capitalizedLevel}</li>
            </ol>
          </nav>

          {/* Hero Section */}
          <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 rounded-2xl p-8 md:p-12 mb-12 text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {capitalizedLevel} Interview Questions
            </h1>
            <p className="text-lg md:text-xl mb-6 text-gray-100 max-w-3xl">
              Practice {questionCount}+ {level} difficulty interview questions across all programming
              languages and technologies. Perfect for {level === "easy" ? "beginners" : level === "medium" ? "intermediate developers" : "advanced engineers"} preparing
              for technical interviews.
            </p>
            <div className="flex items-center gap-4">
              <Badge className="text-lg px-4 py-2 bg-white text-indigo-600">
                {questionCount} Questions
              </Badge>
              <Badge className="text-lg px-4 py-2 bg-white/20 text-white capitalize">
                {level} Level
              </Badge>
            </div>
          </div>

          {/* Description Section */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8 mb-12 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Why Practice {capitalizedLevel} Questions?
            </h2>
            <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
              <p>
                {level === "easy" && (
                  <>
                    Easy questions build your foundation and confidence. They cover fundamental concepts,
                    basic syntax, and simple problem-solving patterns. Perfect for interview warm-ups and
                    reinforcing core programming knowledge.
                  </>
                )}
                {level === "medium" && (
                  <>
                    Medium difficulty questions test your ability to apply multiple concepts together.
                    They require understanding of data structures, algorithms, and problem-solving techniques.
                    Most technical interviews focus heavily on this level.
                  </>
                )}
                {level === "hard" && (
                  <>
                    Hard questions challenge your advanced problem-solving abilities. They often involve
                    complex algorithms, optimization techniques, and creative thinking. Mastering these
                    questions demonstrates expertise and prepares you for senior-level interviews.
                  </>
                )}
              </p>
            </div>
          </div>

          {/* Questions by Category */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
              Browse {capitalizedLevel} Questions by Category
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(questionsByCategory).map(([category, categoryQuestions]: [string, any]) => {
                const count = categoryQuestions.length;
                return (
                  <Link
                    key={category}
                    href={`/interview/language-specific/${category.toLowerCase()}/${level}`}
                  >
                    <Card className="hover:shadow-xl transition-all duration-300 h-full cursor-pointer">
                      <CardHeader>
                        <CardTitle className="text-xl capitalize">{category}</CardTitle>
                        <CardDescription>{count} {level} questions</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {categoryQuestions.slice(0, 2).map((q: any) => q.question).join(", ").substring(0, 100)}...
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Preparation Tips */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              {capitalizedLevel} Interview Preparation Tips
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-lg mb-3 text-indigo-600 dark:text-indigo-400">Study Strategy</h3>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                  {level === "easy" && (
                    <>
                      <li>• Start with one language and master the basics</li>
                      <li>• Practice daily to build consistency</li>
                      <li>• Focus on understanding, not memorization</li>
                      <li>• Try to solve problems before looking at answers</li>
                    </>
                  )}
                  {level === "medium" && (
                    <>
                      <li>• Review data structures and algorithms</li>
                      <li>• Practice whiteboarding and explaining solutions</li>
                      <li>• Time yourself to build speed</li>
                      <li>• Learn to recognize problem patterns</li>
                    </>
                  )}
                  {level === "hard" && (
                    <>
                      <li>• Study advanced algorithms and optimization</li>
                      <li>• Practice system design concepts</li>
                      <li>• Analyze time and space complexity</li>
                      <li>• Review edge cases and corner scenarios</li>
                    </>
                  )}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-3 text-indigo-600 dark:text-indigo-400">Interview Day</h3>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                  <li>• Ask clarifying questions before starting</li>
                  <li>• Think out loud to show your thought process</li>
                  <li>• Start with a working solution, then optimize</li>
                  <li>• Test your code with sample inputs</li>
                  <li>• Be ready to discuss alternative approaches</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DifficultyHubPage;
