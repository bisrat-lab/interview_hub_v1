import { SignIn } from "@clerk/nextjs";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Code2, Sparkles, TrendingUp, Users, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Sign In to DevVlt - Access Interview Prep",
  description: "Log in to DevVlt to start mastering coding & interview skills now!",
  keywords: "DevVlt login, interview prep sign in, developer account",
  openGraph: {
    title: "Sign In to DevVlt",
    description: "Access your interview prep hub by signing in to DevVlt.",
    url: "https://devvlt.com/sign-in",
    type: "website",
  },
  robots: "noindex, follow",
};

const SignInPage = () => {
  return (
    <section className="min-h-screen w-full bg-background flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 code-pattern opacity-30" />
      <div className="absolute inset-0 noise-overlay" />
      <div className="absolute top-20 right-10 w-96 h-96 gradient-primary rounded-full blur-3xl opacity-20 animate-float" />
      <div className="absolute bottom-20 left-10 w-80 h-80 gradient-secondary rounded-full blur-3xl opacity-20 animate-float delay-300" style={{animationDelay: '1.5s'}} />

      <div className="container max-w-6xl mx-auto px-4 py-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Section - Branding & Features */}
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
                Welcome Back to Your{" "}
                <span className="gradient-text">Interview Success</span> Journey
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Continue mastering interview skills with our curated questions, coding
                challenges, and expert guidance.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-4">
              {[
                {
                  icon: <Sparkles className="w-5 h-5" />,
                  title: "10,000+ Questions",
                  description: "Curated from top tech companies",
                },
                {
                  icon: <Zap className="w-5 h-5" />,
                  title: "Live Code Editor",
                  description: "Practice with instant feedback",
                },
                {
                  icon: <TrendingUp className="w-5 h-5" />,
                  title: "Track Progress",
                  description: "Monitor your improvement",
                },
                {
                  icon: <Users className="w-5 h-5" />,
                  title: "Join Community",
                  description: "Learn with developers worldwide",
                },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-2xl surface-2 border border-border/50 hover:border-primary/50 transition-all duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${300 + index * 100}ms` }}
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-4">
              {[
                { value: "50K+", label: "Users" },
                { value: "90%", label: "Success Rate" },
                { value: "200+", label: "Companies" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Section - Sign In Form */}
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
                  Sign In
                </h2>
                <p className="text-muted-foreground">
                  Access your account or{" "}
                  <Link
                    href="/sign-up"
                    className="text-primary font-semibold hover:underline"
                  >
                    create a new one
                  </Link>
                </p>
              </div>

              {/* Clerk SignIn Component */}
              <div className="flex justify-center">
                <SignIn
                  routing="path"
                  path="/sign-in"
                  signUpUrl="/sign-up"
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
                  By signing in, you agree to our{" "}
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

            {/* Mobile Stats */}
            <div className="lg:hidden grid grid-cols-3 gap-4 mt-8">
              {[
                { value: "50K+", label: "Users" },
                { value: "90%", label: "Success Rate" },
                { value: "200+", label: "Companies" },
              ].map((stat, index) => (
                <div key={index} className="text-center glass rounded-2xl p-4 border border-border/50">
                  <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignInPage;
