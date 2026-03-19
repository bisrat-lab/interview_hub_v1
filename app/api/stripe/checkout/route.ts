import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { createCheckoutSession, STRIPE_PRICES, CREDIT_PACKS } from "@/lib/billing/stripe";
import { z } from "zod";

// Validation schema for checkout request
const checkoutSchema = z.object({
  type: z.enum(["subscription", "credits"]),
  tier: z.enum(["basic", "pro"]).optional(),
  creditPackId: z.enum(["pack_25", "pack_60", "pack_150"]).optional(),
});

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

    // Get user email from Clerk
    const { sessionClaims } = await auth();
    const userMongoId = sessionClaims?.userMongoId as string;
    const email = sessionClaims?.email as string;

    if (!userMongoId || !email) {
      return NextResponse.json(
        { error: "User data not found" },
        { status: 400 }
      );
    }

    // Parse and validate request body
    const body = await req.json();
    const validation = checkoutSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: "Invalid request data", details: validation.error.errors },
        { status: 400 }
      );
    }

    const { type, tier, creditPackId } = validation.data;

    // Determine price ID based on type
    let priceId: string;

    if (type === "subscription") {
      if (!tier) {
        return NextResponse.json(
          { error: "Tier is required for subscription" },
          { status: 400 }
        );
      }

      priceId = tier === "basic" ? STRIPE_PRICES.BASIC_SUBSCRIPTION : STRIPE_PRICES.PRO_SUBSCRIPTION;

      if (!priceId) {
        return NextResponse.json(
          { error: `Stripe price ID not configured for tier: ${tier}` },
          { status: 500 }
        );
      }
    } else {
      // type === "credits"
      if (!creditPackId) {
        return NextResponse.json(
          { error: "Credit pack ID is required for credit purchase" },
          { status: 400 }
        );
      }

      const pack = CREDIT_PACKS[creditPackId];
      if (!pack) {
        return NextResponse.json(
          { error: `Invalid credit pack ID: ${creditPackId}` },
          { status: 400 }
        );
      }

      priceId = pack.priceId;

      if (!priceId) {
        return NextResponse.json(
          { error: `Stripe price ID not configured for pack: ${creditPackId}` },
          { status: 500 }
        );
      }
    }

    // Create checkout session
    const origin = req.headers.get("origin") || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    const session = await createCheckoutSession({
      userId: userMongoId,
      email,
      type,
      priceId,
      tier,
      creditPackId,
      successUrl: `${origin}/billing/success?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${origin}/pricing`,
    });

    return NextResponse.json({
      sessionId: session.id,
      url: session.url,
    });
  } catch (error) {
    console.error("Error creating checkout session:", error);
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
