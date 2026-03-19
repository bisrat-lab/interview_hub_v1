"use client";

import { useEffect, useState } from "react";
import {
  CreditCard,
  Crown,
  Zap,
  Sparkles,
  Calendar,
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  Settings,
  ExternalLink,
  Loader2,
} from "lucide-react";
import { getBillingDataAction } from "@/lib/billing/getBillingDataAction";
import Link from "next/link";

export default function BillingPage() {
  const [billingData, setBillingData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [portalLoading, setPortalLoading] = useState(false);

  useEffect(() => {
    fetchBillingData();
  }, []);

  const fetchBillingData = async () => {
    setLoading(true);
    const result = await getBillingDataAction();
    if (result.success && result.data) {
      setBillingData(result.data);
    }
    setLoading(false);
  };

  const handleManageBilling = async () => {
    setPortalLoading(true);
    try {
      const response = await fetch("/api/stripe/portal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error(data.error || "Failed to open billing portal");
      }
    } catch (error) {
      console.error("Portal error:", error);
      alert("Failed to open billing portal. Please try again.");
      setPortalLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading billing information...</p>
        </div>
      </div>
    );
  }

  if (!billingData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Failed to load billing information.</p>
        </div>
      </div>
    );
  }

  const { user, subscription, credits, transactions } = billingData;

  const tierConfig = {
    free: { icon: Sparkles, label: "Free", color: "text-gray-500", gradient: "from-gray-500 to-gray-600" },
    basic: { icon: Zap, label: "Basic", color: "text-primary", gradient: "gradient-primary" },
    pro: { icon: Crown, label: "Pro", color: "text-secondary", gradient: "gradient-secondary" },
  };

  const config = tierConfig[user.subscriptionTier as keyof typeof tierConfig];
  const TierIcon = config?.icon;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="border-b border-border">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Billing & Credits</h1>
              <p className="text-muted-foreground">Manage your subscription and credits</p>
            </div>
            {user.stripeCustomerId && (
              <button
                onClick={handleManageBilling}
                disabled={portalLoading}
                className="flex items-center gap-2 px-4 py-2 rounded-full gradient-primary text-white font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 disabled:opacity-50"
              >
                {portalLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Settings className="w-4 h-4" />
                )}
                Manage Billing
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
        {/* Credits Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Total Credits */}
          <div className="glass rounded-2xl p-6 border border-border/50">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Credits</p>
                <p className="text-3xl font-bold gradient-text">{credits.total}</p>
              </div>
            </div>
          </div>

          {/* Subscription Credits */}
          <div className="glass rounded-2xl p-6 border border-border/50">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <TierIcon className={`w-6 h-6 ${config?.color}`}/>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Subscription</p>
                <p className="text-3xl font-bold">{credits.subscription}</p>
              </div>
            </div>
            <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full ${config?.gradient} text-white text-xs font-semibold`}>
              {config?.label} Tier
            </div>
          </div>

          {/* Purchased Credits */}
          <div className="glass rounded-2xl p-6 border border-border/50">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <ShoppingCart className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Purchased</p>
                <p className="text-3xl font-bold">{credits.purchased}</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">Never expires</p>
          </div>
        </div>

        {/* Subscription Details */}
        {subscription && (
          <div className="glass rounded-2xl p-6 border border-border/50 mb-8">
            <h2 className="text-xl font-bold mb-4">Subscription Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Plan</p>
                <p className="text-lg font-semibold capitalize">{subscription.tier} - ${subscription.tier === 'basic' ? '9' : '29'}/month</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Status</p>
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                  subscription.status === 'active' ? 'bg-green-500/10 text-green-500' :
                  subscription.status === 'past_due' ? 'bg-yellow-500/10 text-yellow-500' :
                  'bg-red-500/10 text-red-500'
                }`}>
                  {subscription.status}
                </span>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Current Period</p>
                <p className="text-sm">{new Date(subscription.currentPeriodStart).toLocaleDateString()} - {new Date(subscription.currentPeriodEnd).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Renews On</p>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  <p className="text-sm">{new Date(subscription.currentPeriodEnd).toLocaleDateString()}</p>
                </div>
              </div>
              {subscription.cancelAtPeriodEnd && (
                <div className="md:col-span-2">
                  <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
                    <p className="text-sm text-yellow-600 dark:text-yellow-400">
                      Your subscription will end on {new Date(subscription.currentPeriodEnd).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Upgrade CTA for Free Tier */}
        {user.subscriptionTier === 'free' && (
          <div className="glass rounded-2xl p-6 border-2 border-primary/30 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold mb-2">Upgrade for More Credits</h3>
                <p className="text-muted-foreground">Get 50-200 credits per month with a subscription</p>
              </div>
              <Link
                href="/pricing"
                className="flex items-center gap-2 px-6 py-3 rounded-full gradient-primary text-white font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                View Plans
                <ExternalLink className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}

        {/* Transaction History */}
        <div className="glass rounded-2xl p-6 border border-border/50">
          <h2 className="text-xl font-bold mb-4">Transaction History</h2>
          {transactions.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No transactions yet</p>
          ) : (
            <div className="space-y-3">
              {transactions.map((transaction: any) => {
                const isPositive = transaction.amount > 0;
                return (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between p-4 rounded-lg glass border border-border/30 hover:border-primary/30 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        isPositive ? 'bg-green-500/10' : 'bg-red-500/10'
                      }`}>
                        {isPositive ? (
                          <TrendingUp className="w-5 h-5 text-green-500" />
                        ) : (
                          <TrendingDown className="w-5 h-5 text-red-500" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{transaction.description}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(transaction.createdAt).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-lg font-bold ${
                        isPositive ? 'text-green-500' : 'text-red-500'
                      }`}>
                        {isPositive ? '+' : ''}{transaction.amount}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Balance: {transaction.balanceAfter}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
