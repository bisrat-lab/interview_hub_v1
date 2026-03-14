import { Metadata } from "next";

interface MetadataParams {
  category: string;
  level?: string;
  type?: string;
  questionCount?: number;
  isLanguage?: boolean;
}

/**
 * Generate SEO-optimized metadata for interview question pages
 */
export function generateInterviewMetadata(params: MetadataParams): Metadata {
  const {
    category,
    level,
    type,
    questionCount = 0,
    isLanguage = true,
  } = params;

  const capitalizedCategory =
    category.charAt(0).toUpperCase() + category.slice(1);
  const capitalizedLevel = level
    ? level.charAt(0).toUpperCase() + level.slice(1)
    : null;
  const capitalizedType = type
    ? type.charAt(0).toUpperCase() + type.slice(1)
    : null;

  // Build title components
  const titleComponents = [
    questionCount > 0 ? `${questionCount}+` : "Top",
    capitalizedLevel,
    capitalizedCategory,
    capitalizedType,
    "Interview Questions",
    questionCount > 0 ? "" : "& Answers",
    "(2025)",
  ].filter(Boolean);

  const title = titleComponents.join(" ");

  // Build description
  const descriptionParts = [
    `Master your ${capitalizedCategory} interview with`,
    questionCount > 0 ? `${questionCount}+` : "comprehensive",
    capitalizedLevel ? capitalizedLevel.toLowerCase() : null,
    capitalizedType ? capitalizedType.toLowerCase() : "technical",
    `interview questions.`,
    "Get detailed answers, code examples, and expert explanations.",
    "Ace your next tech interview!",
  ].filter(Boolean);

  const description = descriptionParts.join(" ");

  // Build keywords
  const keywords = [
    `${category} interview questions`,
    `${category} interview prep`,
    `${category} coding interview`,
    level ? `${level} ${category} questions` : null,
    type ? `${type} ${category} interview` : null,
    `${category} interview answers`,
    `${category} technical interview`,
    isLanguage
      ? `${category} programming questions`
      : `${category} developer interview`,
    "tech interview preparation",
    "coding interview practice",
  ]
    .filter(Boolean)
    .join(", ");

  // Build canonical URL
  const pathParts = [
    "/interview",
    isLanguage ? "language-specific" : "by-profession",
    category.toLowerCase(),
    level,
    type,
  ].filter(Boolean);

  const canonical = `https://devvlt.com${pathParts.join("/")}`;

  // Build OG title (shorter for social sharing)
  const ogTitle = [
    capitalizedLevel,
    capitalizedCategory,
    "Interview Questions",
    questionCount > 0 ? `(${questionCount}+)` : null,
  ]
    .filter(Boolean)
    .join(" ");

  return {
    title,
    description,
    keywords,
    openGraph: {
      title: ogTitle,
      description,
      url: canonical,
      type: "website",
      images: [
        {
          url: `https://devvlt.com/images/og-${isLanguage ? "language" : "profession"}-specific.jpg`,
          width: 1200,
          height: 630,
          alt: `${capitalizedCategory} Interview Prep`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: `https://devvlt.com/images/og-${isLanguage ? "language" : "profession"}-specific.jpg`,
    },
    alternates: {
      canonical,
    },
    robots: "index, follow",
  };
}

/**
 * Generate metadata for difficulty-based hub pages
 */
export function generateDifficultyMetadata(level: string): Metadata {
  const capitalizedLevel = level.charAt(0).toUpperCase() + level.slice(1);

  return {
    title: `${capitalizedLevel} Interview Questions - All Topics (2025)`,
    description: `Practice ${level} difficulty interview questions across all programming languages and technologies. Perfect for beginners and experienced developers preparing for technical interviews.`,
    keywords: `${level} interview questions, ${level} coding questions, ${level} programming interview, tech interview prep, coding practice`,
    openGraph: {
      title: `${capitalizedLevel} Interview Questions Collection`,
      description: `Comprehensive ${level} interview questions across all tech topics`,
      url: `https://devvlt.com/interview/difficulty/${level}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${capitalizedLevel} Interview Questions`,
      description: `${capitalizedLevel} coding interview prep across all topics`,
    },
    alternates: {
      canonical: `https://devvlt.com/interview/difficulty/${level}`,
    },
    robots: "index, follow",
  };
}

/**
 * Generate metadata for question type hub pages
 */
export function generateTypeMetadata(type: string): Metadata {
  const capitalizedType = type.charAt(0).toUpperCase() + type.slice(1);

  return {
    title: `${capitalizedType} Interview Questions - Complete Guide (2025)`,
    description: `Master ${type} interview questions with detailed answers and examples. Comprehensive collection of ${type} questions across all programming languages and roles.`,
    keywords: `${type} interview questions, ${type} interview prep, ${type} coding questions, interview preparation`,
    openGraph: {
      title: `${capitalizedType} Interview Questions Guide`,
      description: `Complete ${type} interview question collection`,
      url: `https://devvlt.com/interview/type/${type}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${capitalizedType} Interview Questions`,
      description: `Comprehensive ${type} interview prep guide`,
    },
    alternates: {
      canonical: `https://devvlt.com/interview/type/${type}`,
    },
    robots: "index, follow",
  };
}
