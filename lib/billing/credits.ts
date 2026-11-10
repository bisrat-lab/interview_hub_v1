// Server-only module, deliberately NOT a server action.
// Credit ledger operations (grant, deduct, add, reset). Called only from
// trusted server code (Stripe webhook, other authenticated server actions).
// Exposing these as "use server" exports would let anyone invoke them
// directly from the browser.
import "server-only";

import mongoose from "mongoose";
import User from "@/lib/models/user.model";
import CreditTransaction from "@/lib/models/creditTransaction.model";
import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import { SUBSCRIPTION_CREDITS } from "./stripe";

/**
 * Get total available credits for a user
 */
export async function getUserCredits(userId: string): Promise<{
  total: number;
  purchased: number;
  subscription: number;
  tier: "free" | "basic" | "pro";
}> {
  try {
    await connectToDatabase();

    const user = await User.findById(userId);
    if (!user) {
      throw new Error("User not found");
    }

    return {
      total: user.credits,
      purchased: user.purchasedCredits,
      subscription: user.subscriptionCredits,
      tier: user.subscriptionTier,
    };
  } catch (error) {
    console.error("Error getting user credits:", error);
    throw error;
  }
}

/**
 * Check if user has enough credits (bypasses for admins)
 */
export async function checkCredits(
  userId: string,
  amount: number
): Promise<boolean> {
  try {
    await connectToDatabase();

    const user = await User.findById(userId);
    if (!user) {
      throw new Error("User not found");
    }

    // Admins have unlimited credits
    if (user.role === "admin") {
      return true;
    }

    // Check if user has enough credits
    return user.credits >= amount;
  } catch (error) {
    console.error("Error checking credits:", error);
    throw error;
  }
}

/**
 * Deduct credits from user with atomic transaction
 * Deducts from purchased credits first, then subscription credits
 */
export async function deductCredits(
  userId: string,
  amount: number,
  description: string,
  metadata?: Record<string, any>
): Promise<{
  success: boolean;
  newBalance: number;
  transactionId?: string;
}> {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    await connectToDatabase();

    const user = await User.findById(userId).session(session);
    if (!user) {
      throw new Error("User not found");
    }

    // Admin usage is tracked but not deducted
    if (user.role === "admin") {
      // Log admin usage for tracking
      const transaction = await CreditTransaction.create(
        [
          {
            userId,
            type: "admin_usage",
            amount: -amount, // Negative for usage
            balanceAfter: user.credits, // Balance unchanged
            description: `${description} (Admin - not deducted)`,
            metadata,
          },
        ],
        { session }
      );

      await session.commitTransaction();

      return {
        success: true,
        newBalance: user.credits,
        transactionId: transaction[0]._id.toString(),
      };
    }

    // Check if user has enough credits
    if (user.credits < amount) {
      await session.abortTransaction();
      return {
        success: false,
        newBalance: user.credits,
      };
    }

    // Deduct from purchased credits first, then subscription credits
    let remainingToDeduct = amount;
    let purchasedDeduction = 0;
    let subscriptionDeduction = 0;

    if (user.purchasedCredits >= remainingToDeduct) {
      // Deduct entirely from purchased credits
      purchasedDeduction = remainingToDeduct;
    } else {
      // Deduct all purchased credits, then from subscription
      purchasedDeduction = user.purchasedCredits;
      subscriptionDeduction = remainingToDeduct - purchasedDeduction;
    }

    // Update user credits atomically
    user.purchasedCredits -= purchasedDeduction;
    user.subscriptionCredits -= subscriptionDeduction;
    user.credits = user.purchasedCredits + user.subscriptionCredits;

    await user.save({ session });

    // Create transaction log
    const transaction = await CreditTransaction.create(
      [
        {
          userId,
          type: "usage",
          amount: -amount, // Negative for deduction
          balanceAfter: user.credits,
          description,
          metadata: {
            ...metadata,
            purchasedDeduction,
            subscriptionDeduction,
          },
        },
      ],
      { session }
    );

    await session.commitTransaction();

    return {
      success: true,
      newBalance: user.credits,
      transactionId: transaction[0]._id.toString(),
    };
  } catch (error) {
    await session.abortTransaction();
    console.error("Error deducting credits:", error);
    throw error;
  } finally {
    session.endSession();
  }
}

/**
 * Add purchased credits to user (from one-time purchases)
 */
