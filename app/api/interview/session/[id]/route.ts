import { NextRequest, NextResponse } from "next/server";
import { getSessionById } from "@/lib/ai/interviewSimulation";

/**
 * GET /api/interview/session/[id]
 * Retrieve session status, conversation history, and current question
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: sessionId } = await params;

    if (!sessionId || typeof sessionId !== "string") {
      return NextResponse.json(
        {
          success: false,
          message: "Valid session ID is required.",
        },
        { status: 400 }
      );
    }

    // Get session data
    const result = await getSessionById(sessionId);

    if (!result.success) {
      return NextResponse.json(result, {
        status:
          "message" in result && result.message?.includes("not found")
            ? 404
            : 500,
      });
    }

    return NextResponse.json(result, { status: 200 });
  } catch (error: any) {
    console.error("API Error - Get Session:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Internal server error. Please try again.",
      },
      { status: 500 }
    );
  }
}
