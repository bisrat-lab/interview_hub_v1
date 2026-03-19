"use client";

import Link from "next/link";
import { Briefcase, Calendar, Sparkles, Trash2, Loader2, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { deleteJobPrepSession } from "@/lib/ai/jobPrep";
import { toast } from "@/hooks/use-toast";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface JobPrepHistoryCardProps {
  id: string;
  jobRole: string;
  jobDescription: string;
  status: "pending" | "completed" | "failed";
  createdAt: Date;
  generatedAt?: Date;
  skillsCount: number;
  resumeName?: string; // Name of the resume used (if from saved resumes)
  hasResume?: boolean; // Whether any resume was used
}

const JobPrepHistoryCard = ({
  id,
  jobRole,
  jobDescription,
  status,
  createdAt,
  generatedAt,
  skillsCount,
  resumeName,
  hasResume,
}: JobPrepHistoryCardProps) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!confirm("Are you sure you want to delete this preparation session?")) {
      return;
    }

    setIsDeleting(true);
    const result = await deleteJobPrepSession(id);

    if (result.success) {
      toast({
        title: "Deleted",
        description: "Session deleted successfully",
      });
      router.refresh();
    } else {
      toast({
        title: "Error",
        description: result.message,
        variant: "destructive",
      });
      setIsDeleting(false);
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getStatusBadge = () => {
    switch (status) {
      case "completed":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-green-100 dark:bg-green-950 text-green-600 dark:text-green-400 text-xs font-semibold">
            <Sparkles className="w-3 h-3" />
            Completed
          </span>
        );
      case "pending":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-yellow-100 dark:bg-yellow-950 text-yellow-600 dark:text-yellow-400 text-xs font-semibold">
            <Loader2 className="w-3 h-3 animate-spin" />
            Pending
          </span>
        );
      case "failed":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-red-100 dark:bg-red-950 text-red-600 dark:text-red-400 text-xs font-semibold">
            Failed
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <Link href={`/ai/job-prep/${id}`} className="group relative block">
      {/* Gradient Border Container */}
      <div className="relative rounded-2xl p-[2px] bg-gradient-to-br from-border/50 via-border/30 to-border/50 group-hover:from-primary/60 group-hover:via-primary/40 group-hover:to-accent/60 transition-all duration-500 h-full shadow-sm group-hover:shadow-xl">
        {/* Inner Card */}
        <div className="glass rounded-[14px] p-6 transition-all duration-300 group-hover:-translate-y-2 overflow-hidden h-full relative bg-background/95 backdrop-blur-xl">
          {/* Inner shadow for depth */}
          <div className="absolute inset-0 rounded-[14px] shadow-inner opacity-0 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none" />

          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />

          {/* Glow effect on hover */}
          <div className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl bg-gradient-to-br from-primary/30 via-transparent to-accent/30 -z-10" />

          {/* Content */}
          <div className="relative z-10 space-y-4">
            {/* Header with Status and Delete Button */}
            <div className="flex items-start justify-between gap-4">
              {getStatusBadge()}
              <Button
                size="sm"
                variant="ghost"
                onClick={handleDelete}
                disabled={isDeleting}
                className="text-red-600 hover:text-red-700 hover:bg-red-100 dark:hover:bg-red-950 transition-colors"
              >
                {isDeleting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Trash2 className="w-4 h-4" />
                )}
              </Button>
            </div>

            {/* Job Role */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Briefcase className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground group-hover:gradient-text transition-all duration-300">
                {jobRole}
              </h3>
            </div>

            {/* Job Description Preview */}
            <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
              {jobDescription}
            </p>

            {/* Stats Row */}
            <div className="flex items-center gap-4 pt-2 border-t border-border/30 flex-wrap">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  {formatDate(createdAt)}
                </span>
              </div>
              {skillsCount > 0 && (
                <>
                  <div className="w-1 h-1 rounded-full bg-border" />
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-primary" />
                    <span className="text-xs font-semibold text-foreground">
                      {skillsCount} skills
                    </span>
                  </div>
                </>
              )}
              {hasResume && (
                <>
                  <div className="w-1 h-1 rounded-full bg-border" />
                  <div className="flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-blue-500" />
                    <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                      {resumeName || "Custom Resume"}
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default JobPrepHistoryCard;
