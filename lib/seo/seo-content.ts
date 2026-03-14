/**
 * SEO Content Generator
 * Automatically generates SEO-friendly content blocks for interview pages
 */

interface SEOContentParams {
  category: string;
  level?: string;
  type?: string;
  questionCount: number;
  isLanguage?: boolean;
}

/**
 * Generate introduction paragraph for interview pages
 */
export function generateIntroduction(params: SEOContentParams): string {
  const {
    category,
    level,
    type,
    questionCount,
    isLanguage = true,
  } = params;

  const capitalizedCategory =
    category.charAt(0).toUpperCase() + category.slice(1);
  const levelText = level ? ` ${level}` : "";
  const typeText = type ? ` ${type}` : "";

  if (isLanguage) {
    return `Prepare for your ${capitalizedCategory} interview with our comprehensive collection of ${questionCount > 0 ? questionCount + "+" : ""}${levelText}${typeText} interview questions and detailed answers. Whether you're a beginner learning ${capitalizedCategory} or an experienced developer looking to advance your career, our curated question bank covers everything from basic concepts to advanced topics. Each question includes expert explanations, code examples, and best practices to help you ace your next technical interview.`;
  } else {
    return `Excel in your ${capitalizedCategory} developer interview with ${questionCount > 0 ? questionCount + "+" : ""} carefully selected${levelText}${typeText} interview questions. Our ${capitalizedCategory} question bank is designed to help you prepare effectively for technical interviews at top tech companies. From fundamental concepts to complex problem-solving scenarios, we've got you covered with detailed answers and practical examples.`;
  }
}

/**
 * Generate "Why These Questions Matter" section
 */
export function generateWhyMatters(params: SEOContentParams): {
  title: string;
  content: string;
} {
  const capitalizedCategory =
    params.category.charAt(0).toUpperCase() + params.category.slice(1);

  return {
    title: `Why ${capitalizedCategory} Interview Questions Matter`,
    content: `${capitalizedCategory} skills are highly sought after in today's tech industry. Companies across the globe are looking for developers who can demonstrate strong ${params.category} knowledge through technical interviews. Mastering these interview questions will not only help you land your dream job but also make you a better developer overall. Our questions are based on real interview experiences from top companies like Google, Amazon, Meta, Microsoft, and startups worldwide.`,
  };
}

/**
 * Generate preparation tips section
 */
export function generatePreparationTips(params: SEOContentParams): {
  title: string;
  tips: string[];
} {
  const capitalizedCategory =
    params.category.charAt(0).toUpperCase() + params.category.slice(1);

  const commonTips = [
    `Start with the fundamentals - make sure you understand ${params.category} basics before moving to advanced topics.`,
    "Practice coding regularly - consistency is key to retaining knowledge and improving problem-solving skills.",
    "Review each answer thoroughly - don't just memorize, understand the 'why' behind each solution.",
    "Use the code examples - try running and modifying them to deepen your understanding.",
    "Track your progress - bookmark questions you find challenging and revisit them regularly.",
    "Simulate interview conditions - practice explaining your solutions out loud as if you're in a real interview.",
  ];

  const languageSpecificTips: Record<string, string[]> = {
    javascript: [
      "Focus on ES6+ features, async/await, promises, and closure concepts.",
      "Practice common array and object manipulation methods.",
    ],
    react: [
      "Master hooks, component lifecycle, and state management patterns.",
      "Understand virtual DOM, reconciliation, and React performance optimization.",
    ],
    python: [
      "Get comfortable with list comprehensions, decorators, and generators.",
      "Practice with data structures like dictionaries, sets, and tuples.",
    ],
    node: [
      "Understand event loop, streams, and asynchronous programming patterns.",
      "Practice building RESTful APIs and handling middleware.",
    ],
  };

  const specificTips =
    languageSpecificTips[params.category.toLowerCase()] || [];

  return {
    title: `How to Prepare for ${capitalizedCategory} Interviews`,
    tips: [...specificTips, ...commonTips],
  };
}

