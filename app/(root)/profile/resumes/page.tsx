import { Suspense } from "react";
import { getUserResumes } from "@/lib/user/action/resume";
import { Button } from "@/components/ui/button";
import { FileText, Plus, ArrowLeft } from "lucide-react";
import Link from "next/link";
import ResumeCard from "@/components/profile/ResumeCard";
import ResumeFormDialog from "@/components/profile/ResumeFormDialog";

export const dynamic = 'force-dynamic';

export const metadata = {
  title: "My Resumes | DevVlt Interview Hub",
  description: "Manage your resumes for AI-powered job interview preparation",
};

export default async function ResumesPage() {
  const resumesResult = await getUserResumes();
  const resumes = resumesResult.success ? resumesResult.data : [];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-background/95">
        <div className="absolute inset-0 code-pattern opacity-30" />
        <div className="absolute inset-0 noise-overlay" />
        <div className="absolute top-10 right-10 w-96 h-96 gradient-primary rounded-full blur-3xl opacity-20 animate-float" />

        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 relative z-10">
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
                <span>Back to AI Job Prep</span>
              </Link>
            </Button>
          </div>

          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center">
                <FileText className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                  My Resumes
                </h1>
                <p className="text-muted-foreground mt-1">
                  Manage and organize your resumes for different job applications
                </p>
              </div>
            </div>

            {/* Create Button */}
            <ResumeFormDialog mode="create">
              <Button
                size="lg"
                className="gradient-primary text-white rounded-full px-6 border-2 border-transparent hover:scale-105 transition-transform duration-300"
              >
                <Plus className="w-5 h-5 mr-2" />
                New Resume
              </Button>
            </ResumeFormDialog>
          </div>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass rounded-xl p-4 border border-border/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{resumes.length}</p>
                  <p className="text-sm text-muted-foreground">Total Resumes</p>
                </div>
              </div>
            </div>

            <div className="glass rounded-xl p-4 border border-border/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                  <span className="text-lg">⭐</span>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {resumes.filter((r: any) => r.isDefault).length}
                  </p>
                  <p className="text-sm text-muted-foreground">Default Resume</p>
                </div>
              </div>
            </div>

            <div className="glass rounded-xl p-4 border border-border/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                  <span className="text-lg">🔍</span>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {resumes.filter((r: any) => r.parsedData).length}
                  </p>
                  <p className="text-sm text-muted-foreground">AI Analyzed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resumes Section */}
      <section className="py-16">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          {resumes.length === 0 ? (
            // Empty State
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-6">
                <FileText className="w-12 h-12 text-muted-foreground" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                No Resumes Yet
              </h2>
              <p className="text-muted-foreground max-w-md mb-6">
                Create your first resume to get started with AI-powered interview preparation.
                You can save multiple resume versions for different types of jobs.
              </p>
              <ResumeFormDialog mode="create">
                <Button
                  size="lg"
                  className="gradient-primary text-white rounded-full px-6"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Create Your First Resume
                </Button>
              </ResumeFormDialog>
            </div>
          ) : (
            // Resumes Grid
            <Suspense
              fallback={
                <div className="flex items-center justify-center py-20">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
              }
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {resumes.map((resume: any) => (
                  <ResumeCard key={resume.id} resume={resume} />
                ))}
              </div>
            </Suspense>
          )}
        </div>
      </section>
    </div>
  );
}
