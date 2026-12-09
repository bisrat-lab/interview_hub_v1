import { taxonomyKey } from "@/lib/interview/taxonomy";

/**
 * Hub -> level page links (SEO Phase 2C-1). Pure: counts questions per level
 * and how many of them are guest quick-answer previews, so a category hub can
 * point to the level pages that render those previews server-side.
 */
export interface LevelLinkData {
  level: string;
  href: string;
  count: number;
  freeQuickAnswers: number;
}

export function buildCategoryLevelLinks(
  questions: ReadonlyArray<{ _id?: unknown; level?: unknown }>,
  previews: ReadonlyMap<string, string>,
  basePath: string,
  levels: readonly string[]
): LevelLinkData[] {
  return levels.map((level) => {
    const atLevel = questions.filter((q) => taxonomyKey(q.level) === level);
    return {
      level,
      href: `${basePath}/${level}`,
      count: atLevel.length,
      freeQuickAnswers: atLevel.filter((q) => q._id != null && previews.has(String(q._id))).length,
    };
  });
}
