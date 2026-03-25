import { NextRequest, NextResponse } from "next/server";
import { getReportBySessionId } from "@/lib/ai/reportGenerator";

/**
 * GET /api/interview/report/[id]
 * Retrieve final interview report by session ID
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

    // Get report by session ID
    const result = await getReportBySessionId(sessionId);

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
    console.error("API Error - Get Report:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Internal server error. Please try again.",
      },
      { status: 500 }
    );
  }
}
