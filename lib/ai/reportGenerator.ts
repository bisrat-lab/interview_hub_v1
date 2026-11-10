// Server-only module (NOT a server action): it is called from authenticated
// API route handlers. Keeping it out of "use server" ensures none of these
// functions can be invoked directly from the browser.
import "server-only";

import { getAuthorizedUser, isValidObjectId } from "@/lib/auth/guards";
import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import InterviewReport, {
  IScoreBreakdown,
  ICategoryScore,
  IPerformanceDataPoint,
} from "@/lib/models/interviewReport.model";
import AnswerEvaluation from "@/lib/models/answerEvaluation.model";
import InterviewSession from "@/lib/models/interviewSession.model";
import { generateStructuredContentWithRetry, sanitizeForSerialization } from "./openaiService";

/**
 * Generate comprehensive final report for interview session
 * @param sessionId - Session ID
 * @returns Complete interview report with analytics
 */
const REPORT_NOT_FOUND = {
  success: false as const,
  message: "Report not found. Generate the report first.",
};

/**
 * Resolve the signed-in user's MongoDB id from the verified session.
 * Never accept a user id from the client.
 */
async function getViewerMongoId(): Promise<string | null> {
  const user = await getAuthorizedUser();
  return user?.userMongoId && isValidObjectId(user.userMongoId) ? user.userMongoId : null;
}

export async function generateFinalReport(sessionId: string) {
  try {
    const viewerId = await getViewerMongoId();
    if (!viewerId) {
      return { success: false, message: "You must be signed in to generate a report." };
    }
    if (!isValidObjectId(sessionId)) {
      return { success: false, message: "Session not found." };
    }

    await connectToDatabase();

    // Ownership check before reading or generating anything: the session must
    // belong to the signed-in user. Unauthorized callers get "not found" so
    // the existence of other users' sessions is not revealed.
    const ownsSession = await InterviewSession.exists({ _id: sessionId, userId: viewerId });
    if (!ownsSession) {
      return { success: false, message: "Session not found." };
    }

    // Check if report already exists
    const existingReport = await InterviewReport.findOne({ sessionId });
    if (existingReport) {
      return sanitizeForSerialization({
        success: true,
        message: "Report already exists.",
        data: existingReport,
      });
    }

    // Get session details
    const session = await InterviewSession.findById(sessionId).lean();
    if (!session || Array.isArray(session)) {
      return {
        success: false,
        message: "Session not found.",
      };
    }

    // Get all evaluations
    const evaluations = await AnswerEvaluation.find({ sessionId })
      .sort({ evaluatedAt: 1 })
      .lean();

    if (evaluations.length === 0) {
      return {
        success: false,
        message: "No evaluations found. Complete at least one question before generating report.",
      };
    }

    // Calculate overall score (weighted average)
    const totalScore = evaluations.reduce((sum, e) => sum + e.evaluation.score, 0);
    const overallScore = Math.round(totalScore / evaluations.length);

    // Calculate score breakdown by dimension
    const breakdown = calculateScoreBreakdown(evaluations, session.interviewType);

    // Group evaluations by category
    const categoryScores = calculateCategoryScores(evaluations);

    // Build performance timeline
    const performanceTimeline: IPerformanceDataPoint[] = evaluations.map((e, idx) => ({
      questionIndex: idx + 1,
      score: e.evaluation.score,
      difficulty: e.questionDifficulty,
      category: e.questionCategory,
      timestamp: e.evaluatedAt,
    }));

    // Aggregate strengths and weaknesses
    const allStrengths = evaluations.flatMap((e) => e.evaluation.strengths);
    const allWeaknesses = evaluations.flatMap((e) => e.evaluation.weaknesses);

    // Get top 5 most mentioned strengths/weaknesses
    const topStrengths = getTopItems(allStrengths, 5);
    const topWeaknesses = getTopItems(allWeaknesses, 5);

    // Identify top performing and weak areas
    const topPerformingAreas = categoryScores
      .filter((c) => c.score >= 80)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((c) => c.category);

    const areasForImprovement = categoryScores
      .filter((c) => c.score < 70)
      .sort((a, b) => a.score - b.score)
      .slice(0, 3)
      .map((c) => c.category);

    // Generate AI-powered recommendations
    const recommendations = await generateRecommendations({
      session,
      evaluations,
      overallScore,
      topWeaknesses,
      areasForImprovement,
    });

    // Calculate interview summary
    const interviewSummary = {
      totalQuestions: evaluations.length,
      questionsAnswered: evaluations.length,
      averageScore: overallScore,
      averageResponseTime: Math.round(
        evaluations.reduce((sum, e) => sum + e.responseTime, 0) / evaluations.length
      ),
      difficultyDistribution: {
        easy: evaluations.filter((e) => e.questionDifficulty === "easy").length,
        medium: evaluations.filter((e) => e.questionDifficulty === "medium").length,
        hard: evaluations.filter((e) => e.questionDifficulty === "hard").length,
      },
    };

    // Create report
    const report = new InterviewReport({
      sessionId,
      userId: session.userId,
      overallScore,
      breakdown,
      categoryScores,
      performanceTimeline,
      strengths: topStrengths,
      weaknesses: topWeaknesses,
      recommendations,
      topPerformingAreas,
      areasForImprovement,
      interviewSummary,
      generatedAt: new Date(),
    });

    await report.save();

    return sanitizeForSerialization({
      success: true,
      message: "Report generated successfully!",
      data: report,
    });
  } catch (error: any) {
    console.error("Error generating report:", error);
    return {
      success: false,
      message: error.message || "Failed to generate report.",
    };
  }
}

