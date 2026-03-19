"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { createResume, updateResume } from "@/lib/user/action/resume";
import { useRouter } from "next/navigation";
import { toast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

const resumeFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Resume name is required")
    .max(100, "Resume name must be less than 100 characters"),
  resumeText: z
    .string()
    .trim()
    .min(50, "Resume must be at least 50 characters long"),
  makeDefault: z.boolean().default(false),
});

type ResumeFormData = z.infer<typeof resumeFormSchema>;

interface ResumeFormDialogProps {
  mode: "create" | "edit";
  resumeData?: {
    id: string;
    name: string;
    resumeText: string;
    isDefault: boolean;
  };
  children: React.ReactNode;
}

export default function ResumeFormDialog({
  mode,
  resumeData,
  children,
}: ResumeFormDialogProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ResumeFormData>({
    resolver: zodResolver(resumeFormSchema),
    defaultValues: {
      name: resumeData?.name || "",
      resumeText: resumeData?.resumeText || "",
      makeDefault: resumeData?.isDefault || false,
    },
  });

  const onSubmit = async (data: ResumeFormData) => {
    setIsSubmitting(true);
    try {
      let result;

      if (mode === "create") {
        result = await createResume(data.name, data.resumeText, data.makeDefault);
      } else if (mode === "edit" && resumeData) {
        result = await updateResume(resumeData.id, data.name, data.resumeText);
      }

      if (result?.success) {
        toast({ title: "Success", description: result.message });
        setOpen(false);
        form.reset();
        router.refresh();
      } else {
        toast({ title: "Error", description: result?.message || "An error occurred", variant: "destructive" });
      }
    } catch (error) {
      console.error("Resume form error:", error);
      toast({ title: "Error", description: "Failed to save resume. Please try again.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOpenChange = (newOpen: boolean) => {
    if (!isSubmitting) {
      setOpen(newOpen);
      if (!newOpen) {
        form.reset();
      }
    }
  };

  const characterCount = form.watch("resumeText")?.length || 0;
  const minCharacters = 50;
  const isLengthValid = characterCount >= minCharacters;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {mode === "create" ? "Create New Resume" : "Edit Resume"}
          </DialogTitle>
          <DialogDescription>
            {mode === "create"
              ? "Add a new resume to use for AI-powered job interview preparation."
              : "Update your resume information. Changes will be saved immediately."}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Resume Name */}
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Resume Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., My Frontend Resume, Full-Stack Resume"
                      {...field}
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <FormDescription>
                    Give your resume a descriptive name to identify it later.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Resume Text */}
            <FormField
              control={form.control}
              name="resumeText"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Resume Content</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Paste your resume text here..."
                      className="min-h-[300px] font-mono text-sm"
                      {...field}
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <div className="flex items-center justify-between">
                    <FormDescription>
                      Paste the text content of your resume. AI will automatically
                      analyze it.
                    </FormDescription>
                    <span
                      className={`text-xs ${
                        isLengthValid
                          ? "text-green-600 dark:text-green-400"
                          : "text-muted-foreground"
                      }`}
                    >
                      {characterCount} / {minCharacters} characters
                      {isLengthValid && " ✓"}
                    </span>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Make Default (only for create mode) */}
            {mode === "create" && (
              <FormField
                control={form.control}
                name="makeDefault"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        disabled={isSubmitting}
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>Set as default resume</FormLabel>
                      <FormDescription>
                        This resume will be automatically selected when creating new
                        interview prep sessions.
                      </FormDescription>
                    </div>
                  </FormItem>
                )}
              />
            )}

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleOpenChange(false)}
                disabled={isSubmitting}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting || !isLengthValid}
                className="flex-1 gradient-primary text-white"
              >
                {isSubmitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {isSubmitting
                  ? mode === "create"
                    ? "Creating..."
                    : "Saving..."
                  : mode === "create"
                  ? "Create Resume"
                  : "Save Changes"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
