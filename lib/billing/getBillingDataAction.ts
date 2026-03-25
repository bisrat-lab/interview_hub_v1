"use server";

import { getCurrentUserRole } from "@/lib/clerk/getCurentRole";
import { getUserCredits, getCreditTransactionHistory } from "./credits";
import { connectToDatabase } from "../mongoDb/mongoose";
import User from "../models/user.model";
import SubscriptionModel from "../models/subscription.model";

/**
 * Server action to get complete billing information
 */
export async function getBillingDataAction() {
  try {
    const { userMongoId } = await getCurrentUserRole();

    if (!userMongoId || typeof userMongoId !== "string") {
      return {
        success: false,
        message: "You must be logged in to view billing information.",
        data: null,
      };
    }

    await connectToDatabase();

    // Get user data
    const userDoc = await User.findById(userMongoId).lean();
    if (!userDoc) {
      return {
        success: false,
        message: "User not found.",
        data: null,
      };
    }

    // Type assertion for user data
    const user = userDoc as any;

    // Get subscription data if exists
    let subscription: any = null;
    if (user.stripeSubscriptionId) {
      const subscriptionDoc = await SubscriptionModel.findOne({
        stripeSubscriptionId: user.stripeSubscriptionId,
      }).lean();
      subscription = subscriptionDoc as any;
    }

    // Get credit breakdown
    const credits = await getUserCredits(userMongoId);

    // Get transaction history
    const transactions = await getCreditTransactionHistory(userMongoId, 50);

    return {
      success: true,
      data: {
        user: {
          email: user.email,
          subscriptionTier: user.subscriptionTier,
          subscriptionStatus: user.subscriptionStatus,
          stripeCustomerId: user.stripeCustomerId,
          subscriptionRenewsAt: user.subscriptionRenewsAt?.toISOString(),
        },
        subscription: subscription
          ? {
              tier: subscription.tier,
              status: subscription.status,
              currentPeriodStart: subscription.currentPeriodStart.toISOString(),
              currentPeriodEnd: subscription.currentPeriodEnd.toISOString(),
              cancelAtPeriodEnd: subscription.cancelAtPeriodEnd,
              canceledAt: subscription.canceledAt?.toISOString(),
            }
          : null,
        credits,
        transactions: transactions.map((t: any) => ({
          id: t._id.toString(),
          type: t.type,
          amount: t.amount,
          balanceAfter: t.balanceAfter,
          description: t.description,
          createdAt: t.createdAt.toISOString(),
          metadata: t.metadata,
        })),
      },
    };
  } catch (error) {
    console.error("Error getting billing data:", error);
    return {
      success: false,
      message: "Failed to fetch billing information.",
      data: null,
    };
  }
}
