"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FileText, Star, Trash2, Edit, Clock, Calendar } from "lucide-react";
import { deleteResume, setDefaultResume } from "@/lib/user/action/resume";
import { useRouter } from "next/navigation";
import { toast } from "@/hooks/use-toast";
import ResumeFormDialog from "./ResumeFormDialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface ResumeCardProps {
  resume: {
    id: string;
    name: string;
    resumeText: string;
    isDefault: boolean;
    parsedData?: any;
    lastUsedAt?: string;
    createdAt: string;
    updatedAt: string;
  };
}

export default function ResumeCard({ resume }: ResumeCardProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSettingDefault, setIsSettingDefault] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const result = await deleteResume(resume.id);
      if (result.success) {
        toast({ title: "Success", description: result.message });
        router.refresh();
      } else {
        toast({ title: "Error", description: result.message, variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to delete resume", variant: "destructive" });
    } finally {
      setIsDeleting(false);
    }
  };

  const handleSetDefault = async () => {
    if (resume.isDefault) return; // Already default

    setIsSettingDefault(true);
    try {
      const result = await setDefaultResume(resume.id);
      if (result.success) {
        toast({ title: "Success", description: result.message });
        router.refresh();
      } else {
        toast({ title: "Error", description: result.message, variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to set default resume", variant: "destructive" });
    } finally {
      setIsSettingDefault(false);
    }
  };

  const formatDate = (date: string | undefined) => {
    if (!date) return "Never";
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const skillsCount = resume.parsedData?.skills?.length || 0;
  const projectsCount = resume.parsedData?.projects?.length || 0;

  return (
    <div className="glass rounded-xl p-6 border border-border/50 hover:border-primary/50 transition-all duration-300 group">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3 flex-1">
          <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-foreground truncate">
              {resume.name}
            </h3>
            {resume.isDefault && (
              <div className="flex items-center gap-1 mt-1">
                <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                <span className="text-xs font-medium text-yellow-600 dark:text-yellow-400">
                  Default Resume
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className="mb-4">
        <p className="text-sm text-muted-foreground line-clamp-3">
          {resume.resumeText}
        </p>
      </div>

      {/* Stats */}
      {resume.parsedData && (
        <div className="flex items-center gap-4 mb-4 pb-4 border-b border-border">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-xs text-muted-foreground">
              {skillsCount} skill{skillsCount !== 1 ? "s" : ""}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-xs text-muted-foreground">
              {projectsCount} project{projectsCount !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      )}

      {/* Dates */}
      <div className="flex flex-col gap-2 mb-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5" />
          <span>Created: {formatDate(resume.createdAt)}</span>
        </div>
        {resume.lastUsedAt && (
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5" />
            <span>Last used: {formatDate(resume.lastUsedAt)}</span>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {/* Edit Button */}
        <ResumeFormDialog mode="edit" resumeData={resume}>
          <Button
            variant="outline"
            size="sm"
            className="flex-1 rounded-lg border-2"
          >
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </Button>
        </ResumeFormDialog>

        {/* Set Default Button */}
        {!resume.isDefault && (
          <Button
            variant="outline"
            size="sm"
            className="flex-1 rounded-lg border-2"
            onClick={handleSetDefault}
            disabled={isSettingDefault}
          >
            <Star className="w-4 h-4 mr-2" />
            {isSettingDefault ? "Setting..." : "Set Default"}
          </Button>
        )}

        {/* Delete Button */}
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="rounded-lg border-2 border-red-500/20 text-red-600 hover:bg-red-500/10 hover:text-red-600 hover:border-red-500/50"
              disabled={isDeleting}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Resume</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete &quot;{resume.name}&quot;? This action
                cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDelete}
                className="bg-red-600 hover:bg-red-700"
              >
                {isDeleting ? "Deleting..." : "Delete"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
