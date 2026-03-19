import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUserRole } from "@/lib/clerk/getCurentRole";
import JobPrepSession from "@/lib/models/jobPrep.model";
import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import JobPrepStepNav from "@/components/ai/JobPrepStepNav";
import StudyPlanDay from "@/components/ai/StudyPlanDay";
import { Button } from "@/components/ui/button";
import { Calendar, Target, TrendingUp } from "lucide-react";
import Link from "next/link";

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

export default async function StudyPlanPage({ params }: PageProps) {
  const { id } = await params;
  const { userId } = await getCurrentUserRole();

  if (!userId || typeof userId !== "string") {
    redirect("/sign-in");
  }

  const session = await getJobPrepSession(id, userId as string);

  if (!session) {
    redirect("/ai/job-prep");
  }

  const preparationPlan = session.preparationPlan || [];

  const progress = session.progress || {
    questionsPracticed: [],
    challengesCompleted: [],
    studyPlanDaysCompleted: [],
    currentStep: 6,
  };

  const completedDaysCount = progress.studyPlanDaysCompleted?.length || 0;
  const progressPercentage = Math.round(
    (completedDaysCount / preparationPlan.length) * 100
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
          <span className="text-foreground">Study Plan</span>
        </div>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-3">
              <Calendar className="w-8 h-8 text-primary" />
              {preparationPlan.length}-Day Study Plan
            </h1>
            <p className="text-muted-foreground">
              A structured roadmap to prepare for your interview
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
            <Calendar className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">
              {preparationPlan.length}
            </span>
          </div>
          <h3 className="text-sm font-medium text-muted-foreground">
            Total Days
          </h3>
        </div>

        <div className="glass rounded-xl p-6 border border-border/50">
          <div className="flex items-center justify-between mb-4">
            <Target className="w-8 h-8 text-green-500" />
            <span className="text-2xl font-bold text-foreground">
              {completedDaysCount}
            </span>
          </div>
          <h3 className="text-sm font-medium text-muted-foreground">
            Days Completed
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

      {/* Study Plan Timeline */}
      <div className="space-y-4 mb-8">
        {preparationPlan.map((day: any, index: number) => (
          <StudyPlanDay
            key={index}
            day={day.day}
            title={day.title}
            topics={day.topics}
            tasks={day.tasks}
            isCompleted={progress.studyPlanDaysCompleted?.includes(day.day)}
            sessionId={id}
          />
        ))}
      </div>

      {/* Completion Message */}
      {completedDaysCount === preparationPlan.length && (
        <div className="glass rounded-xl p-8 border-2 border-green-500/30 bg-green-50/50 dark:bg-green-950/10 text-center">
          <div className="w-20 h-20 mx-auto rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center mb-4">
            <TrendingUp className="w-10 h-10 text-green-600 dark:text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Study Plan Completed!
          </h2>
          <p className="text-muted-foreground mb-6">
            Congratulations on completing your {preparationPlan.length}-day
            study plan. You're well-prepared for your interview!
          </p>
          <Link href={`/ai/job-prep/${id}/overview`}>
            <Button className="gradient-primary text-white">
              Back to Overview
            </Button>
          </Link>
        </div>
      )}

      {/* Navigation Buttons */}
      {completedDaysCount < preparationPlan.length && (
        <div className="flex items-center justify-between mt-8">
          <Link href={`/ai/job-prep/${id}/overview`}>
            <Button variant="outline">Back to Overview</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
