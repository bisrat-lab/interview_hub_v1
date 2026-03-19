import { Suspense } from "react";
import { getUserJobPrepSessions, getJobPrepStats } from "@/lib/action/jobPrepHistory";
import JobPrepHistoryCard from "@/components/ai/JobPrepHistoryCard";
import { ArrowLeft, Plus, Sparkles, TrendingUp, Clock, XCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Metadata } from "next";

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: "My Interview Prep History | DevVlt",
  description: "View and manage all your AI-generated interview preparation sessions. Track your progress and revisit past interview prep materials, questions, and coding challenges.",
  keywords: "interview prep history, AI interview sessions, interview preparation tracking, saved interview questions, interview prep dashboard",
  robots: "noindex, nofollow", // User-specific content should not be indexed
};

export default async function JobPrepHistoryPage() {
  const [sessionsResult, statsResult] = await Promise.all([
    getUserJobPrepSessions(20, 0),
    getJobPrepStats(),
  ]);

  const sessions = sessionsResult.success && sessionsResult.data ? sessionsResult.data : [];
  const stats = statsResult.success && 'data' in statsResult ? statsResult.data : null;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        {/* Background Elements */}
        <div className="absolute inset-0 code-pattern opacity-30" />
        <div className="absolute inset-0 noise-overlay" />
        <div className="absolute top-10 right-10 w-96 h-96 gradient-primary rounded-full blur-3xl opacity-20 animate-float" />

        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 relative z-10">
          {/* Back Button */}
          <div className="mb-6">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full px-6 border-2 hover:bg-muted transition-all duration-300"
            >
              <Link href="/ai/job-prep" className="flex items-center gap-2">
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Job Prep</span>
              </Link>
            </Button>
          </div>

          <div className="max-w-3xl space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full surface-2 border border-border animate-scale-in">
              <Clock className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-muted-foreground">
                Your Preparation History
              </span>
            </div>

            {/* Title */}
            <h1 className="text-display text-foreground">
              Interview Prep <span className="gradient-text">Sessions</span>
            </h1>

            {/* Description */}
            <p className="text-xl text-muted-foreground leading-relaxed">
              View all your AI-generated interview preparation sessions
            </p>

            {/* Stats */}
            {stats && (
              <div className="flex flex-wrap gap-6 pt-4">
                {[
                  {
                    value: stats.total.toString(),
                    label: "Total Sessions",
                    icon: Sparkles,
                    color: "text-primary",
                  },
                  {
                    value: stats.completed.toString(),
                    label: "Completed",
                    icon: TrendingUp,
                    color: "text-green-600",
                  },
                  {
                    value: stats.pending.toString(),
                    label: "Pending",
                    icon: Clock,
                    color: "text-yellow-600",
                  },
                  {
                    value: stats.failed.toString(),
                    label: "Failed",
                    icon: XCircle,
                    color: "text-red-600",
                  },
                ].map((stat, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full gradient-primary" />
                    <div>
                      <div className={`text-2xl font-bold ${stat.color}`}>
                        {stat.value}
                      </div>
                      <div className="text-sm text-muted-foreground flex items-center gap-1">
                        <stat.icon className="w-3 h-3" />
                        {stat.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Create New Button */}
            <div className="pt-4">
              <Button
                asChild
                size="lg"
                className="gradient-primary text-white rounded-full px-8 py-6 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <Link href="/ai/job-prep" className="flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  Create New Preparation
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Sessions Grid */}
      <section className="py-16">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              </div>
            }
          >
            {sessions.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-20 h-20 rounded-full glass mx-auto mb-4 flex items-center justify-center">
                  <Sparkles className="w-10 h-10 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  No Sessions Yet
                </h3>
                <p className="text-muted-foreground mb-6">
                  Create your first AI-powered interview preparation
                </p>
                <Button
                  asChild
                  size="lg"
                  className="gradient-primary text-white rounded-full px-8 py-6"
                >
                  <Link href="/ai/job-prep" className="flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    Get Started
                  </Link>
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sessions.map((session: any) => (
                  <JobPrepHistoryCard
                    key={session.id}
                    id={session.id}
                    jobRole={session.jobRole}
                    jobDescription={session.jobDescription}
                    status={session.status}
                    createdAt={session.createdAt}
                    generatedAt={session.generatedAt}
                    skillsCount={session.skillsCount}
                  />
                ))}
              </div>
            )}
          </Suspense>
        </div>
      </section>
    </div>
  );
}
