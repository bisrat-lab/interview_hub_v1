import { Metadata } from "next";
import { absoluteUrl, DEFAULT_OG_IMAGE } from "@/lib/seo/site";
import {
  capitalize,
  categoryPath,
  filterLabel,
  type InterviewCategory,
} from "@/lib/seo/categories";
import { robotsForCount } from "@/lib/seo/indexability";

// Titles must not contain the brand: app/layout.tsx applies "%s | DevVlt".

interface MetadataParams {
  category: InterviewCategory;
  level?: string;
  type?: string;
  questionCount?: number;
  isLanguage?: boolean;
  /** Questions on this page whose quick answer guests can read (SEO Phase 2A pilot). */
  quickAnswerPreviewCount?: number;
}

/**
 * Metadata for /interview/<language-specific|by-profession>/<category>/<filter>
 */
export function generateInterviewMetadata(params: MetadataParams): Metadata {
  const { category, level, type, questionCount = 0, isLanguage = true, quickAnswerPreviewCount = 0 } = params;
  const kind = isLanguage ? "language" : "profession";
  const name = category.name;
  const levelLabel = level ? filterLabel(kind, level) : null;
  const typeLabel = type ? capitalize(type) : null;

  const title = [
    questionCount > 0 ? `${questionCount}+` : null,
    levelLabel,
    name,
    typeLabel,
    "Interview Questions",
  ]
    .filter(Boolean)
    .join(" ");

  const description = [
    `Master your ${name} interview with`,
    questionCount > 0 ? `${questionCount}+` : "curated",
    levelLabel ? levelLabel.toLowerCase() : null,
    typeLabel ? typeLabel.toLowerCase() : "technical",
    `interview questions.`,
    // Pilot pages say exactly what a guest can read without an account.
    quickAnswerPreviewCount > 0
      ? `Read ${quickAnswerPreviewCount} quick answers free; full explanations and code examples with a free account.`
      : "Get detailed answers, code examples, and expert explanations.",
  ]
    .filter(Boolean)
    .join(" ");

  const keywordBase = name.toLowerCase();
  const keywords = [
    `${keywordBase} interview questions`,
    `${keywordBase} interview prep`,
    level ? `${level} ${keywordBase} questions` : null,
    type ? `${type} ${keywordBase} interview` : null,
    `${keywordBase} interview answers`,
    "tech interview preparation",
  ]
    .filter(Boolean)
    .join(", ");

  const canonical = absoluteUrl(categoryPath(kind, category.slug, level ?? type));

  const ogTitle = [levelLabel, name, typeLabel, "Interview Questions"].filter(Boolean).join(" ");

  return {
    title,
    description,
    keywords,
    openGraph: {
      title: ogTitle,
      description,
      url: canonical,
      type: "website",
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: `${name} Interview Prep` }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: DEFAULT_OG_IMAGE,
    },
    alternates: { canonical },
    robots: robotsForCount(questionCount),
  };
}

/**
 * Metadata for /interview/difficulty/<level>
 */
export function generateDifficultyMetadata(level: string, questionCount: number): Metadata {
  const label = capitalize(level);
  const canonical = absoluteUrl(`/interview/difficulty/${level}`);

  return {
    title: `${label} Interview Questions Across All Topics`,
    description: `Practice ${level} difficulty interview questions across all programming languages and technologies. Perfect for beginners and experienced developers preparing for technical interviews.`,
    keywords: `${level} interview questions, ${level} coding questions, ${level} programming interview, tech interview prep, coding practice`,
    openGraph: {
      title: `${label} Interview Questions Collection`,
      description: `Comprehensive ${level} interview questions across all tech topics`,
      url: canonical,
      type: "website",
      siteName: "DevVlt",
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "DevVlt" }],
    },
    twitter: {
      images: [DEFAULT_OG_IMAGE],
      card: "summary_large_image",
      title: `${label} Interview Questions`,
      description: `${label} coding interview prep across all topics`,
    },
    alternates: { canonical },
    robots: robotsForCount(questionCount),
  };
}

/**
 * Metadata for /interview/type/<type>
 */
export function generateTypeMetadata(type: string, questionCount: number): Metadata {
  const label = capitalize(type);
  const canonical = absoluteUrl(`/interview/type/${type}`);

  return {
    title: `${label} Interview Questions: Complete Guide`,
    description: `Master ${type} interview questions with detailed answers and examples. Comprehensive collection of ${type} questions across all programming languages and roles.`,
    keywords: `${type} interview questions, ${type} interview prep, ${type} coding questions, interview preparation`,
    openGraph: {
      title: `${label} Interview Questions Guide`,
      description: `Complete ${type} interview question collection`,
      url: canonical,
      type: "website",
      siteName: "DevVlt",
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "DevVlt" }],
    },
    twitter: {
      images: [DEFAULT_OG_IMAGE],
      card: "summary_large_image",
      title: `${label} Interview Questions`,
      description: `Comprehensive ${type} interview prep guide`,
    },
    alternates: { canonical },
    robots: robotsForCount(questionCount),
  };
}

/**
 * Metadata for the category hubs /interview/<language-specific|by-profession>/<category>
 */
export function generateCategoryHubMetadata(params: {
  category: InterviewCategory;
  isLanguage: boolean;
  questionCount: number;
}): Metadata {
  const { category, isLanguage, questionCount } = params;
  const kind = isLanguage ? "language" : "profession";
  const name = category.name;
  const canonical = absoluteUrl(categoryPath(kind, category.slug));
  const description = category.seoDescription ?? (isLanguage
    ? `Master ${name} interview questions with DevVlt’s coding prep tools.`
    : `Prepare for ${name} interviews with curated questions on DevVlt.`);

  return {
    title: `${name} Interview Questions`,
    description,
    keywords: `${name} interview, ${name} interview questions, tech interview prep, developer interview`,
    openGraph: {
      title: `${name} Interview Prep`,
      description,
      url: canonical,
      type: "website",
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: `${name} Interview Prep` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${name} Interview Questions`,
      description,
      images: DEFAULT_OG_IMAGE,
    },
    alternates: { canonical },
    robots: robotsForCount(questionCount),
  };
}
