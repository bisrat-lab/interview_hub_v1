import Stripe from "stripe";
import User from "@/lib/models/user.model";
import { connectToDatabase } from "@/lib/mongoDb/mongoose";

// Initialize Stripe with latest API version
if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("STRIPE_SECRET_KEY is not defined in environment variables");
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-12-18.acacia", // Latest Stripe API version
  typescript: true,
});

// Stripe Price IDs from environment variables
export const STRIPE_PRICES = {
  BASIC_SUBSCRIPTION: process.env.STRIPE_PRICE_ID_BASIC!,
  PRO_SUBSCRIPTION: process.env.STRIPE_PRICE_ID_PRO!,
  PACK_25: process.env.STRIPE_PRICE_ID_PACK_25!,
  PACK_60: process.env.STRIPE_PRICE_ID_PACK_60!,
  PACK_150: process.env.STRIPE_PRICE_ID_PACK_150!,
};

// Subscription tier to credits mapping
export const SUBSCRIPTION_CREDITS = {
  free: 5,
  basic: 50,
  pro: 200,
} as const;

// Credit pack to credits mapping
export const CREDIT_PACKS = {
  pack_25: { credits: 25, priceId: STRIPE_PRICES.PACK_25, price: 5 },
  pack_60: { credits: 60, priceId: STRIPE_PRICES.PACK_60, price: 10 },
  pack_150: { credits: 150, priceId: STRIPE_PRICES.PACK_150, price: 20 },
} as const;

/**
 * Get or create a Stripe customer for a user
 */
export async function getOrCreateStripeCustomer(
  userId: string,
  email: string
): Promise<string> {
  try {
    await connectToDatabase();

    const user = await User.findById(userId);
    if (!user) {
      throw new Error("User not found");
    }

    // Return existing customer ID if available
    if (user.stripeCustomerId) {
      return user.stripeCustomerId;
    }

    // Create new Stripe customer
    const customer = await stripe.customers.create({
      email,
      metadata: {
        userId: userId.toString(),
      },
    });

    // Save customer ID to user
    user.stripeCustomerId = customer.id;
    await user.save();

    return customer.id;
  } catch (error) {
    console.error("Error getting or creating Stripe customer:", error);
    throw error;
  }
}

/**
 * Create a Stripe Checkout session for subscription or credit purchase
 */
export async function createCheckoutSession({
  userId,
  email,
  type,
  priceId,
  tier,
  creditPackId,
  successUrl,
  cancelUrl,
}: {
  userId: string;
  email: string;
  type: "subscription" | "credits";
  priceId: string;
  tier?: "basic" | "pro";
  creditPackId?: keyof typeof CREDIT_PACKS;
  successUrl: string;
  cancelUrl: string;
}): Promise<Stripe.Checkout.Session> {
  try {
    const customerId = await getOrCreateStripeCustomer(userId, email);

    const sessionConfig: Stripe.Checkout.SessionCreateParams = {
      customer: customerId,
      mode: type === "subscription" ? "subscription" : "payment",
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: {
        userId,
        type,
        ...(tier && { tier }),
        ...(creditPackId && { creditPackId }),
      },
      allow_promotion_codes: true, // Allow discount codes
      billing_address_collection: "auto",
    };

    // For subscriptions, add subscription-specific config
    if (type === "subscription") {
      sessionConfig.subscription_data = {
        metadata: {
          userId,
          tier: tier!,
        },
      };
    }

    const session = await stripe.checkout.sessions.create(sessionConfig);

    return session;
  } catch (error) {
    console.error("Error creating checkout session:", error);
    throw error;
  }
}

/**
 * Create a Stripe Customer Portal session for managing subscriptions
 */
export async function createCustomerPortalSession(
  userId: string,
  returnUrl: string
): Promise<Stripe.BillingPortal.Session> {
  try {
    await connectToDatabase();

    const user = await User.findById(userId);
    if (!user || !user.stripeCustomerId) {
      throw new Error("No Stripe customer found for user");
    }

    const session = await stripe.billingPortal.sessions.create({
      customer: user.stripeCustomerId,
      return_url: returnUrl,
    });

    return session;
  } catch (error) {
    console.error("Error creating customer portal session:", error);
    throw error;
  }
}

/**
 * Cancel a subscription immediately or at period end
 */
export async function cancelSubscription(
  subscriptionId: string,
  cancelImmediately: boolean = false
): Promise<Stripe.Subscription> {
  try {
    const subscription = await stripe.subscriptions.update(subscriptionId, {
      cancel_at_period_end: !cancelImmediately,
      ...(cancelImmediately && { cancel_at: Math.floor(Date.now() / 1000) }),
    });

    return subscription;
  } catch (error) {
    console.error("Error canceling subscription:", error);
    throw error;
  }
}

/**
 * Get subscription tier from Stripe price ID
 */
export function getTierFromPriceId(priceId: string): "basic" | "pro" | null {
  if (priceId === STRIPE_PRICES.BASIC_SUBSCRIPTION) return "basic";
  if (priceId === STRIPE_PRICES.PRO_SUBSCRIPTION) return "pro";
  return null;
}

/**
 * Get credit pack details from pack ID
 */
export function getCreditPackDetails(packId: string): {
  credits: number;
  priceId: string;
  price: number;
} | null {
  return CREDIT_PACKS[packId as keyof typeof CREDIT_PACKS] || null;
}