/**
 * Generate common topics section
 */
export function generateCommonTopics(category: string): {
  title: string;
  topics: Array<{ name: string; description: string }>;
} {
  const topicMap: Record<
    string,
    Array<{ name: string; description: string }>
  > = {
    javascript: [
      { name: "Closures & Scope", description: "Variable scoping and closure patterns" },
      { name: "Promises & Async/Await", description: "Asynchronous JavaScript execution" },
      { name: "ES6+ Features", description: "Arrow functions, destructuring, spread operator" },
      { name: "DOM Manipulation", description: "Working with browser APIs and the DOM" },
      { name: "Event Loop", description: "Understanding JavaScript's concurrency model" },
    ],
    react: [
      { name: "Hooks", description: "useState, useEffect, custom hooks" },
      { name: "Component Lifecycle", description: "Mounting, updating, unmounting phases" },
      { name: "State Management", description: "Context API, Redux, state patterns" },
      { name: "Performance", description: "Memoization, lazy loading, code splitting" },
      { name: "Testing", description: "Jest, React Testing Library, unit tests" },
    ],
    python: [
      { name: "Data Structures", description: "Lists, dictionaries, sets, tuples" },
      { name: "OOP Concepts", description: "Classes, inheritance, polymorphism" },
      { name: "Decorators", description: "Function and class decorators" },
      { name: "Generators", description: "Yield and generator functions" },
      { name: "Error Handling", description: "Try-except blocks and custom exceptions" },
    ],
    node: [
      { name: "Event Loop", description: "Asynchronous architecture" },
      { name: "Streams", description: "Reading and writing data streams" },
      { name: "Middleware", description: "Express middleware patterns" },
      { name: "REST APIs", description: "Building RESTful web services" },
      { name: "Authentication", description: "JWT, sessions, OAuth" },
    ],
    frontend: [
      { name: "HTML/CSS", description: "Semantic HTML, CSS layouts, flexbox, grid" },
      { name: "JavaScript", description: "ES6+, DOM manipulation, async programming" },
      { name: "Frameworks", description: "React, Angular, Vue.js" },
      { name: "Performance", description: "Optimization, lazy loading, caching" },
      { name: "Accessibility", description: "ARIA, semantic markup, keyboard navigation" },
    ],
    backend: [
      { name: "API Design", description: "RESTful APIs, GraphQL, webhooks" },
      { name: "Databases", description: "SQL, NoSQL, query optimization" },
      { name: "Authentication", description: "JWT, OAuth, session management" },
      { name: "Caching", description: "Redis, Memcached, CDN strategies" },
      { name: "Scalability", description: "Load balancing, microservices, horizontal scaling" },
    ],
  };

  const capitalizedCategory =
    category.charAt(0).toUpperCase() + category.slice(1);

  return {
    title: `Common ${capitalizedCategory} Interview Topics`,
    topics:
      topicMap[category.toLowerCase()] || [
        { name: "Core Concepts", description: `Fundamental ${category} principles` },
        { name: "Best Practices", description: "Industry-standard patterns and practices" },
        { name: "Problem Solving", description: "Algorithm and data structure challenges" },
        { name: "System Design", description: "Architecture and scalability questions" },
      ],
  };
}

/**
 * Generate summary for page (for AI search engines)
 */
export function generatePageSummary(params: SEOContentParams): string {
  const {
    category,
    level,
    type,
    questionCount,
    isLanguage = true,
  } = params;

  const capitalizedCategory =
    category.charAt(0).toUpperCase() + category.slice(1);
  const levelText = level ? `${level} ` : "";
  const typeText = type ? `${type} ` : "";

  return `This page contains ${questionCount > 0 ? questionCount + "+" : "comprehensive"} ${levelText}${typeText}${capitalizedCategory} interview questions with detailed answers. Perfect for ${isLanguage ? "developers" : category + " engineers"} preparing for technical interviews.`;
}
