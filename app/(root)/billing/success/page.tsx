"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { CheckCircle, Loader2, CreditCard, ArrowRight } from "lucide-react";
import Link from "next/link";
import { getUserCreditsAction } from "@/lib/billing/getUserCreditsAction";

export default function BillingSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const sessionId = searchParams.get("session_id");

  const [loading, setLoading] = useState(true);
  const [credits, setCredits] = useState<any>(null);

  useEffect(() => {
    if (!sessionId) {
      router.push("/pricing");
      return;
    }

    // Wait a moment for webhook to process
    const timeout = setTimeout(() => {
      fetchCredits();
    }, 2000);

    return () => clearTimeout(timeout);
  }, [sessionId, router]);

  const fetchCredits = async () => {
    const result = await getUserCreditsAction();
    if (result.success && result.data) {
      setCredits(result.data);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Processing your purchase...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-16">
        {/* Success Animation */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-500/10 mb-6 animate-scale-in">
            <CheckCircle className="w-16 h-16 text-green-500" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Payment Successful!
          </h1>
          <p className="text-xl text-muted-foreground">
            Your credits have been added to your account
          </p>
        </div>

        {/* Credit Summary */}
        {credits && (
          <div className="glass rounded-2xl p-8 border-2 border-green-500/30 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mx-auto mb-3">
                  <CreditCard className="w-8 h-8 text-white" />
                </div>
                <p className="text-sm text-muted-foreground mb-1">Total Credits</p>
                <p className="text-3xl font-bold gradient-text">{credits.total}</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <CreditCard className="w-8 h-8 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground mb-1">Subscription</p>
                <p className="text-3xl font-bold">{credits.subscription}</p>
                <p className="text-xs text-muted-foreground capitalize">{credits.tier} tier</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                  <CreditCard className="w-8 h-8 text-accent" />
                </div>
                <p className="text-sm text-muted-foreground mb-1">Purchased</p>
                <p className="text-3xl font-bold">{credits.purchased}</p>
                <p className="text-xs text-muted-foreground">Never expires</p>
              </div>
            </div>
          </div>
        )}

        {/* What's Next */}
        <div className="glass rounded-2xl p-6 border border-border/50 mb-8">
          <h2 className="text-2xl font-bold mb-4">What's Next?</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-white font-bold text-sm">1</span>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Start Using AI Job Prep</h3>
                <p className="text-sm text-muted-foreground">
                  Generate personalized interview questions, coding challenges, and preparation plans
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full gradient-secondary flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-white font-bold text-sm">2</span>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Optimize Your Resume</h3>
                <p className="text-sm text-muted-foreground">
                  Get ATS-optimized resumes tailored for specific job descriptions
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-accent/80 flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-white font-bold text-sm">3</span>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Track Your Progress</h3>
                <p className="text-sm text-muted-foreground">
                  Monitor your credit usage and view transaction history in your billing dashboard
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/ai/job-prep"
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-full gradient-primary text-white font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            Start Job Prep
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/billing"
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-full border-2 border-border hover:bg-muted font-semibold transition-all duration-300"
          >
            View Billing Dashboard
          </Link>
        </div>

        {/* Confirmation Email Note */}
        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground">
            A confirmation email has been sent to your inbox. You can manage your subscription anytime from your billing dashboard.
          </p>
        </div>
      </div>
    </div>
  );
}
