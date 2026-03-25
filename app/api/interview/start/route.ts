import { NextRequest, NextResponse } from "next/server";
import { startInterviewSession, StartInterviewInput } from "@/lib/ai/interviewSimulation";

/**
 * POST /api/interview/start
 * Start a new AI interview simulation session
 */
export async function POST(request: NextRequest) {
  try {
    const body: StartInterviewInput = await request.json();

    // Validate required fields
    if (!body.jobDescription || typeof body.jobDescription !== "string") {
      return NextResponse.json(
        {
          success: false,
          message: "Job description is required.",
        },
        { status: 400 }
      );
    }

    if (!body.interviewType || !["technical", "behavioral", "pressure", "live-coding"].includes(body.interviewType)) {
      return NextResponse.json(
        {
          success: false,
          message: "Valid interview type is required (technical, behavioral, pressure, live-coding).",
        },
        { status: 400 }
      );
    }

    // Start session
    const result = await startInterviewSession(body);

    if (!result.success) {
      return NextResponse.json(result, {
        status:
          "insufficientCredits" in result && result.insufficientCredits
            ? 402
            : 500,
      });
    }

    return NextResponse.json(result, { status: 201 });
  } catch (error: any) {
    console.error("API Error - Start Interview:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Internal server error. Please try again.",
      },
      { status: 500 }
    );
  }
}
