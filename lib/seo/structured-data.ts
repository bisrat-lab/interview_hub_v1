import { getStructuredDataAnswer } from "@/lib/interview/questionContent";
import { SITE_URL } from "@/lib/seo/site";
import { serializeJsonLd } from "@/lib/seo/jsonLd";

/**
 * Logo for Organization / publisher markup. app/apple-icon.png (180x180,
 * square PNG) meets Google's 112x112 minimum; icon.png is only 96x96 and
 * /logo.png does not exist (404).
 */
export const SITE_LOGO_URL = `${SITE_URL}/apple-icon.png`;

interface Question {
  _id: string;
  question: string;
  answer: string;
  quickAnswer?: string;
  category: string;
  level: string;
  type: string;
}

/**
 * Generate FAQ Schema (JSON-LD) for interview questions
 * This helps Google show rich snippets in search results
 */
export function generateFAQSchema(questions: Question[]) {
  // Limit to top 10 questions for schema (Google recommendation)
  const limitedQuestions = questions.slice(0, 10);

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: limitedQuestions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        // Matches the first visible answer section: quickAnswer when present,
        // otherwise the legacy answer (unchanged output for legacy documents).
        text: getStructuredDataAnswer(q),
      },
    })),
  };
}

/**
 * Generate Breadcrumb Schema (JSON-LD)
 */
export function generateBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Generate Organization Schema for homepage
 */
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "DevVlt",
    alternateName: "Developer Vault",
    url: "https://www.devvlt.com",
    logo: SITE_LOGO_URL,
    description:
      "Developer interview preparation: master technical interviews with comprehensive question banks, code challenges, and expert resources.",
    sameAs: [
      // Add your social media profiles here when available
      // "https://twitter.com/devvlt",
      // "https://linkedin.com/company/devvlt",
    ],
  };
}

/**
 * Generate WebSite Schema.
 * No SearchAction: no route reads a search query from the URL
 * (/interview?search= ignores the parameter), so the action was invalid.
 * Re-add it only together with a URL-driven search page.
 */
export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "DevVlt",
    url: "https://www.devvlt.com",
    description: "Master technical interviews with DevVlt's comprehensive question vault",
  };
}

/**
 * Generate ItemList Schema for question collections
 */
export function generateItemListSchema(
  questions: Question[],
  listName: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: listName,
    numberOfItems: questions.length,
    itemListElement: questions.slice(0, 20).map((q, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Question",
        name: q.question,
        text: q.answer,
      },
    })),
  };
}

/**
 * Generate Article Schema for blog posts
 */
export function generateArticleSchema(article: {
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
  image: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    author: {
      "@type": "Person",
      name: article.authorName,
    },
    publisher: {
      "@type": "Organization",
      name: "DevVlt",
      logo: {
        "@type": "ImageObject",
        url: SITE_LOGO_URL,
      },
    },
    image: article.image,
    url: article.url,
  };
}

/**
 * Helper function to inject JSON-LD script tag
 * Use this in your page components
 */
export function generateJSONLD(schema: Record<string, unknown>) {
  return {
    __html: serializeJsonLd(schema),
  };
}
