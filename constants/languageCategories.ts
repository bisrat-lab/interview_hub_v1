/**
 * Language / technology registry: the ONE place to add a technology.
 *
 * Everything else is derived from this array:
 * - routes, 404s and 308 redirects   (lib/seo/categories.ts -> LANGUAGE_CATEGORIES)
 * - static params, sitemap, metadata, canonical URLs, breakdown cards
 * - MongoDB query for the category page (lib/data/questionQuery.ts)
 * - landing-page technology list     (constants/index.ts -> `tech`)
 * - /interview/language-specific grid (components/InterviewCard.tsx)
 *
 * Pure data, no imports: safe to use from server, client and unit tests.
 * See docs/ADDING_LANGUAGE_QUESTIONS.md.
 */
export interface LanguageConfig {
  /** URL segment: /interview/language-specific/<slug>. Lowercase, hyphenated. Never change once live. */
  slug: string;
  /** Display name for titles, H1s, breadcrumbs and SEO metadata. */
  name: string;
  /**
   * The `category` value stored in MongoDB (`interviewquestions`).
   * Matched case-insensitively but otherwise exactly ("Next" does not match "Next.js").
   */
  dbCategory: string;
  /** Other stored `category` values that should also appear on this page (e.g. old imports). */
  legacyDbValues?: string[];
  /** Extra URL segments that 308-redirect to `slug` (case/space variants are handled automatically). */
  aliases?: string[];
  /** Icon path under /public. */
  icon: string;
  /** Short description (landing cards). */
  description: string;
  /** One-line blurb for the landing "Explore by technology" section. Falls back to `description`. */
  blurb?: string;
  /** Longer description for the /interview/language-specific grid. Falls back to `description`. */
  cardDescription?: string;
  /** Overrides the default meta description of the category page. */
  seoDescription?: string;
  /** Show on the landing page / auth-page counts. Default true. Registry order is the landing order. */
  showOnLanding?: boolean;
  /** Show in the /interview/language-specific grid. Default true. */
  showInBrowse?: boolean;
  /** Decorative numbers shown on cards. */
  likes?: number;
  views?: number;
}

