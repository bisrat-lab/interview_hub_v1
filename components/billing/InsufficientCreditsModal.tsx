"use client";

import { AlertCircle, CreditCard, ExternalLink, X } from "lucide-react";
import Link from "next/link";

interface InsufficientCreditsModalProps {
  isOpen: boolean;
  onClose: () => void;
  creditsNeeded: number;
  currentCredits: number;
  feature?: string;
}

export default function InsufficientCreditsModal({
  isOpen,
  onClose,
  creditsNeeded,
  currentCredits,
  feature = "this feature",
}: InsufficientCreditsModalProps) {
  if (!isOpen) return null;

  const creditShortage = Math.max(0, creditsNeeded - currentCredits);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-md glass rounded-2xl border-2 border-border/50 p-6 shadow-2xl animate-scale-in">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-yellow-500/10 flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-yellow-500" />
          </div>
        </div>

        {/* Content */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold mb-2">Insufficient Credits</h2>
          <p className="text-muted-foreground mb-4">
            You need <span className="font-semibold text-foreground">{creditsNeeded} credits</span> to use {feature}, but you only have{" "}
            <span className="font-semibold text-foreground">{currentCredits} credits</span>.
          </p>

          {/* Credits Breakdown */}
          <div className="glass rounded-lg p-4 border border-border/50 mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Credits Needed</span>
              <span className="font-semibold">{creditsNeeded}</span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Current Balance</span>
              <span className="font-semibold">{currentCredits}</span>
            </div>
            <div className="h-px bg-border my-2" />
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-yellow-600">Credits Short</span>
              <span className="font-bold text-yellow-600">{creditShortage}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Link
            href="/pricing"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-full gradient-primary text-white font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            <CreditCard className="w-4 h-4" />
            View Pricing & Plans
            <ExternalLink className="w-4 h-4" />
          </Link>

          <button
            onClick={onClose}
            className="w-full py-3 rounded-full border-2 border-border hover:bg-muted font-semibold transition-all duration-300"
          >
            Cancel
          </button>
        </div>

        {/* Help Text */}
        <p className="text-xs text-center text-muted-foreground mt-4">
          Subscriptions start at $9/month with 50 credits, or purchase one-time credit packs starting at $5
        </p>
      </div>
    </div>
  );
}
