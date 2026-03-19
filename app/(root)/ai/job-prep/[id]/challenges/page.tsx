import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUserRole } from "@/lib/clerk/getCurentRole";
import JobPrepSession from "@/lib/models/jobPrep.model";
import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import JobPrepStepNav from "@/components/ai/JobPrepStepNav";
import ChallengeCard from "@/components/ai/ChallengeCard";
import { Button } from "@/components/ui/button";
import { Code, ArrowRight, Trophy } from "lucide-react";
import Link from "next/link";

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ id: string }>;
}

async function getJobPrepSession(sessionId: string, userId: string) {
  await connectToDatabase();

  const session = await JobPrepSession.findOne({
    _id: sessionId,
    userId: userId,
  })
    .populate("resumeId", "name")
    .lean() as any;

  if (!session) {
    return null;
  }

  return {
    ...session,
    _id: session._id?.toString() || "",
    userId: session.userId?.toString() || "",
    resumeId: session.resumeId?._id?.toString() || null,
    resumeName: session.resumeId?.name || null,
    createdAt: session.createdAt?.toISOString() || "",
    updatedAt: session.updatedAt?.toISOString() || "",
    generatedAt: session.generatedAt?.toISOString() || null,
  };
}

export default async function ChallengesPage({ params }: PageProps) {
  const { id } = await params;
  const { userId } = await getCurrentUserRole();

  if (!userId || typeof userId !== "string") {
    redirect("/sign-in");
  }

  const session = await getJobPrepSession(id, userId as string);

  if (!session) {
    redirect("/ai/job-prep");
  }

  const codingChallenges = session.codingChallenges || [];

  // If no challenges, redirect to study plan
  if (codingChallenges.length === 0) {
    redirect(`/ai/job-prep/${id}/study-plan`);
  }

  const progress = session.progress || {
    questionsPracticed: [],
    challengesCompleted: [],
    studyPlanDaysCompleted: [],
    currentStep: 5,
  };

  const completedCount = progress.challengesCompleted?.length || 0;
  const progressPercentage = Math.round(
    (completedCount / codingChallenges.length) * 100
  );

  return (
    <div className="container max-w-7xl mx-auto py-8 px-4">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <Link href="/ai/job-prep" className="hover:text-primary">
            AI Job Prep
          </Link>
          <span>/</span>
          <Link
            href={`/ai/job-prep/${id}/overview`}
            className="hover:text-primary"
          >
            Overview
          </Link>
          <span>/</span>
          <span className="text-foreground">Coding Challenges</span>
        </div>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-3">
              <Code className="w-8 h-8 text-primary" />
              Coding Challenges
            </h1>
            <p className="text-muted-foreground">
              Practice {codingChallenges.length} coding challenges tailored to
              the job requirements
            </p>
          </div>
        </div>
      </div>

      {/* Step Navigation */}
      <JobPrepStepNav
        sessionId={id}
        currentStep={progress.currentStep}
        sessionData={session}
        viewMode={session.viewMode || "step-by-step"}
      />

      {/* Progress Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="glass rounded-xl p-6 border border-border/50">
          <div className="flex items-center justify-between mb-4">
            <Code className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">
              {codingChallenges.length}
            </span>
          </div>
          <h3 className="text-sm font-medium text-muted-foreground">
            Total Challenges
          </h3>
        </div>

        <div className="glass rounded-xl p-6 border border-border/50">
          <div className="flex items-center justify-between mb-4">
            <Trophy className="w-8 h-8 text-green-500" />
            <span className="text-2xl font-bold text-foreground">
              {completedCount}
            </span>
          </div>
          <h3 className="text-sm font-medium text-muted-foreground">
            Completed
          </h3>
        </div>

        <div className="glass rounded-xl p-6 border border-border/50">
          <div className="flex items-center justify-between mb-4">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{
                background: `conic-gradient(#3b82f6 ${progressPercentage}%, #e5e7eb ${progressPercentage}%)`,
              }}
            >
              <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center">
                <span className="text-sm font-bold text-foreground">
                  {progressPercentage}%
                </span>
              </div>
            </div>
          </div>
          <h3 className="text-sm font-medium text-muted-foreground">
            Progress
          </h3>
        </div>
      </div>

      {/* Challenges */}
      <div className="space-y-4 mb-8">
        {codingChallenges.map((challenge: any, index: number) => (
          <ChallengeCard
            key={index}
            index={index}
            title={challenge.title}
            description={challenge.description}
            difficulty={challenge.difficulty}
            technologies={challenge.technologies}
            testCases={challenge.testCases}
            isCompleted={progress.challengesCompleted?.includes(index)}
            sessionId={id}
          />
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between mt-8">
        <Link href={`/ai/job-prep/${id}/questions`}>
          <Button variant="outline">Back to Questions</Button>
        </Link>
        <Link href={`/ai/job-prep/${id}/study-plan`}>
          <Button className="gradient-primary text-white">
            Continue to Study Plan
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