export const LANGUAGE_REGISTRY: LanguageConfig[] = [
  {
    slug: "html",
    name: "HTML",
    dbCategory: "HTML",
    icon: "/icons/tech/html.svg",
    description: "Master HTML interview questions with real-world examples.",
    blurb: "Semantics, forms, and accessibility.",
    cardDescription:
      "Crush your HTML interviews! Practice 120+ questions with detailed answers and real-world code examples to master web development fundamentals.",
    likes: 150,
    views: 1000,
  },
  {
    slug: "css",
    name: "CSS",
    dbCategory: "CSS",
    icon: "/icons/tech/css.svg",
    description: "Practice CSS interview questions tailored to your skill level.",
    blurb: "Layout, Flexbox, and Grid.",
    cardDescription:
      "Ace your CSS interviews! Explore 95+ questions with solutions and practical code snippets to level up your styling skills.",
    likes: 130,
    views: 800,
  },
  {
    slug: "javascript",
    name: "JavaScript",
    dbCategory: "Javascript",
    icon: "/icons/tech/javascript.svg",
    description: "Learn JavaScript concepts with practical examples.",
    blurb: "Closures, promises, and the event loop.",
    cardDescription:
      "Dominate JavaScript interviews! Solve 200+ questions with expert answers and code examples to sharpen your coding skills.",
    likes: 300,
    views: 1500,
  },
  {
    slug: "typescript",
    name: "TypeScript",
    dbCategory: "TypeScript",
    icon: "/icons/tech/typescript.svg",
    description: "Practice TypeScript interview questions on types, generics and type safety.",
    blurb: "Types, generics, and narrowing.",
    cardDescription:
      "Master TypeScript interviews! Tackle 40+ questions with clear answers and practical code samples to showcase your type safety expertise.",
    likes: 200,
    views: 1100,
  },
  {
    slug: "react",
    name: "React",
    dbCategory: "React",
    icon: "/icons/tech/react.svg",
    description: "Ace React interviews with hands-on practice questions.",
    blurb: "Hooks, state, and rendering.",
    cardDescription:
      "Excel in React interviews! Practice 180+ questions with detailed explanations and hands-on code examples to build dynamic UIs.",
    likes: 250,
    views: 1200,
  },
  {
    slug: "next",
    name: "Next.js",
    dbCategory: "Next.js",
    // Earlier spelling, kept so any question saved as "Next" still shows.
    legacyDbValues: ["Next"],
    aliases: ["next.js", "nextjs"],
    icon: "/icons/tech/nextjs.svg",
    description: "Ace Next.js interviews with hands-on practice questions.",
    blurb: "App Router, rendering, and caching.",
    cardDescription:
      "Stand out in Next.js interviews! Solve 180+ questions with in-depth answers and real-world code examples to build fast, scalable apps.",
    likes: 250,
    views: 1100,
  },
  {
    slug: "node",
    name: "Node.js",
    dbCategory: "Node",
    // Audit 2026-11-12: questions stored as "Node.js".
    legacyDbValues: ["Node.js"],
    aliases: ["node.js", "nodejs"],
    icon: "/icons/tech/node.svg",
    description: "Ace Node.js interviews with hands-on practice questions.",
    blurb: "The runtime, streams, and APIs.",
    cardDescription:
      "Conquer Node.js interviews! Practice 180+ questions with detailed solutions and code snippets to ace backend development.",
    likes: 250,
    views: 950,
  },
  {
    slug: "python",
    name: "Python",
    dbCategory: "Python",
    icon: "/icons/tech/python.svg",
    description: "Ace Python interviews with hands-on practice questions.",
    blurb: "OOP, functions, and data structures.",
    cardDescription:
      "Excel in Python interviews! Solve 105+ questions with expert answers and practical code examples to showcase your coding prowess.",
    likes: 2500,
    views: 1300,
  },
  {
    slug: "java",
    name: "Java",
    dbCategory: "Java",
    icon: "/icons/tech/java.svg",
    description: "Ace Java interviews with hands-on practice questions.",
    blurb: "OOP, collections, and the JVM.",
    cardDescription:
      "Master Java interviews! Tackle 180+ questions with clear answers and practical code samples to showcase your programming expertise.",
    likes: 250,
    views: 900,
  },
  {
    slug: "sql",
    name: "SQL",
    dbCategory: "SQL",
    icon: "/icons/tech/sql.svg",
    description: "Ace SQL interviews with hands-on practice questions.",
    blurb: "Joins, queries, and indexes.",
    cardDescription:
      "Ace SQL interviews! Solve 60+ questions with detailed answers and real-world examples to master database querying and management.",
    likes: 1500,
    views: 1300,
  },
  {
    slug: "git",
    name: "Git",
    dbCategory: "git",
    icon: "/icons/tech/git.svg",
    description: "Ace Git interviews with hands-on practice questions.",
    blurb: "Branching, merging, and rebasing.",
    cardDescription:
      "Master Git interviews! Solve 60+ questions with clear answers and practical examples to demonstrate your version control expertise.",
    likes: 1500,
    views: 700,
  },
  {
    slug: "angular",
    name: "Angular",
    dbCategory: "Angular",
    icon: "/icons/tech/angular.svg",
    description: "Ace Angular interviews with hands-on practice questions.",
    blurb: "Components, DI, and RxJS.",
    cardDescription:
      "Ace Angular interviews! Practice 105+ questions with detailed explanations and real-world code examples to build robust applications.",
    likes: 3500,
    views: 1400,
  },
  {
    slug: "data-analytics",
    name: "Data Analytics",
    dbCategory: "Data Analytics",
    icon: "/icons/profession/data-analytics.svg",
    description: "Ace Data Analytics interviews with hands-on practice questions.",
    blurb: "Data analysis concepts, tools, and reasoning.",
    // Not a technology: hidden from the homepage grid and the browse grid.
    // The route stays live; nothing in MongoDB is moved or deleted.
    showOnLanding: false,
    showInBrowse: false,
    likes: 250,
    views: 2345,
  },
];

/** Every stored `category` value for a registry entry, canonical first. */
export function languageDbValues(config: LanguageConfig): string[] {
  return [config.dbCategory, ...(config.legacyDbValues ?? [])];
}
