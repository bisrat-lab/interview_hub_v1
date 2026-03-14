export interface RelatedTopic {
  name: string;
  url: string;
  description: string;
  category: "language" | "profession" | "difficulty" | "type";
}

/**
 * Relationship mapping between technologies and professions
 * This creates a web of internal links for better SEO and user navigation
 */
const topicRelationships: Record<string, string[]> = {
  // Language relationships
  javascript: ["react", "node", "typescript", "frontend", "fullstack"],
  react: ["javascript", "next", "frontend", "typescript"],
  typescript: ["javascript", "react", "node", "backend", "frontend"],
  node: ["javascript", "typescript", "backend", "fullstack"],
  next: ["react", "javascript", "typescript", "frontend", "fullstack"],
  python: ["backend", "datascience", "data analytics", "fullstack"],
  java: ["backend", "fullstack", "software"],
  html: ["css", "javascript", "frontend", "uiux"],
  css: ["html", "javascript", "frontend", "uiux"],
  git: ["devops", "software", "backend", "frontend"],
  sql: ["backend", "datascience", "data analytics"],
  angular: ["javascript", "typescript", "frontend"],

  // Profession relationships
  frontend: ["javascript", "react", "html", "css", "typescript", "next"],
  backend: ["node", "python", "java", "sql", "typescript"],
  fullstack: ["javascript", "react", "node", "python", "typescript", "next"],
  devops: ["git", "cloud", "backend"],
  datascience: ["python", "sql", "data analytics"],
  cloud: ["devops", "backend", "python"],
  mobile: ["react", "javascript", "java"],
  uiux: ["frontend", "html", "css", "react"],
  cybersecurity: ["backend", "cloud", "network"],
  software: ["javascript", "java", "python", "git"],
  sp: ["frontend", "javascript"],
  mulesoft: ["backend", "java"],
  "data analytics": ["python", "sql", "datascience"],
};

/**
 * Get related topics for a given category
 */
export function getRelatedTopics(
  category: string,
  limit: number = 6
): RelatedTopic[] {
  const normalizedCategory = category.toLowerCase();
  const relatedCategories = topicRelationships[normalizedCategory] || [];

  return relatedCategories.slice(0, limit).map((related) => {
    const isLanguage = [
      "javascript",
      "react",
      "typescript",
      "node",
      "next",
      "python",
      "java",
      "html",
      "css",
      "git",
      "sql",
      "angular",
    ].includes(related.toLowerCase());

    const capitalizedName = related.charAt(0).toUpperCase() + related.slice(1);
    const basePath = isLanguage ? "language-specific" : "by-profession";

    return {
      name: capitalizedName,
      url: `/interview/${basePath}/${related.toLowerCase()}`,
      description: `${capitalizedName} interview questions and answers`,
      category: isLanguage ? "language" : "profession",
    };
  });
}

/**
 * Get difficulty-based related links
 */
export function getDifficultyLinks(): RelatedTopic[] {
  return [
    {
      name: "Easy",
      url: "/interview/difficulty/easy",
      description: "Beginner-friendly interview questions",
      category: "difficulty",
    },
    {
      name: "Medium",
      url: "/interview/difficulty/medium",
      description: "Intermediate-level interview challenges",
      category: "difficulty",
    },
    {
      name: "Hard",
      url: "/interview/difficulty/hard",
      description: "Advanced interview questions for experts",
      category: "difficulty",
    },
  ];
}

/**
 * Get type-based related links
 */
export function getTypeLinks(): RelatedTopic[] {
  return [
    {
      name: "Technical",
      url: "/interview/type/technical",
      description: "Technical coding and programming questions",
      category: "type",
    },
    {
      name: "Behavioral",
      url: "/interview/type/behavioral",
      description: "Behavioral and situational interview questions",
      category: "type",
    },
  ];
}

/**
 * Generate comprehensive related links for a page
 * Combines topic relationships with difficulty and type links
 */
export function getComprehensiveLinks(params: {
  category: string;
  currentLevel?: string;
  currentType?: string;
}): {
  relatedTopics: RelatedTopic[];
  difficultyLevels: RelatedTopic[];
  questionTypes: RelatedTopic[];
} {
  const relatedTopics = getRelatedTopics(params.category, 6);
  const difficultyLevels = getDifficultyLinks().filter(
    (link) => link.name.toLowerCase() !== params.currentLevel?.toLowerCase()
  );
  const questionTypes = getTypeLinks().filter(
    (link) => link.name.toLowerCase() !== params.currentType?.toLowerCase()
  );

  return {
    relatedTopics,
    difficultyLevels,
    questionTypes,
  };
}

/**
 * Get breadcrumb items for a given path
 */
export function getBreadcrumbItems(params: {
  category: string;
  level?: string;
  type?: string;
  isLanguage?: boolean;
}): Array<{ name: string; url: string }> {
  const items = [
    { name: "Home", url: "https://devvlt.com" },
    { name: "Interview", url: "https://devvlt.com/interview" },
  ];

  const basePath = params.isLanguage ? "language-specific" : "by-profession";
  const baseLabel = params.isLanguage
    ? "Language-Specific"
    : "By Profession";

  items.push({
    name: baseLabel,
    url: `https://devvlt.com/interview/${basePath}`,
  });

  const capitalizedCategory =
    params.category.charAt(0).toUpperCase() + params.category.slice(1);
  items.push({
    name: capitalizedCategory,
    url: `https://devvlt.com/interview/${basePath}/${params.category.toLowerCase()}`,
  });

  if (params.level) {
    const capitalizedLevel =
      params.level.charAt(0).toUpperCase() + params.level.slice(1);
    items.push({
      name: capitalizedLevel,
      url: `https://devvlt.com/interview/${basePath}/${params.category.toLowerCase()}/${params.level}`,
    });
  }

  if (params.type) {
    const capitalizedType =
      params.type.charAt(0).toUpperCase() + params.type.slice(1);
    items.push({
      name: capitalizedType,
      url: `https://devvlt.com/interview/${basePath}/${params.category.toLowerCase()}/${params.type}`,
    });
  }

  return items;
}
