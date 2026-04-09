import React from "react";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  Star,
  Code,
  Briefcase,
  Terminal,
  Sparkles,
  Brain,
  MessageSquare,
  Target,
  CheckCircle2,
  ArrowRight,
  PlayCircle,
  Rocket,
  Award,
  Users,
  Eye,
  Heart,
} from "lucide-react";
import { professions, tech } from "@/constants";
import Image from "next/image";
import Link from "next/link";
import StructuredData from "@/components/seo/StructuredData";
import {
  generateOrganizationSchema,
  generateWebSiteSchema,
} from "@/lib/seo/structured-data";

export const metadata: Metadata = {
  title:
    "DevVlt: AI-Powered Interview Prep for Developers | Mock Interviews & Practice",
  description:
    "Master technical interviews with AI-powered mock interviews, 10K+ curated questions, and real-time coding challenges. Get instant feedback and land your dream job faster.",
  keywords:
    "AI interview simulation, interview prep, coding challenges, developer jobs, tech interviews, AI job prep, mock interviews, technical interview practice",
  openGraph: {
    title: "DevVlt: AI-Powered Interview Prep for Developers",
    description:
      "Practice with AI mock interviews, solve coding challenges, and master 10K+ interview questions. Start free today!",
    url: "https://devvlt.com/",
    type: "website",
    images: [
      {
        url: "https://devvlt.com/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "DevVlt AI Interview Prep Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DevVlt: AI-Powered Interview Prep",
    description:
      "Master interviews with AI simulations, coding challenges, and 10K+ questions!",
    images: "https://devvlt.com/images/og-default.jpg",
  },
  robots: "index, follow",
  alternates: {
    canonical: "https://devvlt.com",
  },
};

const HomePage = () => {
  function formatViews(num: number) {
    if (num >= 1000) {
      return Math.floor(num / 100) / 10 + "K";
    }
    return num.toString();
  }
  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section - Animated Code Snippet Design */}
      <section className="relative w-full overflow-hidden border-b border-border">
        {/* Background Effects */}
        <div className="absolute inset-0 code-pattern opacity-40" />
        <div className="absolute inset-0 noise-overlay" />
        <div className="absolute top-20 right-10 w-[600px] h-[600px] gradient-primary rounded-full blur-3xl opacity-15 animate-float" />
        <div
          className="absolute bottom-20 left-10 w-[500px] h-[500px] gradient-secondary rounded-full blur-3xl opacity-15 animate-float"
          style={{ animationDelay: "2s" }}
        />

        <div className="relative z-10 container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-20 pb-24 md:pt-32 md:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column - Content */}
            <div className="space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass border border-primary/30 shadow-lg animate-fade-in-up backdrop-blur-xl">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold text-foreground">
                  AI-Powered Interview Preparation
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-primary/20 text-primary text-xs font-bold border border-primary/30">
                  NEW
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight animate-fade-in-up delay-100">
                Master Tech Interviews with{" "}
                <span className="gradient-text">AI-Powered Practice</span>
              </h1>

              {/* Subheading */}
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed animate-fade-in-up delay-200">
                Experience realistic interview simulations, get instant AI
                feedback, and access 10,000+ curated questions. Land your dream
                developer job faster.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-fade-in-up delay-300">
                <Button
                  asChild
                  size="lg"
                  className="group gradient-primary text-white rounded-full px-8 py-6 text-lg font-bold shadow-2xl hover:shadow-primary/20 transition-all duration-300 hover:scale-105"
                >
                  <Link
                    href="/ai/interview"
                    className="flex items-center gap-2"
                  >
                    <Sparkles className="w-5 h-5" />
                    Start AI Interview
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full px-8 py-6 text-lg font-semibold border-2 hover:bg-muted transition-all duration-300"
                >
                  <Link href="#features" className="flex items-center gap-2">
                    <PlayCircle className="w-5 h-5" />
                    See How It Works
                  </Link>
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center gap-6 pt-4 text-sm text-muted-foreground animate-fade-in-up delay-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span>Free forever plan</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span>10K+ active users</span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-6 pt-8 animate-fade-in-up delay-500">
                <div className="glass rounded-2xl p-6 border border-border backdrop-blur-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold gradient-text">
                        10K+
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Active Users
                      </div>
                    </div>
                  </div>
                </div>

                <div className="glass rounded-2xl p-6 border border-border backdrop-blur-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl gradient-secondary flex items-center justify-center">
                      <Target className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold gradient-text">
                        10K+
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Questions
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Animated Code Window */}
            <div className="relative lg:pl-8 animate-fade-in-up delay-300">
              {/* Mock Code Editor */}
              <div className="relative glass rounded-2xl overflow-hidden border-2 border-border/50 shadow-2xl backdrop-blur-xl">
                {/* Terminal Header */}
                <div className="flex items-center gap-2 px-4 py-3 bg-muted/50 border-b border-border">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-xs text-muted-foreground ml-2 font-mono">
                    interview-simulation.js
                  </span>
                </div>

                {/* Code Content */}
                <div className="p-6 font-mono text-sm space-y-3 bg-background/50 min-h-[400px]">
                  <div className="animate-slide-in-left delay-100">
                    <span className="text-purple-500">const</span>{" "}
                    <span className="text-blue-400">interview</span>{" "}
                    <span className="text-foreground">=</span>{" "}
                    <span className="text-yellow-500">{`{`}</span>
                  </div>
                  <div className="animate-slide-in-left delay-200 pl-4">
                    <span className="text-blue-400">type</span>
                    <span className="text-foreground">:</span>{" "}
                    <span className="text-green-400">'AI-Powered'</span>
                    <span className="text-foreground">,</span>
                  </div>
                  <div className="animate-slide-in-left delay-300 pl-4">
                    <span className="text-blue-400">difficulty</span>
                    <span className="text-foreground">:</span>{" "}
                    <span className="text-green-400">'adaptive'</span>
                    <span className="text-foreground">,</span>
                  </div>
                  <div className="animate-slide-in-left delay-400 pl-4">
                    <span className="text-blue-400">feedback</span>
                    <span className="text-foreground">:</span>{" "}
                    <span className="text-green-400">'instant'</span>
                    <span className="text-foreground">,</span>
                  </div>
                  <div className="animate-slide-in-left delay-500 pl-4">
                    <span className="text-blue-400">questions</span>
                    <span className="text-foreground">:</span>{" "}
                    <span className="text-orange-400">10000</span>
                    <span className="text-foreground">,</span>
                  </div>
                  <div className="animate-slide-in-left delay-600 pl-4">
                    <span className="text-blue-400">successRate</span>
                    <span className="text-foreground">:</span>{" "}
                    <span className="text-orange-400">90</span>
                    <span className="text-foreground">,</span>
                  </div>
                  <div className="animate-slide-in-left delay-700">
                    <span className="text-yellow-500">{`}`}</span>
                    <span className="text-foreground">;</span>
                  </div>
                  <div className="animate-slide-in-left delay-800 pt-2">
                    <span className="text-purple-500">const</span>{" "}
                    <span className="text-blue-400">result</span>{" "}
                    <span className="text-foreground">=</span>{" "}
                    <span className="text-yellow-400">startInterview</span>
                    <span className="text-foreground">(</span>
                    <span className="text-blue-400">interview</span>
                    <span className="text-foreground">);</span>
                  </div>
                  <div className="animate-slide-in-left delay-1000 pt-2 opacity-70">
                    <span className="text-muted-foreground">
                      // AI analyzing your skills...
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Tech Badges */}
              <div className="absolute -left-4 top-20 glass rounded-full px-4 py-2 shadow-lg border border-border backdrop-blur-xl animate-float hidden lg:flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-yellow-400/20 flex items-center justify-center">
                  <span className="text-xs font-bold text-yellow-500">JS</span>
                </div>
                <span className="text-xs font-semibold text-foreground">
                  JavaScript
                </span>
              </div>

              <div
                className="absolute -right-4 top-40 glass rounded-full px-4 py-2 shadow-lg border border-border backdrop-blur-xl animate-float hidden lg:flex items-center gap-2"
                style={{ animationDelay: "1s" }}
              >
                <div className="w-6 h-6 rounded bg-blue-400/20 flex items-center justify-center">
                  <span className="text-xs font-bold text-blue-500">PY</span>
                </div>
                <span className="text-xs font-semibold text-foreground">
                  Python
                </span>
              </div>

              <div
                className="absolute -left-6 bottom-32 glass rounded-full px-4 py-2 shadow-lg border border-border backdrop-blur-xl animate-float hidden lg:flex items-center gap-2"
                style={{ animationDelay: "2s" }}
              >
                <div className="w-6 h-6 rounded bg-cyan-400/20 flex items-center justify-center">
                  <span className="text-xs font-bold text-cyan-500">TS</span>
                </div>
                <span className="text-xs font-semibold text-foreground">
                  TypeScript
                </span>
              </div>

              {/* Floating Success Rate Card */}
              <div className="absolute -bottom-6 -right-6 glass rounded-2xl p-6 shadow-2xl border border-border backdrop-blur-xl animate-scale-in delay-1000 hidden lg:block">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-xl gradient-secondary flex items-center justify-center">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold gradient-text">90%</div>
                    <div className="text-xs text-muted-foreground">
                      Success Rate
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof - Company Logos */}
      <section className="py-16 border-b border-border surface-1">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-8">
            Trusted by developers at top companies
          </p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center">
            {[
              { logo: "/images/company/google.svg", alt: "Google" },
              { logo: "/images/company/microsoft.svg", alt: "Microsoft" },
              { logo: "/images/company/amazon.svg", alt: "Amazon" },
              { logo: "/images/company/apple.svg", alt: "Apple" },
              { logo: "/images/company/meta.svg", alt: "Meta" },
              { logo: "/images/company/netflix.svg", alt: "Netflix" },
            ].map((company, index) => (
              <div
                key={index}
                className="opacity-50 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
              >
                <Image
                  src={company.logo}
                  alt={company.alt}
                  width={120}
                  height={40}
                  className="object-contain h-8 w-auto"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Unified Features Section */}
      <section
        id="features"
        className="py-24 md:py-32 relative overflow-hidden"
      >
        {/* Background Effects */}
        <div className="absolute inset-0 gradient-subtle" />
        <div className="absolute inset-0 code-pattern opacity-20" />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] gradient-primary rounded-full blur-3xl opacity-10 animate-float" />
        <div
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] gradient-secondary rounded-full blur-3xl opacity-10 animate-float"
          style={{ animationDelay: "2s" }}
        />

        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-20 space-y-6 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass border border-primary/30 shadow-lg backdrop-blur-xl">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">
                Comprehensive Platform
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Everything You Need to{" "}
              <span className="gradient-text">Ace Your Interview</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              From AI-powered simulations to 10K+ curated questions - your
              complete interview prep toolkit
            </p>
          </div>

          {/* Row 1: Featured AI Cards - Enhanced Professional Design */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* AI Interview Simulation */}
            <div className="group relative">
              {/* Gradient Border Effect */}
              <div className="absolute -inset-[1px] bg-gradient-to-br from-primary/40 via-primary/20 to-transparent rounded-3xl opacity-75 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Card Content */}
              <div className="relative h-full rounded-3xl bg-background/95 dark:bg-background/90 backdrop-blur-2xl border border-border/50 dark:border-border shadow-xl group-hover:shadow-2xl transition-all duration-500">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.02] to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Inner Glow */}
                <div className="absolute inset-0 rounded-3xl shadow-[inset_0_1px_2px_rgba(255,255,255,0.1)] dark:shadow-[inset_0_1px_2px_rgba(255,255,255,0.05)]" />

                <div className="relative p-8 md:p-10">
                  {/* Icon with Enhanced Glow */}
                  <div className="relative w-20 h-20 mb-6">
                    <div className="absolute inset-0 gradient-primary rounded-2xl blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
                    <div className="relative w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform duration-300">
                      <MessageSquare className="w-9 h-9 text-white" />
                    </div>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 group-hover:gradient-text transition-all duration-300">
                    AI Interview Simulation
                  </h3>
                  <p className="text-base text-muted-foreground leading-relaxed mb-8">
                    Practice with an AI interviewer that asks follow-up
                    questions, adapts difficulty in real-time, and provides
                    detailed performance analytics.
                  </p>

                  <ul className="space-y-3.5 mb-8">
                    {[
                      "Smart follow-up questions based on your answers",
                      "Adaptive difficulty progression",
                      "Real-time feedback and scoring",
                      "Multiple interview types (Technical, Behavioral, Pressure)",
                    ].map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                        </div>
                        <span className="text-sm text-foreground/90">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/ai/interview"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full gradient-primary text-white font-semibold shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 group/btn"
                  >
                    Start AI Interview
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>

            {/* AI Job Prep Planner */}
            <div className="group relative">
              {/* Gradient Border Effect */}
              <div className="absolute -inset-[1px] bg-gradient-to-br from-secondary/40 via-secondary/20 to-transparent rounded-3xl opacity-75 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Card Content */}
              <div className="relative h-full rounded-3xl bg-background/95 dark:bg-background/90 backdrop-blur-2xl border border-border/50 dark:border-border shadow-xl group-hover:shadow-2xl transition-all duration-500">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/[0.02] to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Inner Glow */}
                <div className="absolute inset-0 rounded-3xl shadow-[inset_0_1px_2px_rgba(255,255,255,0.1)] dark:shadow-[inset_0_1px_2px_rgba(255,255,255,0.05)]" />

                <div className="relative p-8 md:p-10">
                  {/* Icon with Enhanced Glow */}
                  <div className="relative w-20 h-20 mb-6">
                    <div className="absolute inset-0 gradient-secondary rounded-2xl blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
                    <div className="relative w-20 h-20 rounded-2xl gradient-secondary flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform duration-300">
                      <Brain className="w-9 h-9 text-white" />
                    </div>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 group-hover:gradient-text transition-all duration-300">
                    AI Job Prep Planner
                  </h3>
                  <p className="text-base text-muted-foreground leading-relaxed mb-8">
                    Get a personalized study plan tailored to your target job.
                    AI analyzes the job description and creates custom questions
                    and roadmaps.
                  </p>

                  <ul className="space-y-3.5 mb-8">
                    {[
                      "AI-extracted skills from job descriptions",
                      "12-15 custom interview questions with answers",
                      "3-4 practical coding challenges",
                      "5-7 day structured preparation roadmap",
                    ].map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-secondary/10 dark:bg-secondary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-secondary" />
                        </div>
                        <span className="text-sm text-foreground/90">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/ai/job-prep"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full gradient-secondary text-white font-semibold shadow-lg hover:shadow-secondary/25 transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 group/btn"
                  >
                    Create Study Plan
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Core Practice Features - Enhanced Design */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {/* Language-Specific Prep */}
            <Link
              href="/interview/language-specific"
              className="group relative block"
            >
              {/* Gradient Border Effect */}
              <div className="absolute -inset-[1px] bg-gradient-to-br from-primary/30 via-primary/15 to-transparent rounded-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Card Content */}
              <div className="relative h-full rounded-2xl bg-background/95 dark:bg-background/90 backdrop-blur-2xl border border-border/50 dark:border-border shadow-lg group-hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                {/* FREE Badge */}
                <div className="absolute -top-3 -right-3 px-3 py-1.5 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold shadow-lg z-10 ring-2 ring-background">
                  FREE
                </div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.02] to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative p-8">
                  {/* Icon with Enhanced Glow */}
                  <div className="relative w-16 h-16 mb-6 mx-auto">
                    <div className="absolute inset-0 bg-primary/20 rounded-xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
                    <div className="relative w-16 h-16 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 dark:from-primary/20 dark:to-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-primary/20">
                      <Code className="w-8 h-8 text-primary" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-4 text-center group-hover:gradient-text transition-all duration-300">
                    Language-Specific
                  </h3>

                  <ul className="space-y-3 mb-6 text-sm">
                    {[
                      "JavaScript, Python, Java & more",
                      "Core + advanced concepts (ES6+, async, OOP)",
                      "Real interview questions per language",
                      "Common pitfalls & best practices",
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2.5">
                        <div className="w-4 h-4 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center flex-shrink-0">
                          <CheckCircle2 className="w-3 h-3 text-primary" />
                        </div>
                        <span className="text-foreground/80">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-center gap-2 text-primary font-semibold text-sm pt-4 border-t border-border/50 dark:border-border group-hover:translate-x-1 transition-transform duration-300">
                    Explore Languages
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </Link>

            {/* Role-Based Prep */}
            <Link
              href="/interview/by-profession"
              className="group relative block"
            >
              {/* Gradient Border Effect */}
              <div className="absolute -inset-[1px] bg-gradient-to-br from-secondary/30 via-secondary/15 to-transparent rounded-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Card Content */}
              <div className="relative h-full rounded-2xl bg-background/95 dark:bg-background/90 backdrop-blur-2xl border border-border/50 dark:border-border shadow-lg group-hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                {/* FREE Badge */}
                <div className="absolute -top-3 -right-3 px-3 py-1.5 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold shadow-lg z-10 ring-2 ring-background">
                  FREE
                </div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/[0.02] to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative p-8">
                  {/* Icon with Enhanced Glow */}
                  <div className="relative w-16 h-16 mb-6 mx-auto">
                    <div className="absolute inset-0 bg-secondary/20 rounded-xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
                    <div className="relative w-16 h-16 rounded-xl bg-gradient-to-br from-secondary/10 to-secondary/5 dark:from-secondary/20 dark:to-secondary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-secondary/20">
                      <Briefcase className="w-8 h-8 text-secondary" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-4 text-center group-hover:gradient-text transition-all duration-300">
                    Role-Based Prep
                  </h3>

                  <ul className="space-y-3 mb-6 text-sm">
                    {[
                      "Frontend, Backend, Full-Stack & more",
                      "Curated questions for each role",
                      "System design & real-world scenarios",
                      "What top companies actually ask",
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2.5">
                        <div className="w-4 h-4 rounded-full bg-secondary/10 dark:bg-secondary/20 flex items-center justify-center flex-shrink-0">
                          <CheckCircle2 className="w-3 h-3 text-secondary" />
                        </div>
                        <span className="text-foreground/80">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-center gap-2 text-secondary font-semibold text-sm pt-4 border-t border-border/50 dark:border-border group-hover:translate-x-1 transition-transform duration-300">
                    Select Your Role
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </Link>

            {/* Code Challenge */}
            <Link href="/code-challenge" className="group relative block">
              {/* Gradient Border Effect */}
              <div className="absolute -inset-[1px] bg-gradient-to-br from-cyan-500/30 via-cyan-500/15 to-transparent rounded-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Card Content */}
              <div className="relative h-full rounded-2xl bg-background/95 dark:bg-background/90 backdrop-blur-2xl border border-border/50 dark:border-border shadow-lg group-hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                {/* FREE Badge */}
                <div className="absolute -top-3 -right-3 px-3 py-1.5 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold shadow-lg z-10 ring-2 ring-background">
                  FREE
                </div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/[0.02] to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative p-8">
                  {/* Icon with Enhanced Glow */}
                  <div className="relative w-16 h-16 mb-6 mx-auto">
                    <div className="absolute inset-0 bg-cyan-500/20 rounded-xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
                    <div className="relative w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-500/10 to-cyan-500/5 dark:from-cyan-500/20 dark:to-cyan-500/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-cyan-500/20">
                      <Terminal className="w-8 h-8 text-cyan-500" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-4 text-center group-hover:text-cyan-500 transition-all duration-300">
                    Code Challenge
                  </h3>

                  <ul className="space-y-3 mb-6 text-sm">
                    {[
                      "Hands-on coding challenges",
                      "Auto-evaluated test cases",
                      "Time & space complexity insights",
                      "FAANG-level interview problems",
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2.5">
                        <div className="w-4 h-4 rounded-full bg-cyan-500/10 dark:bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                          <CheckCircle2 className="w-3 h-3 text-cyan-500" />
                        </div>
                        <span className="text-foreground/80">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-center gap-2 text-cyan-500 font-semibold text-sm pt-4 border-t border-border/50 dark:border-border group-hover:translate-x-1 transition-transform duration-300">
                    Start Coding Now
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works - 3 Step Process */}
      <section className="py-24 md:py-32 surface-1 relative overflow-hidden">
        <div className="absolute inset-0 code-pattern opacity-10" />

        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-20 space-y-4 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              Get Interview-Ready in{" "}
              <span className="gradient-text">3 Simple Steps</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground">
              Start practicing in minutes with our intuitive platform
            </p>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                step: "01",
                icon: Target,
                title: "Choose Your Path",
                description:
                  "Select interview type, role, or language. Paste a job description for personalized prep.",
              },
              {
                step: "02",
                icon: Brain,
                title: "Practice with AI",
                description:
                  "Answer questions, get instant feedback, and improve with adaptive difficulty.",
              },
              {
                step: "03",
                icon: Rocket,
                title: "Land Your Job",
                description:
                  "Review analytics, track progress, and ace your real interview with confidence.",
              },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                {/* Connector Line (desktop only) */}
                {idx < 2 && (
                  <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
                )}

                <div className="relative glass rounded-2xl p-8 border-2 border-border hover:border-primary/50 transition-all duration-500 h-full group hover:-translate-y-2">
                  {/* Step Number */}
                  <div className="absolute -top-4 -left-4 w-12 h-12 rounded-xl gradient-primary flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {item.step}
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl md:text-2xl font-bold text-foreground mb-4">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Language-Specific Questions Showcase */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 gradient-subtle" />
        <div className="absolute inset-0 code-pattern opacity-20" />
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] gradient-primary rounded-full blur-3xl opacity-10 animate-float" />

        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 backdrop-blur-xl">
              <Code className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">
                Free Access
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              Master Your <span className="gradient-text">Tech Stack</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Deep-dive into language-specific interview questions curated from
              top tech companies
            </p>
          </div>

          {/* Languages Grid - Top 8 */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
            {tech.slice(0, 8).map((item, index) => (
              <Link
                key={index}
                href={`/interview/language-specific/${item.category}`}
                className="group relative"
              >
                {/* Gradient Border */}
                <div className="absolute -inset-[1px] bg-gradient-to-br from-primary/20 via-primary/10 to-transparent rounded-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Card Content */}
                <div className="relative h-full rounded-2xl bg-background/95 dark:bg-background/90 backdrop-blur-2xl border border-border/50 dark:border-border shadow-lg group-hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 gradient-primary opacity-0 group-hover:opacity-[0.03] transition-opacity duration-300 rounded-2xl" />

                  <div className="relative p-6 flex flex-col items-center text-center space-y-4">
                    {/* Icon with enhanced styling */}
                    <div className="relative w-16 h-16">
                      <div className="absolute inset-0 bg-primary/10 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="relative w-16 h-16 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 dark:from-primary/15 dark:to-primary/5 border border-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Image
                          src={item.icon}
                          alt={item.title}
                          width={40}
                          height={40}
                          className="group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    </div>

                    <h3 className="text-base md:text-lg font-bold text-foreground group-hover:gradient-text transition-all duration-300">
                      {item.title}
                    </h3>

                    {/* Stats Row */}
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Code className="w-3.5 h-3.5 text-primary" />
                        <span className="font-semibold text-foreground">
                          {item.questions}
                        </span>
                      </div>
                      <div className="w-1 h-1 rounded-full bg-border" />
                      <div className="flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5" />
                        <span>{formatViews(item.views)}</span>
                      </div>
                      <div className="w-1 h-1 rounded-full bg-border" />
                      <div className="flex items-center gap-1">
                        <Heart className="w-3.5 h-3.5" />
                        <span>{formatViews(item.likes)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Arrow indicator */}
                  <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowRight className="w-4 h-4 text-primary" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center">
            <Link
              href="/interview/language-specific"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full glass border-2 border-border/50 dark:border-border hover:border-primary/50 font-semibold text-foreground hover:text-primary transition-all duration-300 hover:-translate-y-0.5 shadow-lg hover:shadow-xl backdrop-blur-xl"
            >
              View All {tech.length} Languages
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Role-Based Questions Showcase */}
      <section className="py-24 md:py-32 surface-1 relative overflow-hidden">
        <div className="absolute inset-0 code-pattern opacity-20" />
        <div
          className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] gradient-secondary rounded-full blur-3xl opacity-10 animate-float"
          style={{ animationDelay: "1s" }}
        />

        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-secondary/30 backdrop-blur-xl">
              <Briefcase className="w-4 h-4 text-secondary" />
              <span className="text-sm font-semibold text-foreground">
                Free Access
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              Ace <span className="gradient-text">Role-Based</span> Interviews
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Tailored questions for your target position from junior to senior
              roles
            </p>
          </div>

          {/* Roles Grid - Top 8 */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
            {professions.slice(0, 8).map((item, index) => (
              <Link
                key={index}
                href={`/interview/by-profession/${item.category}`}
                className="group relative"
              >
                {/* Gradient Border */}
                <div className="absolute -inset-[1px] bg-gradient-to-br from-secondary/20 via-secondary/10 to-transparent rounded-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Card Content */}
                <div className="relative h-full rounded-2xl bg-background/95 dark:bg-background/90 backdrop-blur-2xl border border-border/50 dark:border-border shadow-lg group-hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 gradient-secondary opacity-0 group-hover:opacity-[0.03] transition-opacity duration-300 rounded-2xl" />

                  <div className="relative p-6 flex flex-col items-center text-center space-y-4">
                    {/* Icon with enhanced styling */}
                    <div className="relative w-16 h-16">
                      <div className="absolute inset-0 bg-secondary/10 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="relative w-16 h-16 rounded-xl bg-gradient-to-br from-secondary/10 to-secondary/5 dark:from-secondary/15 dark:to-secondary/5 border border-secondary/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Image
                          src={item.icon}
                          alt={item.title}
                          width={40}
                          height={40}
                          className="group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    </div>

                    <h3 className="text-base md:text-lg font-bold text-foreground group-hover:gradient-text transition-all duration-300 min-h-[3rem] flex items-center">
                      {item.title}
                    </h3>

                    {/* Stats Row */}
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Briefcase className="w-3.5 h-3.5 text-secondary" />
                        <span className="font-semibold text-foreground">
                          {item.questions > 0 ? item.questions : "50+"}
                        </span>
                      </div>
                      <div className="w-1 h-1 rounded-full bg-border" />
                      <div className="flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5" />
                        <span>{formatViews(item.views)}</span>
                      </div>
                      <div className="w-1 h-1 rounded-full bg-border" />
                      <div className="flex items-center gap-1">
                        <Heart className="w-3.5 h-3.5" />
                        <span>{formatViews(item.likes)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Arrow indicator */}
                  <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowRight className="w-4 h-4 text-secondary" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center">
            <Link
              href="/interview/by-profession"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full glass border-2 border-border/50 dark:border-border hover:border-secondary/50 font-semibold text-foreground hover:text-secondary transition-all duration-300 hover:-translate-y-0.5 shadow-lg hover:shadow-xl backdrop-blur-xl"
            >
              View All {professions.length} Roles
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials - Modern Cards */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 gradient-subtle" />
        <div className="absolute inset-0 code-pattern opacity-30" />

        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              Loved by <span className="gradient-text">Developers</span>{" "}
              Worldwide
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Join thousands who've landed their dream jobs
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                name: "Aditi Kamal",
                role: "Frontend Developer @ Google",
                quote:
                  "The AI interview simulation was a game-changer. It felt exactly like my real Google interview. I got the offer!",
                rating: 5,
                avatar: "A",
              },
              {
                name: "Amanuel Zegeye",
                role: "Fullstack Developer @ Microsoft",
                quote:
                  "Best interview prep platform I've used. The adaptive difficulty and instant feedback helped me improve rapidly.",
                rating: 5,
                avatar: "A",
              },
              {
                name: "Tizita Seifu",
                role: "Backend Developer @ Amazon",
                quote:
                  "The coding challenges and detailed explanations prepared me perfectly. Aced my Amazon interviews on the first try!",
                rating: 5,
                avatar: "T",
              },
            ].map((testimonial, index) => (
              <Card
                key={index}
                className="glass border-2 border-border hover:border-primary/50 rounded-2xl transition-all duration-500 hover:-translate-y-2 backdrop-blur-xl"
              >
                <CardContent className="p-8 space-y-6">
                  {/* Stars */}
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-yellow-500 fill-yellow-500"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-foreground text-lg leading-relaxed">
                    "{testimonial.quote}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4 pt-4 border-t border-border">
                    <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-lg">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <CardTitle className="text-base font-bold text-foreground">
                        {testimonial.name}
                      </CardTitle>
                      <CardDescription className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </CardDescription>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA - Bold & Clear */}
      <section className="relative py-32 md:py-40 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 gradient-primary opacity-95" />
        <div className="absolute inset-0 code-pattern opacity-10" />
        <div className="absolute inset-0 noise-overlay" />

        {/* Animated Orbs */}
        <div className="absolute top-10 left-10 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />

        <div className="container max-w-5xl mx-auto px-4 md:px-6 lg:px-8 text-center relative z-10">
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/20">
              <Rocket className="w-4 h-4 text-white" />
              <span className="text-sm font-semibold text-white">
                Start Your Journey Today
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Ready to Ace Your
              <br className="hidden md:block" /> Next Interview?
            </h2>

            {/* Description */}
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Join 10,000+ developers who are preparing smarter and landing
              their dream jobs faster with DevVlt.
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Button
                asChild
                size="lg"
                className="bg-white text-primary hover:bg-white/90 rounded-full px-10 py-7 text-lg font-bold shadow-2xl hover:shadow-white/20 transition-all duration-300 hover:scale-105 min-w-[280px]"
              >
                <Link href="/ai/interview" className="flex items-center gap-2">
                  <Sparkles className="w-6 h-6" />
                  Start Free AI Interview
                  <ArrowRight className="w-6 h-6" />
                </Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 pt-8 text-sm text-white/80">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>Free forever</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>Start in 60 seconds</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* JSON-LD Structured Data */}
      <StructuredData
        data={[generateOrganizationSchema(), generateWebSiteSchema()]}
      />
    </div>
  );
};

export default HomePage;
