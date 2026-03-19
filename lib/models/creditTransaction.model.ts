import { Schema, Document, models, model } from "mongoose";

export interface ICreditTransaction extends Document {
  userId: Schema.Types.ObjectId; // Reference to User
  type: "purchase" | "usage" | "subscription_grant" | "subscription_reset" | "admin_usage"; // Transaction type
  amount: number; // Credits added (positive) or deducted (negative)
  balanceAfter: number; // Credit balance after this transaction
  description: string; // Human-readable description
  metadata?: {
    feature?: string; // Feature used (e.g., "Job Prep", "Tailored Resume")
    sessionId?: string; // Related session ID
    stripePaymentIntentId?: string; // Stripe payment intent ID
    stripePriceId?: string; // Stripe price ID for purchases
    tier?: string; // Subscription tier for grants/resets
    [key: string]: any; // Additional metadata
  };
  createdAt: Date; // Transaction timestamp
  updatedAt: Date;
}

const CreditTransactionSchema = new Schema<ICreditTransaction>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true, // Index for fast user transaction lookups
    },
    type: {
      type: String,
      enum: ["purchase", "usage", "subscription_grant", "subscription_reset", "admin_usage"],
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    }, // Positive for add, negative for deduct
    balanceAfter: {
      type: Number,
      required: true,
      min: 0,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    metadata: {
      type: Schema.Types.Mixed,
      default: {},
    },
  },
  {
    timestamps: true,
  }
);

// Add compound indexes for efficient queries
CreditTransactionSchema.index({ userId: 1, createdAt: -1 }); // User transactions sorted by date
CreditTransactionSchema.index({ "metadata.stripePaymentIntentId": 1 }); // For idempotency checks

const CreditTransaction = models?.CreditTransaction || model<ICreditTransaction>("CreditTransaction", CreditTransactionSchema);

export default CreditTransaction;
