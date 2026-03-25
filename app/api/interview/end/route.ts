import { NextRequest, NextResponse } from "next/server";
import { completeSession } from "@/lib/ai/interviewSimulation";
import { generateFinalReport } from "@/lib/ai/reportGenerator";

/**
 * POST /api/interview/end
 * End interview session and generate final report
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    if (!body.sessionId || typeof body.sessionId !== "string") {
      return NextResponse.json(
        {
          success: false,
          message: "Session ID is required.",
        },
        { status: 400 }
      );
    }

    // Complete the session
    const completeResult = await completeSession(body.sessionId);

    if (!completeResult.success) {
      return NextResponse.json(completeResult, { status: 500 });
    }

    // Generate final report
    const reportResult = await generateFinalReport(body.sessionId);

    if (!reportResult.success) {
      // Session is marked complete, but report generation failed
      return NextResponse.json(
        {
          success: true,
          message: "Interview completed, but report generation encountered an error.",
          data: {
            sessionCompleted: true,
            reportGenerated: false,
            error: reportResult.message,
          },
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Interview completed and report generated successfully!",
        data: {
          sessionCompleted: true,
          reportGenerated: true,
          reportId:
            "data" in reportResult
              ? reportResult.data?._id || reportResult.data?.id
              : null,
          report: "data" in reportResult ? reportResult.data : null,
        },
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("API Error - End Interview:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Internal server error. Please try again.",
      },
      { status: 500 }
    );
  }
}