export async function addPurchasedCredits(
  userId: string,
  amount: number,
  description: string,
  stripePaymentIntentId?: string
): Promise<{
  success: boolean;
  newBalance: number;
  transactionId: string;
}> {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    await connectToDatabase();

    // Check for idempotency - if payment already processed
    if (stripePaymentIntentId) {
      const existingTransaction = await CreditTransaction.findOne({
        "metadata.stripePaymentIntentId": stripePaymentIntentId,
      }).session(session);

      if (existingTransaction) {
        await session.abortTransaction();
        console.log("Payment already processed, skipping credit addition");
        return {
          success: true,
          newBalance: existingTransaction.balanceAfter,
          transactionId: existingTransaction._id.toString(),
        };
      }
    }

    const user = await User.findById(userId).session(session);
    if (!user) {
      throw new Error("User not found");
    }

    // Add to purchased credits
    user.purchasedCredits += amount;
    user.credits = user.purchasedCredits + user.subscriptionCredits;

    await user.save({ session });

    // Create transaction log
    const transaction = await CreditTransaction.create(
      [
        {
          userId,
          type: "purchase",
          amount, // Positive for addition
          balanceAfter: user.credits,
          description,
          metadata: {
            stripePaymentIntentId,
          },
        },
      ],
      { session }
    );

    await session.commitTransaction();

    return {
      success: true,
      newBalance: user.credits,
      transactionId: transaction[0]._id.toString(),
    };
  } catch (error) {
    await session.abortTransaction();
    console.error("Error adding purchased credits:", error);
    throw error;
  } finally {
    session.endSession();
  }
}

/**
 * Grant subscription credits (called on subscription activation or renewal)
 * Resets subscription credits to tier amount
 */
export async function grantSubscriptionCredits(
  userId: string,
  tier: "basic" | "pro",
  stripePaymentIntentId?: string
): Promise<{
  success: boolean;
  newBalance: number;
  transactionId: string;
}> {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    await connectToDatabase();

    // Check for idempotency
    if (stripePaymentIntentId) {
      const existingTransaction = await CreditTransaction.findOne({
        "metadata.stripePaymentIntentId": stripePaymentIntentId,
        type: "subscription_grant",
      }).session(session);

      if (existingTransaction) {
        await session.abortTransaction();
        console.log("Subscription credits already granted, skipping");
        return {
          success: true,
          newBalance: existingTransaction.balanceAfter,
          transactionId: existingTransaction._id.toString(),
        };
      }
    }

    const user = await User.findById(userId).session(session);
    if (!user) {
      throw new Error("User not found");
    }

    const creditAmount = SUBSCRIPTION_CREDITS[tier];

    // Reset subscription credits to tier amount
    user.subscriptionCredits = creditAmount;
    user.credits = user.purchasedCredits + user.subscriptionCredits;
    user.subscriptionTier = tier;

    await user.save({ session });

    // Create transaction log
    const transaction = await CreditTransaction.create(
      [
        {
          userId,
          type: "subscription_grant",
          amount: creditAmount,
          balanceAfter: user.credits,
          description: `${tier.charAt(0).toUpperCase() + tier.slice(1)} subscription credits granted`,
          metadata: {
            tier,
            stripePaymentIntentId,
          },
        },
      ],
      { session }
    );

    await session.commitTransaction();

    return {
      success: true,
      newBalance: user.credits,
      transactionId: transaction[0]._id.toString(),
    };
  } catch (error) {
    await session.abortTransaction();
    console.error("Error granting subscription credits:", error);
    throw error;
  } finally {
    session.endSession();
  }
}

/**
 * Reset subscription credits to 0 (called on subscription cancellation)
 * Purchased credits are preserved
 */
export async function resetSubscriptionCredits(
  userId: string
): Promise<{
  success: boolean;
  newBalance: number;
  transactionId: string;
}> {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    await connectToDatabase();

    const user = await User.findById(userId).session(session);
    if (!user) {
      throw new Error("User not found");
    }

    const oldSubscriptionCredits = user.subscriptionCredits;

    // Reset subscription credits to free tier (5)
    user.subscriptionCredits = SUBSCRIPTION_CREDITS.free;
    user.credits = user.purchasedCredits + user.subscriptionCredits;
    user.subscriptionTier = "free";
    user.subscriptionStatus = "inactive";

    await user.save({ session });

    // Create transaction log
    const transaction = await CreditTransaction.create(
      [
        {
          userId,
          type: "subscription_reset",
          amount: -(oldSubscriptionCredits - SUBSCRIPTION_CREDITS.free), // Negative if credits were removed
          balanceAfter: user.credits,
          description: "Subscription canceled - credits reset to free tier",
          metadata: {
            oldSubscriptionCredits,
            newSubscriptionCredits: SUBSCRIPTION_CREDITS.free,
          },
        },
      ],
      { session }
    );

    await session.commitTransaction();

    return {
      success: true,
      newBalance: user.credits,
      transactionId: transaction[0]._id.toString(),
    };
  } catch (error) {
    await session.abortTransaction();
    console.error("Error resetting subscription credits:", error);
    throw error;
  } finally {
    session.endSession();
  }
}

/**
 * Get credit transaction history for a user
 */
export async function getCreditTransactionHistory(
  userId: string,
  limit: number = 50
): Promise<any[]> {
  try {
    await connectToDatabase();

    const transactions = await CreditTransaction.find({ userId })
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    return transactions;
  } catch (error) {
    console.error("Error getting transaction history:", error);
    throw error;
  }
}
