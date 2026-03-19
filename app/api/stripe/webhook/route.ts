import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { stripe, getTierFromPriceId, getCreditPackDetails } from "@/lib/billing/stripe";
import { addPurchasedCredits, grantSubscriptionCredits, resetSubscriptionCredits } from "@/lib/billing/credits";
import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import User from "@/lib/models/user.model";
import SubscriptionModel from "@/lib/models/subscription.model";

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

if (!webhookSecret) {
  throw new Error("STRIPE_WEBHOOK_SECRET is not defined in environment variables");
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.text();
    const signature = req.headers.get("stripe-signature");

    if (!signature) {
      console.error("Missing stripe-signature header");
      return NextResponse.json(
        { error: "Missing stripe-signature header" },
        { status: 400 }
      );
    }

    // Verify webhook signature
    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err) {
      console.error("Webhook signature verification failed:", err);
      return NextResponse.json(
        { error: `Webhook Error: ${err instanceof Error ? err.message : "Unknown error"}` },
        { status: 400 }
      );
    }

    console.log(`Received Stripe webhook: ${event.type}`);

    // Handle different event types
    switch (event.type) {
      case "checkout.session.completed":
        await handleCheckoutSessionCompleted(event.data.object as Stripe.Checkout.Session);
        break;

      case "invoice.paid":
        await handleInvoicePaid(event.data.object as Stripe.Invoice);
        break;

      case "customer.subscription.updated":
        await handleSubscriptionUpdated(event.data.object as Stripe.Subscription);
        break;

      case "customer.subscription.deleted":
        await handleSubscriptionDeleted(event.data.object as Stripe.Subscription);
        break;

      case "payment_intent.succeeded":
        console.log("Payment succeeded:", event.data.object.id);
        break;

      case "payment_intent.payment_failed":
        console.error("Payment failed:", event.data.object.id);
        break;

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Error processing webhook:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}

/**
 * Handle checkout.session.completed
 * - For subscriptions: Grant initial credits
 * - For one-time purchases: Add purchased credits
 */
async function handleCheckoutSessionCompleted(session: Stripe.Checkout.Session) {
  try {
    await connectToDatabase();

    const userId = session.metadata?.userId;
    const type = session.metadata?.type;

    if (!userId) {
      console.error("No userId in session metadata");
      return;
    }

    if (type === "subscription") {
      // Handle subscription checkout
      const subscriptionResponse = await stripe.subscriptions.retrieve(session.subscription as string);
      // Type assertion to handle Stripe SDK Response wrapper
      const subscription = subscriptionResponse as any as Stripe.Subscription;
      const priceId = subscription.items.data[0].price.id;
      const tier = getTierFromPriceId(priceId);

      if (!tier) {
        console.error("Unknown subscription tier for price:", priceId);
        return;
      }

      // Grant subscription credits
      await grantSubscriptionCredits(userId, tier, session.payment_intent as string);

      // Update user subscription info
      await User.findByIdAndUpdate(userId, {
        stripeSubscriptionId: subscription.id,
        subscriptionTier: tier,
        subscriptionStatus: "active",
        subscriptionRenewsAt: new Date((subscription as any).current_period_end * 1000),
      });

      // Create/update subscription record
      await SubscriptionModel.findOneAndUpdate(
        { userId },
        {
          userId,
          stripeSubscriptionId: subscription.id,
          stripeCustomerId: subscription.customer as string,
          stripePriceId: priceId,
          tier,
          status: subscription.status,
          currentPeriodStart: new Date((subscription as any).current_period_start * 1000),
          currentPeriodEnd: new Date((subscription as any).current_period_end * 1000),
          cancelAtPeriodEnd: (subscription as any).cancel_at_period_end,
        },
        { upsert: true, new: true }
      );

      console.log(`Subscription created for user ${userId}: ${tier} tier`);
    } else if (type === "credits") {
      // Handle credit purchase
      const creditPackId = session.metadata?.creditPackId;
      if (!creditPackId) {
        console.error("No creditPackId in session metadata");
        return;
      }

      const pack = getCreditPackDetails(creditPackId);
      if (!pack) {
        console.error("Unknown credit pack:", creditPackId);
        return;
      }

      // Add purchased credits
      await addPurchasedCredits(
        userId,
        pack.credits,
        `Purchased ${pack.credits} credits ($${pack.price})`,
        session.payment_intent as string
      );

      console.log(`Added ${pack.credits} credits for user ${userId}`);
    }
  } catch (error) {
    console.error("Error handling checkout.session.completed:", error);
    throw error;
  }
}

/**
 * Handle invoice.paid
 * - Renew subscription credits on monthly renewal
 */
