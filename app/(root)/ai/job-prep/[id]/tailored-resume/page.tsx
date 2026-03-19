import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUserRole } from "@/lib/clerk/getCurentRole";
import JobPrepSession from "@/lib/models/jobPrep.model";
import { connectToDatabase } from "@/lib/mongoDb/mongoose";
import JobPrepStepNav from "@/components/ai/JobPrepStepNav";
import TailoredResumeEditor from "@/components/ai/TailoredResumeEditor";
import { FileEdit, Sparkles } from "lucide-react";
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
    tailoredResume: session.tailoredResume
      ? {
          ...session.tailoredResume,
          generatedAt: session.tailoredResume.generatedAt?.toISOString() || null,
        }
      : null,
  };
}

export default async function TailoredResumePage({ params }: PageProps) {
  const { id } = await params;
  const { userId } = await getCurrentUserRole();

  if (!userId || typeof userId !== "string") {
    redirect("/sign-in");
  }

  const session = await getJobPrepSession(id, userId as string);

  if (!session) {
    redirect("/ai/job-prep");
  }

  // Check if resume is available
  const hasResume = !!(session.resumeText || session.resumeId);
  if (!hasResume) {
    redirect(`/ai/job-prep/${id}/overview`);
  }

  const progress = session.progress || {
    questionsPracticed: [],
    challengesCompleted: [],
    studyPlanDaysCompleted: [],
    currentStep: 3,
  };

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
          <span className="text-foreground">Tailored Resume</span>
        </div>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-3">
              <FileEdit className="w-8 h-8 text-primary" />
              AI-Optimized Resume
            </h1>
            <p className="text-muted-foreground">
              Generate a tailored version of your resume specifically optimized
              for this job posting
            </p>
          </div>
          {session.tailoredResume?.generated && (
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-100 dark:bg-green-950 border border-green-300 dark:border-green-800">
              <Sparkles className="w-5 h-5 text-green-600 dark:text-green-400" />
              <span className="text-sm font-medium text-green-700 dark:text-green-300">
                Generated
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Step Navigation */}
      <JobPrepStepNav
        sessionId={id}
        currentStep={progress.currentStep}
        sessionData={session}
        viewMode={session.viewMode || "step-by-step"}
      />

      {/* Tailored Resume Editor/Generator */}
      <TailoredResumeEditor
        sessionId={id}
        originalResume={session.resumeText || ""}
        tailoredResume={session.tailoredResume}
        jobDescription={session.jobDescription}
      />
    </div>
  );
}
