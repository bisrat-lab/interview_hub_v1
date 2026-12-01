import React from "react";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { getCategoryBreakdown } from "@/lib/data/seo-fetchers";
import { generateTypeMetadata } from "@/lib/seo/metadata-generator";
import { generateBreadcrumbSchema, generateJSONLD } from "@/lib/seo/structured-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { notFound, permanentRedirect } from "next/navigation";
import { QUESTION_TYPES } from "@/lib/seo/categories";
import { absoluteUrl } from "@/lib/seo/site";

// Only the known values exist; case variants 308 to lowercase, others 404.
function resolveType(raw: string): string {
  let decoded = raw;
  try {
    decoded = decodeURIComponent(raw);
  } catch {}
  const value = decoded.toLowerCase();
  if (!(QUESTION_TYPES as readonly string[]).includes(value)) notFound();
  if (decoded !== value) permanentRedirect(`/interview/type/${value}`);
  return value;
}

// Revalidate this page every hour
export const revalidate = 3600;

// Generate static params for all question types
export async function generateStaticParams() {
  return [
    { type: "technical" },
    { type: "behavioral" },
  ];
}

// Generate dynamic metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ type: string }>;
}): Promise<Metadata> {
  const type = resolveType((await params).type);
  // Shared with the page body via React cache() (primitive arguments).
  const { total } = await getCategoryBreakdown("type", type);
  return generateTypeMetadata(type, total);
}

const TypeHubPage = async ({
  params,
}: {
  params: Promise<{ type: string }>;
}) => {
  const type = resolveType((await params).type);
  // Nothing here is user-specific (the favorites read was unused and is gone).
  // auth() is kept so the route stays request-time rendered as before; whether
  // to cache these public hubs across requests is a separate decision.
  await auth();

  // One aggregation: full per-category counts (sample titles unused here).
  const { total: questionCount, groups } = await getCategoryBreakdown("type", type);

  // Structured data. No FAQPage here: this hub lists categories and question
  // titles but shows no answers, and FAQ markup must match visible content.
  const breadcrumbItems = [
    { name: "Home", url: absoluteUrl("/") },
    { name: "Interview", url: absoluteUrl("/interview") },
    { name: "Type", url: absoluteUrl("/interview") },
    { name: type.charAt(0).toUpperCase() + type.slice(1), url: absoluteUrl(`/interview/type/${type}`) },
  ];
  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems);

  const capitalizedType = type.charAt(0).toUpperCase() + type.slice(1);

  return (
    <>
      {/* JSON-LD Structured Data */}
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
              <li className="font-medium text-gray-900 dark:text-white">{capitalizedType}</li>
            </ol>
          </nav>

          {/* Hero Section */}
          <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-red-500 rounded-2xl p-8 md:p-12 mb-12 text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {capitalizedType} Interview Questions
            </h1>
            <p className="text-lg md:text-xl mb-6 text-gray-100 max-w-3xl">
              {type === "technical" ? (
                <>
                  Master {questionCount}+ technical interview questions covering coding, problem-solving,
                  algorithms, and system design across all major technologies.
                </>
              ) : (
                <>
                  Prepare for {questionCount}+ behavioral interview questions focusing on teamwork,
                  leadership, communication, and situational scenarios.
                </>
              )}
            </p>
            <div className="flex items-center gap-4">
              <Badge className="text-lg px-4 py-2 bg-white text-purple-600">
                {questionCount} Questions
              </Badge>
              <Badge className="text-lg px-4 py-2 bg-white/20 text-white capitalize">
                {type}
              </Badge>
            </div>
          </div>

          {/* Description Section */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8 mb-12 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              About {capitalizedType} Interviews
            </h2>
            <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
              {type === "technical" ? (
                <div className="space-y-4">
                  <p>
                    Technical interviews assess your coding ability, problem-solving skills, and understanding
                    of computer science fundamentals. They typically involve:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Coding challenges and algorithm problems</li>
                    <li>Data structure implementation and manipulation</li>
                    <li>System design and architecture discussions</li>
                    <li>Time and space complexity analysis</li>
                    <li>Debugging and optimization exercises</li>
                  </ul>
                  <p>
                    Success in technical interviews requires consistent practice, strong fundamentals,
                    and the ability to think through problems methodically.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <p>
                    Behavioral interviews evaluate your soft skills, cultural fit, and how you handle
                    workplace situations. Interviewers look for:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Communication and teamwork abilities</li>
                    <li>Leadership and initiative examples</li>
                    <li>Conflict resolution and problem-solving approaches</li>
                    <li>Adaptability and learning agility</li>
                    <li>Alignment with company values and culture</li>
                  </ul>
                  <p>
                    Use the STAR method (Situation, Task, Action, Result) to structure your answers
                    with concrete examples from your experience.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Questions by Category */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
              {capitalizedType} Questions by Technology
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Groups are keyed by canonical slug (DB "Node.js" -> /node); stored
                  categories without a page get no card instead of a 404 link. */}
              {groups.map((group) => {
                return (
                  <Link
                    key={group.slug}
                    href={`/interview/language-specific/${group.slug}/${type}`}
                  >
                    <Card className="hover:shadow-xl transition-all duration-300 h-full cursor-pointer">
                      <CardHeader>
                        <CardTitle className="text-xl">{group.name}</CardTitle>
                        <CardDescription>{group.count} {type} questions</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Click to explore {type} interview questions for {group.name}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Interview Tips */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              {capitalizedType} Interview Success Tips
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {type === "technical" ? (
                <>
                  <div>
                    <h3 className="font-semibold text-lg mb-3 text-purple-600 dark:text-purple-400">Before the Interview</h3>
                    <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                      <li>• Review data structures and algorithms</li>
                      <li>• Practice whiteboarding and coding without an IDE</li>
                      <li>• Study the company's tech stack</li>
                      <li>• Refresh your knowledge of complexity analysis</li>
                      <li>• Prepare questions about the team's technical challenges</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-3 text-purple-600 dark:text-purple-400">During the Interview</h3>
                    <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                      <li>• Ask clarifying questions before coding</li>
                      <li>• Communicate your thought process out loud</li>
                      <li>• Start with a brute force solution, then optimize</li>
                      <li>• Write clean, readable code with good variable names</li>
                      <li>• Test your solution with example inputs</li>
                      <li>• Discuss trade-offs and alternative approaches</li>
                    </ul>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <h3 className="font-semibold text-lg mb-3 text-purple-600 dark:text-purple-400">Preparation</h3>
                    <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                      <li>• Review common behavioral interview questions</li>
                      <li>• Prepare 5-7 stories using the STAR method</li>
                      <li>• Research the company's values and culture</li>
                      <li>• Practice answering questions out loud</li>
                      <li>• Prepare questions for your interviewer</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-3 text-purple-600 dark:text-purple-400">STAR Method</h3>
                    <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                      <li><strong>Situation:</strong> Set the context and background</li>
                      <li><strong>Task:</strong> Describe your responsibility or goal</li>
                      <li><strong>Action:</strong> Explain the specific steps you took</li>
                      <li><strong>Result:</strong> Share the outcome and what you learned</li>
                      <li>Keep answers concise (2-3 minutes max)</li>
                    </ul>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TypeHubPage;
