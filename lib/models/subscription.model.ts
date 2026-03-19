import { Schema, Document, models, model } from "mongoose";

export interface ISubscription extends Document {
  userId: Schema.Types.ObjectId; // Reference to User
  stripeSubscriptionId: string; // Stripe subscription ID
  stripeCustomerId: string; // Stripe customer ID
  stripePriceId: string; // Stripe price ID
  tier: "basic" | "pro"; // Subscription tier (free tier doesn't have subscriptions)
  status: "active" | "canceled" | "incomplete" | "incomplete_expired" | "past_due" | "trialing" | "unpaid"; // Stripe subscription status
  currentPeriodStart: Date; // Current billing period start
  currentPeriodEnd: Date; // Current billing period end
  cancelAtPeriodEnd: boolean; // Whether subscription will cancel at period end
  canceledAt?: Date; // When subscription was canceled
  createdAt: Date;
  updatedAt: Date;
}

const SubscriptionSchema = new Schema<ISubscription>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // One active subscription per user
      index: true,
    },
    stripeSubscriptionId: {
      type: String,
      required: true,
      unique: true,
    },
    stripeCustomerId: {
      type: String,
      required: true,
      index: true,
    },
    stripePriceId: {
      type: String,
      required: true,
    },
    tier: {
      type: String,
      enum: ["basic", "pro"],
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "canceled", "incomplete", "incomplete_expired", "past_due", "trialing", "unpaid"],
      required: true,
    },
    currentPeriodStart: {
      type: Date,
      required: true,
    },
    currentPeriodEnd: {
      type: Date,
      required: true,
    },
    cancelAtPeriodEnd: {
      type: Boolean,
      default: false,
    },
    canceledAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const Subscription = models?.Subscription || model<ISubscription>("Subscription", SubscriptionSchema);

export default Subscription;
