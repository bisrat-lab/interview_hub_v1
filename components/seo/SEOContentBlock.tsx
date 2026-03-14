import React from "react";

interface SEOContentBlockProps {
  title: string;
  content: string | string[];
  variant?: "default" | "primary" | "success" | "warning";
  className?: string;
}

/**
 * SEO Content Block Component
 * Displays SEO-friendly text content with proper semantic HTML
 * Used for introductions, tips, guides, and other text-heavy sections
 */
export function SEOContentBlock({
  title,
  content,
  variant = "default",
  className = "",
}: SEOContentBlockProps) {
  const variantStyles = {
    default: "bg-white dark:bg-gray-800",
    primary: "bg-indigo-50 dark:bg-indigo-900/20 border-l-4 border-indigo-500",
    success: "bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500",
    warning: "bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500",
  };

  const renderContent = () => {
    if (Array.isArray(content)) {
      return (
        <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300">
          {content.map((item, index) => (
            <li key={index} className="leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
      );
    }

    return (
      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
        {content}
      </p>
    );
  };

  return (
    <div className={`${variantStyles[variant]} rounded-xl p-6 md:p-8 shadow-lg ${className}`}>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
        {title}
      </h2>
      <div className="prose dark:prose-invert max-w-none">
        {renderContent()}
      </div>
    </div>
  );
}

interface SEOIntroductionProps {
  category: string;
  level?: string;
  type?: string;
  questionCount: number;
  isLanguage?: boolean;
}

/**
 * SEO Introduction Component
 * Generates and displays an SEO-optimized introduction paragraph
 */
export function SEOIntroduction({
  category,
  level,
  type,
  questionCount,
  isLanguage = true,
}: SEOIntroductionProps) {
  const capitalizedCategory = category.charAt(0).toUpperCase() + category.slice(1);
  const levelText = level ? ` ${level}` : "";
  const typeText = type ? ` ${type}` : "";

  const intro = isLanguage
    ? `Prepare for your ${capitalizedCategory} interview with our comprehensive collection of ${questionCount > 0 ? questionCount + "+" : ""}${levelText}${typeText} interview questions and detailed answers. Whether you're a beginner learning ${capitalizedCategory} or an experienced developer looking to advance your career, our curated question bank covers everything from basic concepts to advanced topics. Each question includes expert explanations, code examples, and best practices to help you ace your next technical interview.`
    : `Excel in your ${capitalizedCategory} developer interview with ${questionCount > 0 ? questionCount + "+" : ""} carefully selected${levelText}${typeText} interview questions. Our ${capitalizedCategory} question bank is designed to help you prepare effectively for technical interviews at top tech companies. From fundamental concepts to complex problem-solving scenarios, we've got you covered with detailed answers and practical examples.`;

  return (
    <div className="prose prose-lg dark:prose-invert max-w-none mb-8">
      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
        {intro}
      </p>
    </div>
  );
}

export default SEOContentBlock;
