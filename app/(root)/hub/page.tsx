import { getCurrentUserRole } from "@/lib/clerk/getCurentRole";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronLeft, PlusCircle, Award, Star, CreditCard, Sparkles, Zap, Crown, ArrowRight } from "lucide-react";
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
  const { userId } = await getCurrentUserRole();
  const { questions, totalPoints } = await fetchCurrentUserQuestions(userId);
  const { level, icon } = getRewardLevel(totalPoints);

  // Fetch user credits
  let credits = { total: 0, purchased: 0, subscription: 0, tier: "free" as const };
  try {
    credits = await getUserCredits(userId as string);
  } catch (error) {
    console.error("Error fetching credits:", error);
  }

  const tierConfig = {
    free: { icon: Sparkles, label: "Free", color: "text-gray-500", bgColor: "bg-gray-500/10" },
    basic: { icon: Zap, label: "Basic", color: "text-emerald-500", bgColor: "bg-emerald-500/10" },
    pro: { icon: Crown, label: "Pro", color: "text-blue-500", bgColor: "bg-blue-500/10" },
  };

  const tierInfo = tierConfig[credits.tier];
  const TierIcon = tierInfo.icon;

  return (
    <section className="bg-gray-50 dark:bg-gray-900 min-h-screen antialiased md:py-12 py-8">
      <div className="container max-w-7xl mx-auto px-3 md:px-6 lg:px-8">
        {/* Back Button */}
        <Button
          asChild
          variant="outline"
          className="mb-8 rounded-full border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300"
        >
          <Link href="/interview/by-profession">
            <ChevronLeft className="mr-2 w-5 h-5" /> Go Back
          </Link>
        </Button>

        {/* Dashboard Header */}
        <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 md:p-8 p-4 rounded-xl shadow-2xl mb-12 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/grid-pattern.png')] opacity-10" />
          <div className="relative z-10">
            {/* Greeting */}
            <h1 className="text-3xl md:text-4xl font-extrabold mb-3 capitalize tracking-tight">
              Welcome Back, {user?.firstName}!
            </h1>
            <p className="text-gray-100 text-sm md:text-base mb-6 max-w-2xl">
              Share interview experiences, earn points, and level up your coding
              journey!
            </p>

            {/* Reward Points and Level */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white/10 p-6 rounded-lg backdrop-blur-sm shadow-inner">
              {/* Points */}
              <div className="flex flex-col items-center text-center">
                <h2 className="text-lg font-semibold text-gray-50">
                  Reward Points
                </h2>
                <p className="text-5xl font-bold mt-3 flex items-center gap-3">
                  <Award className="w-10 h-10 text-yellow-400 animate-pulse" />{" "}
                  {totalPoints}
                </p>
                <p className="text-sm text-gray-100 mt-2">
                  Next level at{" "}
                  {totalPoints < 1000
                    ? getRewardLevel(totalPoints + 1).level.split(" ")[0]
                    : "Max"}
                  :{" "}
                  {totalPoints < 20
                    ? 20
                    : totalPoints < 50
                    ? 50
                    : totalPoints < 100
                    ? 100
                    : totalPoints < 200
                    ? 200
                    : totalPoints < 500
                    ? 500
                    : totalPoints < 1000
                    ? 1000
                    : "Max"}{" "}
                  points
                </p>
              </div>

              {/* Level */}
              <div className="flex flex-col items-center text-center">
                <h2 className="text-lg font-semibold text-gray-50">
                  Your Level
                </h2>
                <Badge className="mt-2 text-lg py-2 px-4 bg-yellow-400 text-gray-900 hover:bg-yellow-500 transition-all duration-300">
                  {icon} <span className="ml-2">{level}</span>
                </Badge>
                <p className="text-sm text-gray-100 mt-2">
                  {totalPoints < 1000
                    ? "Keep coding to unlock more ranks!"
                    : "You’ve reached the top!"}
                </p>
              </div>
            </div>

            {/* Post Question Button */}
            <div className="mt-6 flex justify-center">
              <Button
                asChild
                className="bg-white text-indigo-600 hover:bg-gray-100 w-full md:w-auto px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Link href="/interview/by-profession/new">
                  <PlusCircle className="mr-2 w-5 h-5" /> Post a Question
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Billing & Credits Section */}
        <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Credits Card */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border-2 border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white">AI Credits</h2>
              <div className={`p-2 rounded-lg ${tierInfo.bgColor}`}>
                <CreditCard className={`w-6 h-6 ${tierInfo.color}`} />
              </div>
            </div>

            <div className="space-y-4">
              {/* Total Credits */}
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-300">Total Credits</span>
                <span className="text-3xl font-bold bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
                  {credits.total}
                </span>
              </div>

              {/* Credit Breakdown */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="text-center">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Subscription</p>
                  <p className="text-lg font-semibold text-gray-800 dark:text-white">{credits.subscription}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Purchased</p>
                  <p className="text-lg font-semibold text-gray-800 dark:text-white">{credits.purchased}</p>
                </div>
              </div>

              {/* Tier Badge */}
              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-300">Current Plan</span>
                  <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${tierInfo.bgColor}`}>
                    <TierIcon className={`w-4 h-4 ${tierInfo.color}`} />
                    <span className={`text-sm font-semibold ${tierInfo.color}`}>{tierInfo.label}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <Button asChild className="w-full mt-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-full shadow-md hover:shadow-lg transition-all duration-300">
                <Link href="/billing" className="flex items-center justify-center gap-2">
                  Manage Credits
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Quick Actions Card */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border-2 border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">AI Features</h2>

            <div className="space-y-3">
              {/* Job Prep */}
              <Link
                href="/ai/job-prep"
                className="block p-4 rounded-lg border-2 border-gray-200 dark:border-gray-700 hover:border-emerald-500 dark:hover:border-emerald-500 transition-all duration-300 group"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-800 dark:text-white group-hover:text-emerald-500 transition-colors">
                      AI Job Prep
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Personalized interview preparation
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-emerald-500">5 credits</span>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-emerald-500 transition-colors" />
                  </div>
                </div>
              </Link>

              {/* Tailored Resume */}
              <div className="p-4 rounded-lg border-2 border-gray-200 dark:border-gray-700 opacity-60">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-800 dark:text-white">
                      Resume Optimizer
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Available after Job Prep generation
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-teal-500">3 credits</span>
                </div>
              </div>

              {/* Upgrade CTA for Free Tier */}
              {credits.tier === "free" && (
                <div className="mt-4 p-4 rounded-lg bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border-2 border-emerald-500/30">
                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                    Need more credits? Upgrade to get 50-200 credits per month!
                  </p>
                  <Button asChild variant="outline" className="w-full rounded-full border-emerald-500 text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-950">
                    <Link href="/pricing">
                      View Plans
                    </Link>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Questions List */}
        <h1 className="md:text-3xl text-lg font-bold md:mb-8 mb-4 text-gray-800 dark:text-white">
          My Posts
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {questions.map((question, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 md:p-6 p-4 flex flex-col h-full"
            >
              {/* Question */}
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-3 line-clamp-2">
                {question.question}
              </h2>

              {/* Answer (if available) */}
              {question.answer && (
                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm line-clamp-3">
                  {question.answer}
                </p>
              )}

              {/* Metadata */}
              <div className="space-y-3 mt-auto">
                {/* Category */}
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  <span className="font-medium text-gray-700 dark:text-gray-200">
                    Category:
                  </span>{" "}
                  {question.category}
                </p>

                {/* Company */}
                {question.company && (
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    <span className="font-medium text-gray-700 dark:text-gray-200">
                      Company:
                    </span>{" "}
                    {question.company}
                  </p>
                )}

                {/* Status Badge */}
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-700 dark:text-gray-200">
                    Status:
                  </span>
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                      question.status === "Approved"
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
                        : question.status === "Rejected"
                        ? "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100"
                        : question.status === "Pending"
                        ? "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100"
                        : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-100"
                    }`}
                  >
                    {question.status}
                  </span>
                </div>

                {/* Reward Badge (if approved) */}
                {question.status === "Approved" && (
                  <Badge className="mt-2 bg-indigo-600 text-white hover:bg-indigo-700 py-1 px-3 rounded-full">
                    <Star className="w-4 h-4 mr-1" /> +10 Points
                  </Badge>
                )}
                {question.status === "Rejected" && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 italic">
                    Rejected: Duplicate or doesn’t meet guidelines. Try again!
                  </p>
                )}
              </div>

              {/* Edit Button */}
              {/* <Button
                asChild
                variant="outline"
                className="mt-4 w-full rounded-full border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300"
              >
                <Link href={`/interview/edit/${question.id}`}>
                  <Edit className="mr-2 w-4 h-4" /> Edit Post
                </Link>
              </Button> */}
            </div>
          ))}
        </div>

        {/* Empty State */}
        {questions.length === 0 && (
          <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
              No posts yet. Share your interview experiences to get started!
            </p>
            <Button
              asChild
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Link href="/by-profession/new">
                <PlusCircle className="mr-2 w-5 h-5" /> Post a Question
              </Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default UserPostsPage;