async function handleInvoicePaid(invoice: Stripe.Invoice) {
  try {
    await connectToDatabase();

    // Skip if not a subscription invoice or is the first payment (handled by checkout.session.completed)
    const invoiceTyped = invoice as any;
    if (!invoiceTyped.subscription || invoiceTyped.billing_reason === "subscription_create") {
      return;
    }

    const subscriptionResponse = await stripe.subscriptions.retrieve(invoiceTyped.subscription as string);
    // Type assertion to handle Stripe SDK Response wrapper
    const subscription = subscriptionResponse as any as Stripe.Subscription;
    const priceId = subscription.items.data[0].price.id;
    const tier = getTierFromPriceId(priceId);

    if (!tier) {
      console.error("Unknown subscription tier for price:", priceId);
      return;
    }

    // Find user by subscription ID
    const user = await User.findOne({ stripeSubscriptionId: subscription.id });
    if (!user) {
      console.error("User not found for subscription:", subscription.id);
      return;
    }

    // Grant subscription credits for renewal
    await grantSubscriptionCredits(user._id.toString(), tier, invoiceTyped.payment_intent as string);

    // Update subscription renewal date
    await User.findByIdAndUpdate(user._id, {
      subscriptionRenewsAt: new Date((subscription as any).current_period_end * 1000),
      subscriptionStatus: "active",
    });

    // Update subscription record
    await SubscriptionModel.findOneAndUpdate(
      { stripeSubscriptionId: subscription.id },
      {
        status: subscription.status,
        currentPeriodStart: new Date((subscription as any).current_period_start * 1000),
        currentPeriodEnd: new Date((subscription as any).current_period_end * 1000),
        cancelAtPeriodEnd: (subscription as any).cancel_at_period_end,
      }
    );

    console.log(`Subscription renewed for user ${user._id}: ${tier} tier`);
  } catch (error) {
    console.error("Error handling invoice.paid:", error);
    throw error;
  }
}

/**
 * Handle customer.subscription.updated
 * - Update subscription status changes
 */
async function handleSubscriptionUpdated(subscriptionParam: Stripe.Subscription) {
  try {
    await connectToDatabase();

    // Type assertion to ensure we're working with Stripe.Subscription
    const subscription = subscriptionParam as any as Stripe.Subscription;

    const priceId = subscription.items.data[0].price.id;
    const tier = getTierFromPriceId(priceId);

    if (!tier) {
      console.error("Unknown subscription tier for price:", priceId);
      return;
    }

    // Find user by subscription ID
    const user = await User.findOne({ stripeSubscriptionId: subscription.id });
    if (!user) {
      console.error("User not found for subscription:", subscription.id);
      return;
    }

    // Map Stripe status to our status enum
    let status: "active" | "canceled" | "past_due" | "inactive" = "inactive";
    if (subscription.status === "active" || subscription.status === "trialing") {
      status = "active";
    } else if (subscription.status === "past_due") {
      status = "past_due";
    } else if ((subscription as any).cancel_at_period_end) {
      status = "canceled";
    }

    // Update user subscription info
    await User.findByIdAndUpdate(user._id, {
      subscriptionTier: tier,
      subscriptionStatus: status,
      subscriptionRenewsAt: new Date((subscription as any).current_period_end * 1000),
    });

    // Update subscription record
    await SubscriptionModel.findOneAndUpdate(
      { stripeSubscriptionId: subscription.id },
      {
        tier,
        status: subscription.status,
        currentPeriodStart: new Date((subscription as any).current_period_start * 1000),
        currentPeriodEnd: new Date((subscription as any).current_period_end * 1000),
        cancelAtPeriodEnd: (subscription as any).cancel_at_period_end,
        canceledAt: (subscription as any).canceled_at ? new Date((subscription as any).canceled_at * 1000) : null,
      }
    );

    console.log(`Subscription updated for user ${user._id}: ${subscription.status}`);
  } catch (error) {
    console.error("Error handling subscription.updated:", error);
    throw error;
  }
}

/**
 * Handle customer.subscription.deleted
 * - Reset subscription credits to free tier
 */
async function handleSubscriptionDeleted(subscription: Stripe.Subscription) {
  try {
    await connectToDatabase();

    // Find user by subscription ID
    const user = await User.findOne({ stripeSubscriptionId: subscription.id });
    if (!user) {
      console.error("User not found for subscription:", subscription.id);
      return;
    }

    // Reset subscription credits to free tier
    await resetSubscriptionCredits(user._id.toString());

    // Clear subscription ID
    await User.findByIdAndUpdate(user._id, {
      stripeSubscriptionId: null,
      subscriptionRenewsAt: null,
    });

    // Delete subscription record
    await SubscriptionModel.findOneAndDelete({ stripeSubscriptionId: subscription.id });

    console.log(`Subscription deleted for user ${user._id}`);
  } catch (error) {
    console.error("Error handling subscription.deleted:", error);
    throw error;
  }
}