/**
 * Get existing report by session ID
 * @param sessionId - Session ID
 * @returns Interview report
 */
export async function getReportBySessionId(sessionId: string) {
  try {
    const viewerId = await getViewerMongoId();
    if (!viewerId || !isValidObjectId(sessionId)) {
      return REPORT_NOT_FOUND;
    }

    await connectToDatabase();

    // Scope the lookup to the signed-in owner; other users' reports are
    // indistinguishable from missing ones.
    const report = await InterviewReport.findOne({ sessionId, userId: viewerId }).lean();

    if (!report) {
      return REPORT_NOT_FOUND;
    }

    return sanitizeForSerialization({
      success: true,
      data: report,
    });
  } catch (error: any) {
    console.error("Error fetching report:", error);
    return {
      success: false,
      message: "Failed to fetch report.",
    };
  }
}

/**
 * Calculate score breakdown by evaluation dimensions
 */
function calculateScoreBreakdown(
  evaluations: any[],
  interviewType: string
): IScoreBreakdown {
  const breakdowns = evaluations.map((e) => e.evaluation.scoreBreakdown);

  // Helper to average a field across all breakdowns
  const avg = (field: string) => {
    const values = breakdowns.filter((b) => b && b[field] !== undefined).map((b) => b[field]);
    return values.length > 0
      ? Math.round(values.reduce((sum, v) => sum + v, 0) / values.length)
      : 0;
  };

  if (interviewType === "technical" || interviewType === "live-coding") {
    return {
      communication: avg("communication"),
      technicalKnowledge: avg("correctness"),
      problemSolving: avg("problemSolving"),
      depth: avg("depth"),
      presentation: avg("codeQuality"),
    };
  } else {
    // Behavioral
    return {
      communication: avg("communication"),
      technicalKnowledge: avg("relevance"),
      problemSolving: avg("specificity"),
      depth: avg("leadership"),
      presentation: avg("starFormat"),
    };
  }
}

/**
 * Calculate scores grouped by category
 */
