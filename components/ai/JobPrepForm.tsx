"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { jobPrepSchema } from "@/lib/validations";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { generateJobPrep } from "@/lib/ai/jobPrep";
import { useState, useEffect } from "react";
import { Loader2, Sparkles, FileText, Briefcase, Calendar, FileCheck, ExternalLink } from "lucide-react";
import { getUserResumes, getDefaultResume } from "@/lib/user/action/resume";
import Link from "next/link";

const JobPrepForm = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [resumeMode, setResumeMode] = useState<"default" | "select" | "paste">("default");
  const [resumes, setResumes] = useState<any[]>([]);
  const [selectedResumeId, setSelectedResumeId] = useState<string>("");
  const [saveAsNewResume, setSaveAsNewResume] = useState(false);
  const [newResumeName, setNewResumeName] = useState("");
  const router = useRouter();

  // Initialize the form
  const form = useForm<z.infer<typeof jobPrepSchema>>({
    resolver: zodResolver(jobPrepSchema),
    defaultValues: {
      jobDescription: "",
      resumeText: "",
      jobRole: "",
      yearsOfExperience: undefined,
    },
  });

  // Fetch user's resumes on mount
  useEffect(() => {
    async function fetchResumes() {
      const result = await getUserResumes();
      if (result.success && result.data) {
        setResumes(result.data);

        // Set default resume if available
        const defaultResume = result.data.find((r: any) => r.isDefault);
        if (defaultResume) {
          setSelectedResumeId(defaultResume.id);
          form.setValue("resumeText", defaultResume.resumeText);
        }
      }
    }
    fetchResumes();
  }, [form]);

  // Handle resume mode change
  const handleResumeModeChange = (mode: "default" | "select" | "paste") => {
    setResumeMode(mode);

    if (mode === "default") {
      const defaultResume = resumes.find((r: any) => r.isDefault);
      if (defaultResume) {
        setSelectedResumeId(defaultResume.id);
        form.setValue("resumeText", defaultResume.resumeText);
      }
    } else if (mode === "select") {
      if (selectedResumeId) {
        const resume = resumes.find((r: any) => r.id === selectedResumeId);
        if (resume) {
          form.setValue("resumeText", resume.resumeText);
        }
      }
    } else if (mode === "paste") {
      setSelectedResumeId("");
      form.setValue("resumeText", "");
    }
  };

  // Handle resume selection change
  const handleResumeSelect = (resumeId: string) => {
    setSelectedResumeId(resumeId);
    const resume = resumes.find((r: any) => r.id === resumeId);
    if (resume) {
      form.setValue("resumeText", resume.resumeText);
    }
  };

  // Handle form submission
  const onSubmit = async (values: z.infer<typeof jobPrepSchema>) => {
    try {
      setIsGenerating(true);

      const result = await generateJobPrep({
        jobDescription: values.jobDescription,
        resumeText: values.resumeText,
        jobRole: values.jobRole,
        yearsOfExperience: values.yearsOfExperience,
        resumeId: selectedResumeId || undefined,
        saveAsNewResume: saveAsNewResume && resumeMode === "paste" && newResumeName.trim() !== "",
        newResumeName: saveAsNewResume ? newResumeName.trim() : undefined,
      } as any); // Temporary any cast until we update the server action

      if (result.success) {
        toast({
          title: "Success! AI Analysis Complete",
          description: "Your personalized interview preparation is ready!",
        });

        // Redirect to results page
        router.push(`/ai/job-prep/${result.data?.sessionId}`);
      } else {
        toast({
          title: "Error",
          description: result.message,
          variant: "destructive",
        });
        setIsGenerating(false);
      }
    } catch (error) {
      console.error("Error generating job prep:", error);
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
      setIsGenerating(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          {/* Job Description Field */}
          <FormField
            control={form.control}
            name="jobDescription"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-center gap-2 text-base font-semibold">
                  <FileText className="w-5 h-5 text-primary" />
                  Job Description
                  <span className="text-red-500">*</span>
                </FormLabel>
                <FormDescription className="text-sm text-muted-foreground">
                  Paste the complete job description you're applying for
                </FormDescription>
                <FormControl>
                  <Textarea
                    placeholder="Paste the job description here... (minimum 50 characters)"
                    className="min-h-[200px] resize-y"
                    {...field}
                    disabled={isGenerating}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Resume Selection */}
          <div className="space-y-6 glass rounded-xl p-6 border border-border/50">
            <div className="flex items-center justify-between">
              <FormLabel className="flex items-center gap-2 text-base font-semibold">
                <FileCheck className="w-5 h-5 text-primary" />
                Your Resume (Optional)
              </FormLabel>
              <Link
                href="/profile/resumes"
                className="text-sm text-primary hover:underline flex items-center gap-1"
              >
                Manage Resumes
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>

            <FormDescription className="text-sm text-muted-foreground">
              Use a saved resume or paste new text for personalized analysis
            </FormDescription>

            {/* Resume Mode Selection */}
            <RadioGroup value={resumeMode} onValueChange={(value: any) => handleResumeModeChange(value)}>
              {/* Use Default Resume */}
              {resumes.find((r: any) => r.isDefault) && (
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="default" id="default" />
                  <label htmlFor="default" className="text-sm font-medium cursor-pointer">
                    Use my default resume ({resumes.find((r: any) => r.isDefault)?.name})
                  </label>
                </div>
              )}

              {/* Select Saved Resume */}
              {resumes.length > 0 && (
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="select" id="select" />
                  <label htmlFor="select" className="text-sm font-medium cursor-pointer">
                    Select a saved resume
                  </label>
                </div>
              )}

              {/* Paste New Resume */}
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="paste" id="paste" />
                <label htmlFor="paste" className="text-sm font-medium cursor-pointer">
                  Paste a new resume
                </label>
              </div>
            </RadioGroup>

            {/* Resume Dropdown (when "select" mode) */}
            {resumeMode === "select" && resumes.length > 0 && (
              <div className="space-y-2">
                <Select value={selectedResumeId} onValueChange={handleResumeSelect}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a resume" />
                  </SelectTrigger>
                  <SelectContent>
                    {resumes.map((resume: any) => (
                      <SelectItem key={resume.id} value={resume.id}>
                        {resume.name}
                        {resume.isDefault && " (Default)"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {selectedResumeId && (
                  <p className="text-xs text-muted-foreground">
                    Using: {resumes.find((r: any) => r.id === selectedResumeId)?.name}
                  </p>
                )}
              </div>
            )}

            {/* Resume Text Field (when "paste" mode) */}
            {resumeMode === "paste" && (
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="resumeText"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea
                          placeholder="Paste your resume text here... (optional)"
                          className="min-h-[200px] resize-y"
                          {...field}
                          disabled={isGenerating}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Save as New Resume Option */}
                <div className="flex items-start space-x-2 rounded-md border p-3">
                  <Checkbox
                    id="saveResume"
                    checked={saveAsNewResume}
                    onCheckedChange={(checked) => setSaveAsNewResume(checked as boolean)}
                    disabled={isGenerating}
                  />
                  <div className="flex-1 space-y-2">
                    <label
                      htmlFor="saveResume"
                      className="text-sm font-medium cursor-pointer leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Save this as a new resume
                    </label>
                    {saveAsNewResume && (
                      <Input
                        placeholder="e.g., My Frontend Resume"
                        value={newResumeName}
                        onChange={(e) => setNewResumeName(e.target.value)}
                        disabled={isGenerating}
                        className="mt-2"
                      />
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Show resume preview when using default or selected resume */}
            {(resumeMode === "default" || resumeMode === "select") && selectedResumeId && (
              <div className="bg-muted/50 rounded-lg p-4">
                <p className="text-xs text-muted-foreground mb-2">Resume Preview:</p>
                <p className="text-sm text-foreground line-clamp-4">
                  {resumes.find((r: any) => r.id === selectedResumeId)?.resumeText}
                </p>
              </div>
            )}
          </div>

          {/* Job Role and Years of Experience - Side by Side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Job Role Field */}
            <FormField
              control={form.control}
              name="jobRole"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2 text-base font-semibold">
                    <Briefcase className="w-5 h-5 text-primary" />
                    Job Role (Optional)
                  </FormLabel>
                  <FormDescription className="text-sm text-muted-foreground">
                    e.g., Frontend Developer, Full Stack Engineer
                  </FormDescription>
                  <FormControl>
                    <Input
                      placeholder="Frontend Developer"
                      {...field}
                      disabled={isGenerating}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Years of Experience Field */}
            <FormField
              control={form.control}
              name="yearsOfExperience"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2 text-base font-semibold">
                    <Calendar className="w-5 h-5 text-primary" />
                    Years of Experience (Optional)
                  </FormLabel>
                  <FormDescription className="text-sm text-muted-foreground">
                    How many years of professional experience?
                  </FormDescription>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="3"
                      min="0"
                      max="50"
                      {...field}
                      onChange={(e) => {
                        const value = e.target.value === "" ? undefined : parseInt(e.target.value, 10);
                        field.onChange(value);
                      }}
                      value={field.value ?? ""}
                      disabled={isGenerating}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-center pt-4">
            <Button
              type="submit"
              size="lg"
              disabled={isGenerating}
              className="gradient-primary text-white rounded-full px-12 py-6 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Generating Your Interview Prep...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Generate AI Interview Prep
                </>
              )}
            </Button>
          </div>

          {/* Loading State Info */}
          {isGenerating && (
            <div className="text-center space-y-2 animate-pulse">
              <p className="text-sm text-muted-foreground">
                Analyzing job requirements...
              </p>
              <p className="text-sm text-muted-foreground">
                This may take 10-30 seconds
              </p>
            </div>
          )}
        </form>
      </Form>
    </div>
  );
};

export default JobPrepForm;
