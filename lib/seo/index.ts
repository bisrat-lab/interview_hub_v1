/**
 * SEO Utilities Index
 * Central export for all SEO-related functions
 */

export {
  generateInterviewMetadata,
  generateDifficultyMetadata,
  generateTypeMetadata,
} from "./metadata-generator";

export {
  generateFAQSchema,
  generateBreadcrumbSchema,
  generateOrganizationSchema,
  generateWebSiteSchema,
  generateItemListSchema,
  generateArticleSchema,
  generateJSONLD,
} from "./structured-data";

export {
  getRelatedTopics,
  getDifficultyLinks,
  getTypeLinks,
  getComprehensiveLinks,
  getBreadcrumbItems,
  type RelatedTopic,
} from "./internal-links";

export {
  generateIntroduction,
  generateWhyMatters,
  generatePreparationTips,
  generateCommonTopics,
  generatePageSummary,
} from "./seo-content";
