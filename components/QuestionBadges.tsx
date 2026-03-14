import React from "react";

interface QuestionBadgesProps {
  category?: string;
  level: string;
  type?: string;
}

const QuestionBadges: React.FC<QuestionBadgesProps> = ({
  category,
  level,
  type,
}) => {
  // Category badge styles
  const getCategoryStyle = (category: string) => {
    const lowerCategory = category.toLowerCase();
    const styles: { [key: string]: string } = {
      javascript: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
      react: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      html: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
      css: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
      "node.js": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      frontend: "bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-200 dark:bg-opacity-20",
    };
    return styles[lowerCategory] || "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200";
  };

  // Level badge styles
  const getLevelStyle = (level: string) => {
    const lowerLevel = level.toLowerCase();
    const styles: { [key: string]: string } = {
      easy: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 dark:bg-opacity-20",
      medium: "bg-yellow-100 text-yellow-800",
      hard: "bg-red-100 text-red-800 dark:bg-red-700 dark:text-red-200 dark:bg-opacity-20",
      junior: "bg-green-100 text-green-800 dark:bg-green-700 dark:text-green-50 dark:bg-opacity-30",
      mid: "bg-purple-100 text-purple-800 dark:bg-purple-600 dark:text-purple-50 dark:bg-opacity-30",
      senior: "bg-blue-100 text-blue-800 dark:bg-blue-600 dark:text-blue-50 dark:bg-opacity-30",
    };
    return styles[lowerLevel] || "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200";
  };

  // Type badge styles
  const getTypeStyle = (type: string) => {
    const lowerType = type.toLowerCase();
    const styles: { [key: string]: string } = {
      technical: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200 dark:bg-opacity-20",
      behavioral: "bg-pink-100 text-pink-800 dark:bg-pink-700 dark:text-pink-200 dark:bg-opacity-20",
    };
    return styles[lowerType] || "bg-red-100 text-red-700 dark:bg-red-600 dark:text-red-50 dark:bg-opacity-30";
  };

  return (
    <>
      {/* Category Badge */}
      {category && (
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium capitalize ${getCategoryStyle(category)}`}
        >
          {category}
        </span>
      )}

      {/* Level Badge */}
      <span
        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium capitalize ${getLevelStyle(level)}`}
      >
        {level}
      </span>

      {/* Type Badge */}
      {type && (
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium capitalize ${getTypeStyle(type)}`}
        >
          {type}
        </span>
      )}
    </>
  );
};

export default QuestionBadges;
