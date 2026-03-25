import { SignUp } from "@clerk/nextjs";
import { Metadata } from "next";
import Link from "next/link";
import React from "react";
import { CheckCircle2, Code2, Rocket, Shield, Target } from "lucide-react";

export const metadata: Metadata = {
  title: "Sign Up for DevVlt - Free Interview Prep",
  description: "Join DevVlt for free and ace your tech interviews with our tools!",
  keywords: "DevVlt sign up, free interview prep, developer registration",
  openGraph: {
    title: "Sign Up for DevVlt",
    description: "Start your interview prep journey with a free DevVlt account.",
    url: "https://devvlt.com/sign-up",
    type: "website",
  },
  robots: "noindex, follow",
};

const SignUpPage = () => {
  return (
    <section className="min-h-screen w-full bg-background flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 code-pattern opacity-30" />
      <div className="absolute inset-0 noise-overlay" />
      <div className="absolute top-20 right-10 w-96 h-96 gradient-primary rounded-full blur-3xl opacity-20 animate-float" />
      <div className="absolute bottom-20 left-10 w-80 h-80 gradient-secondary rounded-full blur-3xl opacity-20 animate-float delay-300" style={{animationDelay: '1.5s'}} />

      <div className="container max-w-6xl mx-auto px-4 py-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Section - Benefits */}
          <div className="hidden lg:block space-y-8 animate-fade-in-up">
            {/* Logo */}
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Code2 className="w-8 h-8 text-white" />
              </div>
              <span className="text-2xl font-bold text-display gradient-text">DevVlt</span>
            </Link>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-heading text-foreground">
                Start Your Journey to{" "}
                <span className="gradient-text">Interview Success</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Join thousands of developers who've landed their dream jobs with our
                comprehensive interview preparation platform.
              </p>
            </div>

            {/* Benefits */}
            <div className="space-y-4">
              {[
                {
                  icon: <CheckCircle2 className="w-5 h-5" />,
                  title: "Free Forever",
                  description: "No credit card required. Full access to core features.",
                },
                {
                  icon: <Target className="w-5 h-5" />,
                  title: "Personalized Learning",
                  description: "Track progress and get tailored recommendations.",
                },
                {
                  icon: <Rocket className="w-5 h-5" />,
                  title: "Instant Access",
                  description: "Start practicing immediately after signup.",
                },
                {
                  icon: <Shield className="w-5 h-5" />,
                  title: "Secure & Private",
                  description: "Your data is encrypted and never shared.",
                },
              ].map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-2xl surface-2 border border-border/50 hover:border-primary/50 transition-all duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${300 + index * 100}ms` }}
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Proof */}
            <div className="p-6 rounded-2xl surface-2 border border-border/50">
              <div className="flex items-center gap-4 mb-3">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full gradient-primary border-2 border-background flex items-center justify-center text-white font-semibold text-sm"
                    >
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">
                    Join 50,000+ developers
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Already preparing with DevVlt
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Section - Sign Up Form */}
          <div className="w-full animate-fade-in-up delay-200">
            {/* Mobile Logo */}
            <Link href="/" className="lg:hidden inline-flex items-center gap-3 mb-8 group">
              <div className="w-12 h-12 rounded-2xl gradient-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Code2 className="w-7 h-7 text-white" />
              </div>
              <span className="text-2xl font-bold text-display gradient-text">DevVlt</span>
            </Link>

            <div className="glass rounded-3xl p-8 md:p-10 backdrop-blur-xl border-2 border-border/50 shadow-2xl">
              {/* Header */}
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-heading text-foreground mb-3">
                  Create Account
                </h2>
                <p className="text-muted-foreground">
                  Already have an account?{" "}
                  <Link
                    href="/sign-in"
                    className="text-primary font-semibold hover:underline"
                  >
                    Sign in
                  </Link>
                </p>
              </div>

              {/* Clerk SignUp Component */}
              <div className="flex justify-center">
                <SignUp
                  routing="path"
                  path="/sign-up"
                  signInUrl="/sign-in"
                  afterSignUpUrl="/interview"
                  afterSignInUrl="/interview"
                  appearance={{
                    elements: {
                      rootBox: "w-full",
                      card: "bg-transparent shadow-none",
                      headerTitle: "hidden",
                      headerSubtitle: "hidden",
                      socialButtonsBlockButton:
                        "bg-card hover:bg-accent/10 border-2 border-border text-foreground font-medium transition-all duration-300 hover:border-primary/50",
                      socialButtonsBlockButtonText: "font-semibold",
                      formFieldInput:
                        "bg-card border-2 border-border rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300",
                      formButtonPrimary:
                        "gradient-primary text-white font-semibold rounded-xl py-3 hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl",
                      footerActionLink: "text-primary font-semibold hover:underline",
                      identityPreviewText: "text-foreground",
                      formFieldLabel: "text-foreground font-medium",
                      dividerLine: "bg-border",
                      dividerText: "text-muted-foreground",
                    },
                  }}
                />
              </div>

              {/* Footer Links */}
              <div className="mt-8 pt-6 border-t border-border text-center text-sm text-muted-foreground">
                <p>
                  By signing up, you agree to our{" "}
                  <Link href="/terms-conditions" className="text-primary hover:underline">
                    Terms
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy-policy" className="text-primary hover:underline">
                    Privacy Policy
                  </Link>
                </p>
              </div>
            </div>

            {/* Mobile Benefits */}
            <div className="lg:hidden mt-8 space-y-3">
              {[
                "10,000+ curated interview questions",
                "Live code editor with instant feedback",
                "Track your progress and improvement",
              ].map((benefit, index) => (
                <div key={index} className="flex items-center gap-3 glass rounded-2xl p-4 border border-border/50">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignUpPage;
