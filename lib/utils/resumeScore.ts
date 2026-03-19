import { ISkillGap } from "../models/jobPrep.model";

/**
 * Calculate resume strength score based on skill gaps and weaknesses
 * @param skillGaps - Array of skill gaps with weakness information
 * @returns Score from 0-100 and rating
 */
export function calculateResumeScore(skillGaps: ISkillGap[]): {
  score: number;
  rating: "excellent" | "good" | "fair" | "needs-improvement";
  color: string;
  description: string;
} {
  // Start with perfect score of 100
  let score = 100;

  // Deduction points based on severity
  const severityPenalty = {
    critical: 15,
    moderate: 8,
    minor: 3,
  };

  // Count weaknesses by type
  const weaknessCounts = {
    keyword: 0,
    formatting: 0,
    experience: 0,
    ats: 0,
  };

  // Process each skill gap
  skillGaps.forEach((gap) => {
    // Deduct points based on status and severity
    if (gap.status === "missing" || gap.status === "weak") {
      // Apply severity penalty if available
      if (gap.severity) {
        score -= severityPenalty[gap.severity];
      } else {
        // Default penalty if no severity specified
        if (gap.status === "missing") {
          score -= 10;
        } else if (gap.status === "weak") {
          score -= 5;
        }
      }

      // Track weakness type counts
      if (gap.weaknessType) {
        weaknessCounts[gap.weaknessType]++;
      }
    }
  });

  // Ensure score doesn't go below 0
  score = Math.max(0, score);

  // Round to nearest integer
  score = Math.round(score);

  // Determine rating based on score
  let rating: "excellent" | "good" | "fair" | "needs-improvement";
  let color: string;
  let description: string;

  if (score >= 85) {
    rating = "excellent";
    color = "green";
    description =
      "Your resume is well-optimized for this job! Minor tweaks could make it even better.";
  } else if (score >= 70) {
    rating = "good";
    color = "blue";
    description =
      "Your resume is solid with some room for improvement. Focus on the critical issues first.";
  } else if (score >= 50) {
    rating = "fair";
    color = "yellow";
    description =
      "Your resume needs work to stand out. Address the critical and moderate issues to improve your chances.";
  } else {
    rating = "needs-improvement";
    color = "red";
    description =
      "Your resume has significant gaps. Prioritize critical issues and consider a major revision.";
  }

  return {
    score,
    rating,
    color,
    description,
  };
}

/**
 * Get color class for severity badge
 * @param severity - The severity level
 * @returns Tailwind color classes
 */
export function getSeverityColor(
  severity?: "critical" | "moderate" | "minor"
): string {
  switch (severity) {
    case "critical":
      return "bg-red-100 text-red-700 border-red-300 dark:bg-red-950 dark:text-red-400 dark:border-red-800";
    case "moderate":
      return "bg-yellow-100 text-yellow-700 border-yellow-300 dark:bg-yellow-950 dark:text-yellow-400 dark:border-yellow-800";
    case "minor":
      return "bg-blue-100 text-blue-700 border-blue-300 dark:bg-blue-950 dark:text-blue-400 dark:border-blue-800";
    default:
      return "bg-gray-100 text-gray-700 border-gray-300 dark:bg-gray-950 dark:text-gray-400 dark:border-gray-800";
  }
}

/**
 * Get icon for weakness type
 * @param weaknessType - The type of weakness
 * @returns Emoji icon
 */
export function getWeaknessIcon(
  weaknessType?: "keyword" | "formatting" | "experience" | "ats"
): string {
  switch (weaknessType) {
    case "keyword":
      return "🔑"; // Missing keywords
    case "formatting":
      return "📝"; // Formatting issues
    case "experience":
      return "📊"; // Experience gaps
    case "ats":
      return "🤖"; // ATS optimization
    default:
      return "⚠️"; // Generic warning
  }
}

/**
 * Get human-readable label for weakness type
 * @param weaknessType - The type of weakness
 * @returns Label string
 */
export function getWeaknessLabel(
  weaknessType?: "keyword" | "formatting" | "experience" | "ats"
): string {
  switch (weaknessType) {
    case "keyword":
      return "Missing Keywords";
    case "formatting":
      return "Formatting Issue";
    case "experience":
      return "Experience Gap";
    case "ats":
      return "ATS Optimization";
    default:
      return "General";
  }
}

/**
 * Group skill gaps by weakness type
 * @param skillGaps - Array of skill gaps
 * @returns Skill gaps grouped by weakness type
 */
export function groupByWeaknessType(skillGaps: ISkillGap[]): {
  keyword: ISkillGap[];
  formatting: ISkillGap[];
  experience: ISkillGap[];
  ats: ISkillGap[];
  general: ISkillGap[];
} {
  return {
    keyword: skillGaps.filter((gap) => gap.weaknessType === "keyword"),
    formatting: skillGaps.filter((gap) => gap.weaknessType === "formatting"),
    experience: skillGaps.filter((gap) => gap.weaknessType === "experience"),
    ats: skillGaps.filter((gap) => gap.weaknessType === "ats"),
    general: skillGaps.filter((gap) => !gap.weaknessType),
  };
}
