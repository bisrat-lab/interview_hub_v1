import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { createCustomerPortalSession } from "@/lib/billing/stripe";

export async function POST(req: NextRequest) {
  try {
    // Authenticate user
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized - Please sign in to continue" },
        { status: 401 }
      );
    }

    // Get user MongoDB ID
    const { sessionClaims } = await auth();
    const userMongoId = sessionClaims?.userMongoId as string;

    if (!userMongoId) {
      return NextResponse.json(
        { error: "User data not found" },
        { status: 400 }
      );
    }

    // Get return URL from request body or use default
    const body = await req.json();
    const origin = req.headers.get("origin") || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const returnUrl = body.returnUrl || `${origin}/billing`;

    // Create customer portal session
    const portalSession = await createCustomerPortalSession(userMongoId, returnUrl);

    return NextResponse.json({
      url: portalSession.url,
    });
  } catch (error) {
    console.error("Error creating customer portal session:", error);

    if (error instanceof Error && error.message.includes("No Stripe customer found")) {
      return NextResponse.json(
        { error: "No active subscription found. Please subscribe first." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Failed to create customer portal session" },
      { status: 500 }
    );
  }
}
