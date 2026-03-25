"use server";

import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import JobPrepSession from "@/lib/models/jobPrep.model";
import { getCurrentUserRole } from "@/lib/clerk/getCurentRole";
import { sanitizeForSerialization } from "@/lib/ai/openaiService";

/**
 * Get all job prep sessions for the current user
 * @param limit - Number of sessions to return (default: 20)
 * @param skip - Number of sessions to skip for pagination (default: 0)
 * @returns Array of user's job prep sessions
 */
export async function getUserJobPrepSessions(limit: number = 20, skip: number = 0) {
  try {
    const { userMongoId } = await getCurrentUserRole();

    if (!userMongoId || typeof userMongoId !== "string") {
      return {
        success: false,
        message: "You must be logged in to view sessions.",
        data: [],
      };
    }

    await connectToDatabase();

    // Fetch sessions for this user, sorted by most recent first
    const sessions = (await JobPrepSession.find({ userId: userMongoId as string })
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(skip)
      .select(
        "_id jobRole jobDescription status createdAt generatedAt extractedSkills resumeId resumeText"
      )
      .populate("resumeId", "name") // Populate resume name if resumeId exists
      .lean()) as any[];

    // Get total count for pagination
    const total = await JobPrepSession.countDocuments({ userId: userMongoId as string });

    const responseData = {
      success: true,
      data: sessions.map((session) => ({
        id: session._id.toString(),
        jobRole: session.jobRole || "Not specified",
        jobDescription: session.jobDescription.substring(0, 200) + "...",
        status: session.status,
        createdAt: session.createdAt,
        generatedAt: session.generatedAt,
        skillsCount: session.extractedSkills?.length || 0,
        resumeName: session.resumeId?.name || null,
        hasResume: !!(session.resumeId || session.resumeText),
      })),
      total,
      hasMore: skip + limit < total,
    };

    return sanitizeForSerialization(responseData);
  } catch (error) {
    console.error("Error fetching user sessions:", error);
    return {
      success: false,
      message: "Failed to fetch sessions.",
      data: [],
    };
  }
}

/**
 * Get statistics for user's job prep sessions
 * @returns Session statistics
 */
export async function getJobPrepStats() {
  try {
    const { userMongoId } = await getCurrentUserRole();

    if (!userMongoId || typeof userMongoId !== "string") {
      return {
        success: false,
        message: "You must be logged in to view stats.",
      };
    }

    await connectToDatabase();

    const totalSessions = await JobPrepSession.countDocuments({ userId: userMongoId as string });
    const completedSessions = await JobPrepSession.countDocuments({
      userId: userMongoId as string,
      status: "completed",
    });
    const failedSessions = await JobPrepSession.countDocuments({
      userId: userMongoId as string,
      status: "failed",
    });

    // Get most recent session
    const recentSession = await JobPrepSession.findOne({ userId: userMongoId as string })
      .sort({ createdAt: -1 })
      .select("createdAt")
      .lean() as { createdAt: Date } | null;

    const statsData = {
      success: true,
      data: {
        total: totalSessions,
        completed: completedSessions,
        failed: failedSessions,
        pending: totalSessions - completedSessions - failedSessions,
        lastSessionDate: recentSession?.createdAt || null,
      },
    };

    return sanitizeForSerialization(statsData);
  } catch (error) {
    console.error("Error fetching stats:", error);
    return {
      success: false,
      message: "Failed to fetch statistics.",
    };
  }
}
