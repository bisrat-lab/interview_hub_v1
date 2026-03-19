import { Suspense } from "react";
import JobPrepForm from "@/components/ai/JobPrepForm";
import { Sparkles, Target, Code, Lightbulb, History } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI-Powered Job Interview Preparation | DevVlt",
  description: "Get personalized interview preparation powered by AI. Paste a job description and your resume to receive targeted interview questions, coding challenges, skill gap analysis, and a customized preparation roadmap.",
  keywords: "AI interview prep, job interview preparation, AI interview questions, coding challenges, skill gap analysis, interview preparation tool, AI career coaching, technical interview prep, personalized interview prep, AI job prep",
  robots: "index, follow",
  alternates: {
    canonical: "https://devvlt.com/ai/job-prep",
  },
  openGraph: {
    title: "AI-Powered Job Interview Preparation - DevVlt",
    description: "Get AI-generated interview questions, coding challenges, and personalized preparation roadmap based on any job description and your resume.",
    url: "https://devvlt.com/ai/job-prep",
    type: "website",
    images: [
      {
        url: "https://devvlt.com/images/og-ai-job-prep.jpg",
        width: 1200,
        height: 630,
        alt: "DevVlt AI Job Interview Preparation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI-Powered Job Interview Preparation - DevVlt",
    description: "Get personalized interview prep with AI-generated questions, coding challenges, and skill analysis.",
    images: "https://devvlt.com/images/og-ai-job-prep.jpg",
  },
};

export default function JobPrepPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        {/* Background Elements */}
        <div className="absolute inset-0 code-pattern opacity-30" />
        <div className="absolute inset-0 noise-overlay" />
        <div className="absolute top-10 right-10 w-96 h-96 gradient-primary rounded-full blur-3xl opacity-20 animate-float" />

        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full surface-2 border border-border animate-scale-in">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-muted-foreground">
                AI-Powered Interview Preparation
              </span>
            </div>

            {/* Title */}
            <h1 className="text-display text-foreground">
              Prepare for Your{" "}
              <span className="gradient-text">Dream Job Interview</span>
            </h1>

            {/* Description */}
            <p className="text-xl text-muted-foreground leading-relaxed">
              Paste a job description and your resume. Get AI-generated interview questions,
              coding challenges, skill gap analysis, and a personalized preparation roadmap.
            </p>

            {/* View History Button */}
            <div className="flex justify-center pt-4">
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full px-6 border-2 hover:bg-muted transition-all duration-300"
              >
                <Link href="/ai/job-prep/history" className="flex items-center gap-2">
                  <History className="w-5 h-5" />
                  View Past Sessions
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 border-b border-border">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Target,
                title: "Extracted Skills",
                description: "AI identifies key skills from the job description",
              },
              {
                icon: Sparkles,
                title: "Interview Questions",
                description: "10-15 targeted questions with detailed answers",
              },
              {
                icon: Code,
                title: "Coding Challenges",
                description: "Practical coding tasks relevant to the role",
              },
              {
                icon: Lightbulb,
                title: "Skill Gap Analysis",
                description: "Compare your resume vs job requirements",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="glass rounded-2xl p-6 border-2 border-border/50 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              </div>
            }
          >
            <JobPrepForm />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
