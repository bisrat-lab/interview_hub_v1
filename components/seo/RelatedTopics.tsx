import Link from "next/link";
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export interface RelatedTopic {
  name: string;
  url: string;
  description: string;
  category?: "language" | "profession" | "difficulty" | "type";
}

interface RelatedTopicsProps {
  topics: RelatedTopic[];
  title?: string;
  description?: string;
}

/**
 * Related Topics Component
 * Displays internal links to related interview question pages
 * Improves SEO through internal linking and helps users discover more content
 */
export function RelatedTopics({
  topics,
  title = "Related Interview Topics",
  description = "Explore more interview questions in related technologies and roles",
}: RelatedTopicsProps) {
  if (!topics || topics.length === 0) {
    return null;
  }

  return (
    <div className="mt-16 bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          {title}
        </h2>
        {description && (
          <p className="text-gray-600 dark:text-gray-400">{description}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {topics.map((topic) => (
          <Link
            key={topic.url}
            href={topic.url}
            className="group block"
          >
            <Card className="h-full hover:shadow-lg transition-all duration-300 hover:border-indigo-500 dark:hover:border-indigo-400">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {topic.name}
                  </CardTitle>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
                </div>
                {topic.category && (
                  <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                    topic.category === "language"
                      ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
                      : topic.category === "profession"
                      ? "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300"
                      : topic.category === "difficulty"
                      ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                      : "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                  }`}>
                    {topic.category}
                  </span>
                )}
              </CardHeader>
              <CardContent className="pt-0">
                <CardDescription className="text-sm">
                  {topic.description}
                </CardDescription>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default RelatedTopics;