function calculateCategoryScores(evaluations: any[]): ICategoryScore[] {
  const categoryMap = new Map<string, { scores: number[]; responseTimes: number[] }>();

  evaluations.forEach((e) => {
    const category = e.questionCategory;
    if (!categoryMap.has(category)) {
      categoryMap.set(category, { scores: [], responseTimes: [] });
    }
    const data = categoryMap.get(category)!;
    data.scores.push(e.evaluation.score);
    data.responseTimes.push(e.responseTime);
  });

  const categoryScores: ICategoryScore[] = [];
  categoryMap.forEach((data, category) => {
    const avgScore = Math.round(
      data.scores.reduce((sum, s) => sum + s, 0) / data.scores.length
    );
    const avgResponseTime = Math.round(
      data.responseTimes.reduce((sum, t) => sum + t, 0) / data.responseTimes.length
    );

    categoryScores.push({
      category,
      score: avgScore,
      questionsAnswered: data.scores.length,
      averageResponseTime: avgResponseTime,
    });
  });

  return categoryScores.sort((a, b) => b.score - a.score);
}

/**
 * Get top N most frequently mentioned items
 */
function getTopItems(items: string[], topN: number): string[] {
  const frequency = new Map<string, number>();

  items.forEach((item) => {
    const normalized = item.trim().toLowerCase();
    frequency.set(normalized, (frequency.get(normalized) || 0) + 1);
  });

  return Array.from(frequency.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, topN)
    .map(([item]) => items.find((i) => i.trim().toLowerCase() === item) || item);
}

/**
 * Generate AI-powered personalized recommendations
 */
async function generateRecommendations(context: {
  session: any;
  evaluations: any[];
  overallScore: number;
  topWeaknesses: string[];
  areasForImprovement: string[];
}): Promise<string[]> {
  try {
    const { session, evaluations, overallScore, topWeaknesses, areasForImprovement } = context;

    const prompt = `You are an expert career coach analyzing an interview performance. Generate 5-7 specific, actionable recommendations for improvement.

**Interview Context:**
- Interview Type: ${session.interviewType}
- Overall Score: ${overallScore}/100
- Total Questions: ${evaluations.length}
- Duration: ${session.totalDuration} seconds

**Top Weaknesses:**
${topWeaknesses.map((w, i) => `${i + 1}. ${w}`).join("\n")}

**Areas Needing Improvement:**
${areasForImprovement.join(", ")}

**Performance Trend:**
${evaluations.slice(0, 3).map((e, i) => `Q${i + 1}: ${e.evaluation.score}/100 (${e.questionCategory})`).join("\n")}

**Your Task:**
Generate actionable recommendations as a JSON array of strings:
{
  "recommendations": [
    "Specific recommendation 1",
    "Specific recommendation 2",
    ...
  ]
}

**Requirements:**
- Each recommendation should be specific and actionable
- Focus on addressing the weaknesses and improvement areas
- Include both immediate actions and long-term strategies
- Be encouraging but honest
- Provide concrete resources or study topics where applicable
- ${overallScore < 60 ? "Focus on fundamental skill-building" : overallScore < 80 ? "Focus on depth and advanced topics" : "Focus on mastery and interview techniques"}
`;

    const response = await generateStructuredContentWithRetry<{ recommendations: string[] }>(
      prompt,
      2
    );

    return response.recommendations;
  } catch (error) {
    console.error("Error generating recommendations:", error);
    // Fallback recommendations
    return [
      "Practice more interview questions daily to build confidence and familiarity with common patterns.",
      "Review the specific topics where you scored below 70% and strengthen your understanding.",
      "Work on articulating your thoughts more clearly and structuring your answers better.",
      "Consider doing mock interviews with peers or mentors for real-time feedback.",
      "Study the expected key points from questions you missed to fill knowledge gaps.",
    ];
  }
}

/**
 * Get all reports for a user.
 * Internal helper only: callers must pass a user id obtained from the
 * verified session, never from client input.
 * @param userId - User ID
 * @returns List of user's reports
 */
export async function getUserReports(userId: string, limit: number = 10) {
  try {
    await connectToDatabase();

    const reports = await InterviewReport.find({ userId })
      .sort({ generatedAt: -1 })
      .limit(limit)
      .lean();

    return sanitizeForSerialization({
      success: true,
      data: reports,
    });
  } catch (error: any) {
    console.error("Error fetching user reports:", error);
    return {
      success: false,
      message: "Failed to fetch reports.",
      data: [],
    };
  }
}
