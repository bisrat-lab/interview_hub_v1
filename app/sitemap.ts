import { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo/site";
import {
  DIFFICULTY_LEVELS,
  EXPERIENCE_LEVELS,
  LANGUAGE_CATEGORIES,
  PROFESSION_CATEGORIES,
  QUESTION_TYPES,
  categoryBasePath,
  categoryPath,
  type CategoryKind,
  type InterviewCategory,
} from "@/lib/seo/categories";
import {
  getQuestionStats,
  isIndexable,
  summarize,
  type QuestionStatRow,
} from "@/lib/seo/indexability";

export const revalidate = 3600; // Revalidate every hour

type Entry = MetadataRoute.Sitemap[number];

/**
 * Rules:
 * - Only canonical URLs on https://www.devvlt.com (no redirects, no noindex pages).
 * - Interview pages are listed only when they meet MIN_INDEXABLE_QUESTIONS,
 *   matching the robots meta each page emits.
 * - `lastModified` is the real latest question/post date. Static pages have
 *   no trustworthy date, so it is omitted rather than set to "now".
 * - `changeFrequency`/`priority` are ignored by Google and are not emitted.
 */
function entry(path: string, lastModified?: Date | null): Entry {
  return lastModified ? { url: absoluteUrl(path), lastModified } : { url: absoluteUrl(path) };
}

function latest(...dates: Array<Date | null | undefined>): Date | null {
  let result: Date | null = null;
  for (const d of dates) {
    if (d && !isNaN(d.getTime()) && (!result || d > result)) result = d;
  }
  return result;
}

function categoryEntries(
  kind: CategoryKind,
  categories: InterviewCategory[],
  rows: QuestionStatRow[]
): { entries: Entry[]; lastModified: Date | null } {
  const levels: readonly string[] = kind === "language" ? DIFFICULTY_LEVELS : EXPERIENCE_LEVELS;
  const entries: Entry[] = [];
  let sectionLatest: Date | null = null;

  for (const category of categories) {
    const db = category.dbCategory.toLowerCase();
    const inCategory = (row: QuestionStatRow) => row.category === db;

    const hub = summarize(rows, inCategory);
    if (!isIndexable(hub.count)) continue; // filters are subsets, so they are empty too
    entries.push(entry(categoryPath(kind, category.slug), hub.lastModified));
    sectionLatest = latest(sectionLatest, hub.lastModified);

    for (const level of levels) {
      const s = summarize(rows, (r) => inCategory(r) && r.level === level);
      if (isIndexable(s.count)) entries.push(entry(categoryPath(kind, category.slug, level), s.lastModified));
    }
    for (const type of QUESTION_TYPES) {
      const s = summarize(rows, (r) => inCategory(r) && r.type === type);
      if (isIndexable(s.count)) entries.push(entry(categoryPath(kind, category.slug, type), s.lastModified));
    }
  }

  return { entries, lastModified: sectionLatest };
}

async function blogEntries(): Promise<{ entries: Entry[]; lastModified: Date | null }> {
  const { connectToDatabase } = await import("@/lib/mongoDb/mongoose");
  const { default: Blog } = await import("@/lib/models/blog.model");
  await connectToDatabase();
  const posts: any[] = await Blog.find({}, { slug: 1, updatedAt: 1, createdAt: 1, date: 1 }).lean();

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

    return [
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
    ];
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
