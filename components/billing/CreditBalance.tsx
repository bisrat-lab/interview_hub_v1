"use client";

import { useEffect, useState } from "react";
import { Coins, Crown, Zap, Sparkles } from "lucide-react";
import { getUserCreditsAction } from "@/lib/billing/getUserCreditsAction";
import Link from "next/link";

interface CreditData {
  total: number;
  purchased: number;
  subscription: number;
  tier: "free" | "basic" | "pro";
}

export default function CreditBalance() {
  const [credits, setCredits] = useState<CreditData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCredits();
  }, []);

  const fetchCredits = async () => {
    setLoading(true);
    const result = await getUserCreditsAction();
    if (result.success && result.data) {
      setCredits(result.data);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-border/50 animate-pulse">
        <Coins className="w-4 h-4 text-muted-foreground" />
        <span className="text-sm font-medium text-muted-foreground">...</span>
      </div>
    );
  }

  if (!credits) {
    return null;
  }

  const tierConfig = {
    free: {
      icon: Sparkles,
      label: "Free",
      color: "text-gray-500",
      bgColor: "bg-gray-500/10",
    },
    basic: {
      icon: Zap,
      label: "Basic",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    pro: {
      icon: Crown,
      label: "Pro",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
  };

  const config = tierConfig[credits.tier];
  const TierIcon = config.icon;

  return (
    <Link
      href="/billing"
      className="group flex items-center gap-3 px-4 py-2 rounded-full glass border border-border/50 hover:border-primary/50 transition-all duration-300 hover:scale-105"
    >
      {/* Credits Display */}
      <div className="flex items-center gap-2">
        <div className={`p-1.5 rounded-full ${config.bgColor}`}>
          <Coins className={`w-4 h-4 ${config.color}`} />
        </div>
        <div className="flex flex-col">
          <span className="text-xs text-muted-foreground leading-none">Credits</span>
          <span className="text-sm font-bold gradient-text leading-none mt-0.5">
            {credits.total}
          </span>
        </div>
      </div>

      {/* Tier Badge */}
      <div className={`flex items-center gap-1 px-2 py-1 rounded-full ${config.bgColor}`}>
        <TierIcon className={`w-3 h-3 ${config.color}`} />
        <span className={`text-xs font-semibold ${config.color}`}>
          {config.label}
        </span>
      </div>
    </Link>
  );
}
