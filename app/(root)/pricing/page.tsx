import { Check, Zap, Sparkles, Crown, CreditCard } from "lucide-react";
import { DEFAULT_OG_IMAGE } from "@/lib/seo/site";
import CheckoutButton from "@/components/pricing/CheckoutButton";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing & Plans - Affordable AI Interview Prep",
  description: "Choose the perfect plan for your interview prep journey. Free tier available. Unlock unlimited AI mock interviews, job prep, and coding challenges starting at $9/month.",
  keywords: "pricing, subscription plans, interview prep pricing, AI interview cost, developer tools pricing, free tier, premium features",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.devvlt.com/pricing",
  },
  openGraph: {
    title: "Pricing & Plans - AI Interview Prep",
    description: "Affordable plans for every developer. Start free or upgrade for unlimited AI features.",
    url: "https://www.devvlt.com/pricing",
    type: "website",
    siteName: "DevVlt",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "DevVlt" }],
  },
  twitter: {
    images: [DEFAULT_OG_IMAGE],
    card: "summary_large_image",
    title: "Pricing & Plans - AI Interview Prep",
    description: "Affordable plans for every developer. Start free today!",
  },
};

// Server Component - SEO-friendly
export default function PricingPage() {
  const subscriptionTiers = [
    {
      name: "Free",
      tier: "free",
      price: "$0",
      period: "forever",
      credits: 5,
      description: "Perfect for trying out our AI-powered features",
      features: [
        "5 credits per month",
        "Basic job prep generation",
        "Resume optimization",
        "Interview questions",
        "Community support",
      ],
      cta: "Current Plan",
      disabled: true,
      icon: Sparkles,
      gradient: "from-gray-500 to-gray-600",
    },
    {
      name: "Basic",
      tier: "basic",
      price: "$9",
      period: "month",
      credits: 50,
      description: "For active job seekers preparing for interviews",
      features: [
        "50 credits per month",
        "~10 job prep sessions",
        "Unlimited interview questions",
        "Resume tailoring",
        "ATS optimization",
        "Priority email support",
      ],
      cta: "Get Started",
      popular: true,
      icon: Zap,
      gradient: "gradient-primary",
    },
    {
      name: "Pro",
      tier: "pro",
      price: "$29",
      period: "month",
      credits: 200,
      description: "For professionals conducting multiple job searches",
      features: [
        "200 credits per month",
        "~40 job prep sessions",
        "Everything in Basic",
        "Advanced skill gap analysis",
        "Custom preparation roadmaps",
        "Priority support",
        "Early access to new features",
      ],
      cta: "Go Pro",
      icon: Crown,
      gradient: "gradient-secondary",
    },
  ];

  const creditPacks = [
    {
      id: "pack_25",
      credits: 25,
      price: 5,
      description: "Small boost",
      savings: null,
    },
    {
      id: "pack_60",
      credits: 60,
      price: 10,
      description: "Best value",
      savings: "20% bonus",
      popular: true,
    },
    {
      id: "pack_150",
      credits: 150,
      price: 20,
      description: "Power user",
      savings: "50% bonus",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 code-pattern opacity-30" />
        <div className="absolute inset-0 noise-overlay" />
        <div className="absolute top-10 right-10 w-96 h-96 gradient-primary rounded-full blur-3xl opacity-20" />

        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-primary/30 text-sm font-medium text-primary mb-6">
              <Sparkles className="w-4 h-4" />
              Flexible Pricing
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Choose Your{" "}
              <span className="gradient-text">Interview Success</span> Plan
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Get AI-powered job preparation with flexible pricing. Pay as you go or subscribe for the best value.
            </p>
          </div>
        </div>
      </section>

      {/* Subscription Tiers */}
      <section className="py-16">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Subscription Plans</h2>
            <p className="text-lg text-muted-foreground">
              Monthly credits that reset each billing period
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {subscriptionTiers.map((plan) => (
              <div
                key={plan.tier}
                className="group relative rounded-2xl p-[2px] bg-gradient-to-br from-border/50 via-border/30 to-border/50 hover:from-primary/60 hover:via-primary/40 hover:to-accent/60 transition-all duration-500 shadow-sm hover:shadow-xl"
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                    <span className="inline-flex items-center gap-1 px-4 py-1 rounded-full bg-gradient-to-r from-primary to-accent text-white text-sm font-semibold shadow-lg">
                      <Zap className="w-3 h-3 fill-white" />
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="glass rounded-[14px] p-8 h-full relative bg-background/95 backdrop-blur-xl">
                  <div className="absolute inset-0 rounded-[14px] shadow-inner opacity-0 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none" />
                  <div className="absolute inset-0 gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
                  <div className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl bg-gradient-to-br from-primary/30 via-transparent to-accent/30 -z-10" />

                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="mb-6">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                        <plan.icon className="w-7 h-7 text-primary" />
                      </div>
                    </div>

                    {/* Plan Details */}
                    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-4xl font-bold gradient-text">{plan.price}</span>
                      <span className="text-muted-foreground">/{plan.period}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>

                    {/* Credits Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-primary/30 text-sm font-medium mb-6">
                      <CreditCard className="w-4 h-4 text-primary" />
                      {plan.credits} credits/month
                    </div>

                    {/* Features */}
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    {plan.disabled ? (
                      <button
                        disabled
                        className="w-full py-3 rounded-full font-semibold bg-muted text-muted-foreground cursor-not-allowed"
                      >
                        {plan.cta}
                      </button>
                    ) : (
                      <CheckoutButton
                        type="subscription"
                        options={{ tier: plan.tier }}
                        label={plan.cta}
                        popular={plan.popular}
                        className={`w-full py-3 rounded-full font-semibold transition-all duration-300 ${
                          plan.popular
                            ? "gradient-primary text-white shadow-md hover:shadow-lg hover:scale-105"
                            : "border-2 border-border hover:bg-muted"
                        }`}
                      />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* One-Time Credit Packs */}
      <section className="py-16 bg-muted/20">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">One-Time Credit Packs</h2>
            <p className="text-lg text-muted-foreground">
              Credits that never expire - perfect for occasional use
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {creditPacks.map((pack) => (
              <div
                key={pack.id}
                className="group relative rounded-2xl p-[2px] bg-gradient-to-br from-border/50 via-border/30 to-border/50 hover:from-primary/60 hover:via-primary/40 hover:to-accent/60 transition-all duration-500 shadow-sm hover:shadow-xl"
              >
                {pack.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-yellow-500/90 text-white text-xs font-semibold shadow-lg">
                      Best Value
                    </span>
                  </div>
                )}

                <div className="glass rounded-[14px] p-6 h-full relative bg-background/95 backdrop-blur-xl">
                  <div className="absolute inset-0 rounded-[14px] shadow-inner opacity-0 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none" />
                  <div className="absolute inset-0 gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />

                  <div className="relative z-10 text-center">
                    <div className="text-5xl font-bold gradient-text mb-2">
                      {pack.credits}
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">Credits</p>

                    {pack.savings && (
                      <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
                        {pack.savings}
                      </div>
                    )}

                    <div className="text-3xl font-bold mb-2">${pack.price}</div>
                    <p className="text-sm text-muted-foreground mb-6">{pack.description}</p>

                    <CheckoutButton
                      type="credits"
                      options={{ creditPackId: pack.id }}
                      label="Purchase"
                      className="w-full py-3 rounded-full font-semibold border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credit Usage Info */}
      <section className="py-16">
        <div className="container max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="glass rounded-2xl p-8 border border-border/50">
            <h3 className="text-2xl font-bold mb-6 text-center">How Credits Work</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">5</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Job Prep Generation</h4>
                  <p className="text-sm text-muted-foreground">
                    Full interview preparation with questions, challenges, and roadmap
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full gradient-secondary flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">3</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Tailored Resume</h4>
                  <p className="text-sm text-muted-foreground">
                    ATS-optimized resume with skill gap analysis
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
