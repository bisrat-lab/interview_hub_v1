import { MetadataRoute } from "next";
import {
  DIFFICULTY_LEVELS,
  LANGUAGE_CATEGORIES,
  PROFESSION_CATEGORIES,
  QUESTION_TYPES,
  categoryBasePath,
} from "@/lib/seo/categories";
import { getQuestionStats, isIndexable, summarize } from "@/lib/seo/indexability";
import {
  categoryEntries,
  dedupeEntries,
  latestDate as latest,
  sitemapEntry as entry,
  type SitemapEntry as Entry,
} from "@/lib/seo/sitemapEntries";

export const revalidate = 3600; // Revalidate every hour

/**
 * Rules:
 * - Only canonical URLs on https://www.devvlt.com (no redirects, no noindex pages).
 * - Interview pages are listed only when they meet MIN_INDEXABLE_QUESTIONS,
 *   matching the robots meta each page emits. Category matching uses every
 *   stored value of the category (canonical + legacy, e.g. "Node.js").
 * - `lastModified` is the real latest question/post date. Static pages have
 *   no trustworthy date, so it is omitted rather than set to "now".
 * - `changeFrequency`/`priority` are ignored by Google and are not emitted.
 */

type DateLike = Date | string | number | null | undefined;
interface BlogSitemapRow {
  slug?: unknown;
  updatedAt?: DateLike;
  createdAt?: DateLike;
  date?: DateLike;
}

async function blogEntries(): Promise<{ entries: Entry[]; lastModified: Date | null }> {
  const { connectToDatabase } = await import("@/lib/mongoDb/mongoose");
  const { default: Blog } = await import("@/lib/models/blog.model");
  await connectToDatabase();
  const posts = await Blog.find({}, { slug: 1, updatedAt: 1, createdAt: 1, date: 1 }).lean<BlogSitemapRow[]>();

  let newest: Date | null = null;
  const entries = posts
    .filter((post) => typeof post.slug === "string" && post.slug.length > 0)
    .map((post) => {
      const modified = latest(
        post.updatedAt ? new Date(post.updatedAt) : null,
        post.createdAt ? new Date(post.createdAt) : null,
        post.date ? new Date(post.date) : null
      );
      newest = latest(newest, modified);
      return entry(`/blog/${post.slug}`, modified);
    });
  return { entries, lastModified: newest };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: Entry[] = [
    entry("/"),
    entry("/pricing"),
    entry("/code-challenge"),
    entry("/contact"),
    entry("/terms-conditions"),
    entry("/privacy-policy"),
    entry("/disclaimer"),
  ];

  try {
    const [stats, blog] = await Promise.all([getQuestionStats(), blogEntries()]);

    const languages = categoryEntries("language", LANGUAGE_CATEGORIES, stats.interview);
    const professions = categoryEntries("profession", PROFESSION_CATEGORIES, stats.profession);

    const difficultyHubs = DIFFICULTY_LEVELS.map((level) => ({
      level,
      ...summarize(stats.interview, (r) => r.level === level),
    }))
      .filter((s) => isIndexable(s.count))
      .map((s) => entry(`/interview/difficulty/${s.level}`, s.lastModified));

    const typeHubs = QUESTION_TYPES.map((type) => ({
      type,
      ...summarize(stats.interview, (r) => r.type === type),
    }))
      .filter((s) => isIndexable(s.count))
      .map((s) => entry(`/interview/type/${s.type}`, s.lastModified));

    const interviewLatest = latest(languages.lastModified, professions.lastModified);

    return dedupeEntries([
      ...staticPages,
      entry("/blog", blog.lastModified),
      entry("/interview", interviewLatest),
      entry(categoryBasePath("language"), languages.lastModified),
      entry(categoryBasePath("profession"), professions.lastModified),
      ...languages.entries,
      ...professions.entries,
      ...difficultyHubs,
      ...typeHubs,
      ...blog.entries,
    ]);
  } catch (error) {
    // At runtime, throwing keeps the last good ISR copy of the sitemap instead
    // of replacing it with a truncated one. During `next build` a transient DB
    // outage must not fail the deploy, so emit only the static pages and hubs.
    if (process.env.NEXT_PHASE !== "phase-production-build") throw error;
    console.error("Sitemap: question/blog data unavailable at build time:", error);
    return [
      ...staticPages,
      entry("/blog"),
      entry("/interview"),
      entry(categoryBasePath("language")),
      entry(categoryBasePath("profession")),
    ];
  }
}
