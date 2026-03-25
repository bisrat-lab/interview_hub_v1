import { getCurrentUserRole } from "@/lib/clerk/getCurentRole";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  PlusCircle,
  Award,
  Star,
  CreditCard,
  Sparkles,
  Zap,
  Crown,
  ArrowRight,
  Target,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Briefcase
} from "lucide-react";
import Link from "next/link";
import React from "react";
import { fetchCurrentUserQuestions } from "@/lib/user/action/userPost";
import { currentUser } from "@clerk/nextjs/server";
import { getRewardLevel } from "@/components/user/RewardLevel";
import { Metadata } from "next";
import { getUserCredits } from "@/lib/billing/credits";

export const metadata: Metadata = {
  title: "My Hub - DevVlt Interview Dashboard",
  description: "Track your interview prep progress with DevVlt’s My Hub.",
  keywords: "interview dashboard, DevVlt hub, prep tracking",
  openGraph: {
    title: "My Hub - DevVlt",
    description: "Manage your interview prep in one place with DevVlt.",
    url: "https://devvlt.com/hub",
    type: "website",
  },
  robots: "noindex, follow", // Private page, not for indexing
};

const UserPostsPage = async () => {
  const user = await currentUser();
  const { userMongoId } = await getCurrentUserRole();
  const { questions, totalPoints } = await fetchCurrentUserQuestions(userMongoId);
  const { level, icon } = getRewardLevel(totalPoints);

  // Fetch user credits
  let credits: { total: number; purchased: number; subscription: number; tier: "free" | "basic" | "pro" } = {
    total: 0,
    purchased: 0,
    subscription: 0,
    tier: "free"
  };
  try {
    credits = await getUserCredits(userMongoId as string);
  } catch (error) {
    console.error("Error fetching credits:", error);
  }

  const tierConfig = {
    free: { icon: Sparkles, label: "Free Tier", color: "text-gray-500", bgColor: "bg-gray-500/10", gradient: "from-gray-400 to-gray-600" },
    basic: { icon: Zap, label: "Basic Plan", color: "text-emerald-500", bgColor: "bg-emerald-500/10", gradient: "from-emerald-400 to-teal-500" },
    pro: { icon: Crown, label: "Pro Plan", color: "text-purple-500", bgColor: "bg-purple-500/10", gradient: "from-purple-400 to-pink-500" },
  };

  const tierInfo = tierConfig[credits.tier];
  const TierIcon = tierInfo.icon;

  // Calculate post statistics
  const approvedPosts = questions.filter(q => q.status === "Approved").length;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Gradient Background */}
      <section className="relative overflow-hidden border-b border-border">
        {/* Background Elements */}
        <div className="absolute inset-0 code-pattern opacity-30" />
        <div className="absolute inset-0 noise-overlay" />
        <div className="absolute top-10 right-10 w-96 h-96 gradient-primary rounded-full blur-3xl opacity-20 animate-float" />
        <div className="absolute bottom-10 left-10 w-72 h-72 gradient-secondary rounded-full blur-3xl opacity-15 animate-float" style={{ animationDelay: "2s" }} />

        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 relative z-10">
          {/* Back Button */}
          <Button
            asChild
            variant="ghost"
            className="mb-8 rounded-full px-4 py-2 hover:bg-primary/5 transition-all duration-200"
          >
            <Link href="/interview" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back to Interviews</span>
            </Link>
          </Button>

          <div className="max-w-5xl space-y-6">
            {/* Welcome Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full surface-2 border border-border animate-scale-in">
              <Briefcase className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-muted-foreground">
                Dashboard
              </span>
            </div>

            {/* Greeting */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3 tracking-tight">
                Welcome back,{" "}
                <span className="gradient-text capitalize">{user?.firstName}!</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
                Track your interview preparation progress, manage AI credits, and share your experiences with the community.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
              {[
                { label: "Reward Points", value: totalPoints.toString(), icon: Award, color: "text-yellow-500" },
                { label: "Total Posts", value: questions.length.toString(), icon: FileText, color: "text-primary" },
                { label: "Approved", value: approvedPosts.toString(), icon: CheckCircle, color: "text-green-500" },
                { label: "AI Credits", value: credits.total.toString(), icon: Sparkles, color: "text-purple-500" },
              ].map((stat, index) => (
                <div key={index} className="glass rounded-2xl p-6 border border-border/50 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                  </div>
                  <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Action Button */}
            <div className="pt-4">
              <Button
                asChild
                size="lg"
                className="gradient-primary text-white rounded-full px-8 py-6 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <Link href="/interview/by-profession/new" className="flex items-center gap-2">
                  <PlusCircle className="w-5 h-5" />
                  Share Interview Question
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16">
        {/* Reward Level & Credits Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {/* Reward Level Card */}
          <div className="group relative rounded-2xl p-[2px] bg-gradient-to-br from-border/50 via-border/30 to-border/50 hover:from-yellow-500/60 hover:via-yellow-400/40 hover:to-amber-500/60 transition-all duration-500 shadow-sm hover:shadow-xl">
            <div className="glass rounded-[14px] p-6 transition-all duration-300 group-hover:-translate-y-2 overflow-hidden h-full relative bg-background/95 backdrop-blur-xl">
              {/* Inner shadow for depth */}
              <div className="absolute inset-0 rounded-[14px] shadow-inner opacity-0 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none" />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Glow effect */}
              <div className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl bg-gradient-to-br from-yellow-500/30 via-transparent to-amber-500/30 -z-10" />

              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-foreground">Reward Level</h3>
                  <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                    <Award className="w-6 h-6 text-yellow-500" />
                  </div>
                </div>

                <div className="text-center py-6">
                  <div className="text-6xl mb-2">{icon}</div>
                  <Badge className="text-base py-2 px-4 bg-yellow-500/90 text-white hover:bg-yellow-600 border-0 shadow-lg">
                    {level}
                  </Badge>
                </div>

                <div className="mt-6 p-4 rounded-xl bg-muted/50 border border-border/50">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Next Level</span>
                    <span className="text-sm font-semibold text-foreground">
                      {totalPoints < 20 ? "20" : totalPoints < 50 ? "50" : totalPoints < 100 ? "100" : totalPoints < 200 ? "200" : totalPoints < 500 ? "500" : totalPoints < 1000 ? "1000" : "Max"} points
                    </span>
                  </div>
                  <div className="mt-2 h-2 bg-border rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-yellow-400 to-amber-500 transition-all duration-500"
                      style={{
                        width: `${totalPoints < 20 ? (totalPoints / 20) * 100 : totalPoints < 50 ? ((totalPoints - 20) / 30) * 100 : totalPoints < 100 ? ((totalPoints - 50) / 50) * 100 : totalPoints < 200 ? ((totalPoints - 100) / 100) * 100 : totalPoints < 500 ? ((totalPoints - 200) / 300) * 100 : totalPoints < 1000 ? ((totalPoints - 500) / 500) * 100 : 100}%`
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* AI Credits Card */}
          <div className="group relative rounded-2xl p-[2px] bg-gradient-to-br from-border/50 via-border/30 to-border/50 hover:from-primary/60 hover:via-primary/40 hover:to-accent/60 transition-all duration-500 shadow-sm hover:shadow-xl">
            <div className="glass rounded-[14px] p-6 transition-all duration-300 group-hover:-translate-y-2 overflow-hidden h-full relative bg-background/95 backdrop-blur-xl">
              {/* Inner shadow for depth */}
              <div className="absolute inset-0 rounded-[14px] shadow-inner opacity-0 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none" />

              {/* Gradient overlay */}
              <div className="absolute inset-0 gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />

              {/* Glow effect */}
              <div className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl bg-gradient-to-br from-primary/30 via-transparent to-accent/30 -z-10" />

              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-foreground">AI Credits</h3>
                  <div className={`w-12 h-12 rounded-xl ${tierInfo.bgColor} flex items-center justify-center`}>
                    <CreditCard className={`w-6 h-6 ${tierInfo.color}`} />
                  </div>
                </div>

                {/* Total Credits Display */}
                <div className="text-center py-4">
                  <div className="text-5xl font-bold gradient-text mb-2">{credits.total}</div>
                  <p className="text-sm text-muted-foreground">Total Credits Available</p>
                </div>

                {/* Credit Breakdown */}
                <div className="grid grid-cols-2 gap-3 my-6">
                  <div className="p-3 rounded-xl bg-muted/50 border border-border/50 text-center">
                    <div className="text-2xl font-bold text-foreground">{credits.subscription}</div>
                    <div className="text-xs text-muted-foreground mt-1">Subscription</div>
                  </div>
                  <div className="p-3 rounded-xl bg-muted/50 border border-border/50 text-center">
                    <div className="text-2xl font-bold text-foreground">{credits.purchased}</div>
                    <div className="text-xs text-muted-foreground mt-1">Purchased</div>
                  </div>
                </div>

                {/* Tier Badge */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-muted/50 border border-border/50 mb-4">
                  <span className="text-sm text-muted-foreground">Current Plan</span>
                  <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${tierInfo.bgColor}`}>
                    <TierIcon className={`w-4 h-4 ${tierInfo.color}`} />
                    <span className={`text-sm font-semibold ${tierInfo.color}`}>{tierInfo.label}</span>
                  </div>
                </div>

                {/* Action Button */}
                <Button asChild className="w-full gradient-primary text-white rounded-full font-semibold shadow-md hover:shadow-lg transition-all duration-300">
                  <Link href="/pricing" className="flex items-center justify-center gap-2">
                    Manage Credits
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* AI Features Card */}
          <div className="group relative rounded-2xl p-[2px] bg-gradient-to-br from-border/50 via-border/30 to-border/50 hover:from-purple-500/60 hover:via-purple-400/40 hover:to-pink-500/60 transition-all duration-500 shadow-sm hover:shadow-xl">
            <div className="glass rounded-[14px] p-6 transition-all duration-300 group-hover:-translate-y-2 overflow-hidden h-full relative bg-background/95 backdrop-blur-xl">
              {/* Inner shadow for depth */}
              <div className="absolute inset-0 rounded-[14px] shadow-inner opacity-0 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none" />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Glow effect */}
              <div className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl bg-gradient-to-br from-purple-500/30 via-transparent to-pink-500/30 -z-10" />

              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-foreground">AI Features</h3>
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-purple-500" />
                  </div>
                </div>

                <div className="space-y-3">
                  {/* Job Prep */}
                  <Link href="/ai/job-prep" className="group/item block">
                    <div className="p-4 rounded-xl bg-muted/50 border border-border/50 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Target className="w-4 h-4 text-primary" />
                            <h4 className="font-semibold text-foreground group-hover/item:text-primary transition-colors">
                              AI Job Prep
                            </h4>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Get personalized interview preparation
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className="text-sm font-semibold text-primary">5 credits</span>
                          <ArrowRight className="w-4 h-4 text-muted-foreground group-hover/item:text-primary transition-colors" />
                        </div>
                      </div>
                    </div>
                  </Link>

                  {/* View History */}
                  <Link href="/ai/job-prep/history" className="group/item block">
                    <div className="p-4 rounded-xl bg-muted/50 border border-border/50 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Clock className="w-4 h-4 text-teal-500" />
                            <h4 className="font-semibold text-foreground group-hover/item:text-primary transition-colors">
                              Prep History
                            </h4>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            View your past preparation sessions
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover/item:text-primary transition-colors self-center" />
                      </div>
                    </div>
                  </Link>

                  {/* Upgrade CTA for Free Tier */}
                  {credits.tier === "free" && (
                    <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/30">
                      <p className="text-sm text-foreground mb-3 font-medium">
                        Need more credits?
                      </p>
                      <p className="text-xs text-muted-foreground mb-3">
                        Upgrade to get 50-200 credits per month plus exclusive features!
                      </p>
                      <Button asChild variant="outline" size="sm" className="w-full rounded-full border-primary text-primary hover:bg-primary/5">
                        <Link href="/pricing" className="flex items-center justify-center gap-2">
                          View Plans
                          <Crown className="w-3 h-3" />
                        </Link>
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Posts Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">My Interview Posts</h2>
            <p className="text-muted-foreground">Questions you've shared with the community</p>
          </div>
          {questions.length > 0 && (
            <div className="flex items-center gap-2 px-4 py-2 rounded-full surface-2 border border-border">
              <FileText className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">{questions.length} Posts</span>
            </div>
          )}
        </div>

        {/* Posts Grid */}
        {questions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {questions.map((question, i) => {
              const statusConfig = {
                Approved: {
                  icon: CheckCircle,
                  color: "text-green-500",
                  bgColor: "bg-green-500/10",
                  borderColor: "border-green-500/30",
                  label: "Approved",
                },
                Pending: {
                  icon: Clock,
                  color: "text-yellow-500",
                  bgColor: "bg-yellow-500/10",
                  borderColor: "border-yellow-500/30",
                  label: "Under Review",
                },
                Rejected: {
                  icon: XCircle,
                  color: "text-red-500",
                  bgColor: "bg-red-500/10",
                  borderColor: "border-red-500/30",
                  label: "Rejected",
                },
              };

              const status = statusConfig[question.status as keyof typeof statusConfig] || statusConfig.Pending;
              const StatusIcon = status.icon;

              return (
                <div
                  key={i}
                  className="group relative rounded-2xl p-[2px] bg-gradient-to-br from-border/50 via-border/30 to-border/50 hover:from-primary/60 hover:via-primary/40 hover:to-accent/60 transition-all duration-500 shadow-sm hover:shadow-xl"
                >
                  <div className="glass rounded-[14px] p-6 transition-all duration-300 group-hover:-translate-y-2 overflow-hidden h-full relative bg-background/95 backdrop-blur-xl flex flex-col">
                    {/* Inner shadow for depth */}
                    <div className="absolute inset-0 rounded-[14px] shadow-inner opacity-0 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none" />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />

                    {/* Glow effect */}
                    <div className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl bg-gradient-to-br from-primary/30 via-transparent to-accent/30 -z-10" />

                    {/* Content */}
                    <div className="relative z-10 flex flex-col h-full">
                      {/* Status Badge */}
                      <div className="flex items-center justify-between mb-4">
                        <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${status.bgColor} border ${status.borderColor}`}>
                          <StatusIcon className={`w-3 h-3 ${status.color}`} />
                          <span className={`text-xs font-semibold ${status.color}`}>
                            {status.label}
                          </span>
                        </div>
                        {question.status === "Approved" && (
                          <Badge className="bg-yellow-500/90 text-white border-0 hover:bg-yellow-600">
                            <Star className="w-3 h-3 mr-1 fill-white" /> +10
                          </Badge>
                        )}
                      </div>

                      {/* Question */}
                      <h3 className="text-lg font-bold text-foreground mb-3 line-clamp-2 leading-tight">
                        {question.question}
                      </h3>

                      {/* Answer Preview */}
                      {question.answer && (
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-3 leading-relaxed">
                          {question.answer}
                        </p>
                      )}

                      {/* Metadata */}
                      <div className="space-y-2 mt-auto pt-4 border-t border-border/50">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                            <FileText className="w-4 h-4 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs text-muted-foreground">Category</p>
                            <p className="text-sm font-semibold text-foreground truncate">
                              {question.category}
                            </p>
                          </div>
                        </div>

                        {question.company && (
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                              <Briefcase className="w-4 h-4 text-accent" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs text-muted-foreground">Company</p>
                              <p className="text-sm font-semibold text-foreground truncate">
                                {question.company}
                              </p>
                            </div>
                          </div>
                        )}

                        {question.status === "Rejected" && (
                          <div className="mt-3 p-3 rounded-lg bg-red-500/10 border border-red-500/30">
                            <p className="text-xs text-red-600 dark:text-red-400">
                              This post didn't meet our guidelines. Please review and try again with unique content.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="glass rounded-2xl p-12 text-center border-2 border-dashed border-border/50">
            <div className="w-20 h-20 rounded-full gradient-primary/10 mx-auto mb-6 flex items-center justify-center">
              <FileText className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">No Posts Yet</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Share your interview experiences with the community and earn reward points!
            </p>
            <Button
              asChild
              size="lg"
              className="gradient-primary text-white rounded-full px-8 py-6 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <Link href="/interview/by-profession/new" className="flex items-center gap-2">
                <PlusCircle className="w-5 h-5" />
                Share Your First Question
              </Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserPostsPage;
