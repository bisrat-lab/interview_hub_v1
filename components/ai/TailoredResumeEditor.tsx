"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Sparkles,
  Check,
  X,
  Edit3,
  Copy,
  Download,
  ArrowRight,
  Loader2,
  FileText,
  TrendingUp,
  Target,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import {
  generateTailoredResume,
  updateSectionAction,
  getFinalTailoredResume,
} from "@/lib/ai/tailoredResume";

interface TailoredResumeSection {
  name: string;
  original: string;
  optimized: string;
  changes: string[];
  reasoning: string;
  userAction?: "accepted" | "rejected" | "edited";
}

interface TailoredResumeData {
  generated: boolean;
  sections: TailoredResumeSection[];
  summary: {
    keywordsAdded: string[];
    verbsStrengthened: number;
    metricsAdded: number;
  };
  generatedAt?: string | null;
}

interface TailoredResumeEditorProps {
  sessionId: string;
  originalResume: string;
  tailoredResume: TailoredResumeData | null;
  jobDescription: string;
}

export default function TailoredResumeEditor({
  sessionId,
  originalResume,
  tailoredResume: initialTailoredResume,
  jobDescription,
}: TailoredResumeEditorProps) {
  const router = useRouter();
  const [isGenerating, setIsGenerating] = useState(false);
  const [tailoredResume, setTailoredResume] = useState<TailoredResumeData | null>(
    initialTailoredResume
  );
  const [editingSection, setEditingSection] = useState<number | null>(null);
  const [editedText, setEditedText] = useState("");
  const [isExporting, setIsExporting] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const result = await generateTailoredResume(sessionId);
      if (result.success && result.data) {
        setTailoredResume(result.data);
        toast({
          title: "Success",
          description: "Tailored resume generated successfully!",
        });
        router.refresh();
      } else {
        toast({
          title: "Error",
          description: result.message || "Failed to generate tailored resume",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSectionAction = async (
    sectionIndex: number,
    action: "accepted" | "rejected" | "edited"
  ) => {
    if (!tailoredResume) return;

    try {
      const result = await updateSectionAction(
        sessionId,
        sectionIndex,
        action,
        action === "edited" ? editedText : undefined
      );

      if (result.success) {
        // Update local state
        const updatedSections = [...tailoredResume.sections];
        updatedSections[sectionIndex].userAction = action;
        if (action === "edited") {
          updatedSections[sectionIndex].optimized = editedText;
        }
        setTailoredResume({ ...tailoredResume, sections: updatedSections });
        setEditingSection(null);
        setEditedText("");

        toast({
          title: "Updated",
          description: `Section ${action}`,
        });
      } else {
        toast({
          title: "Error",
          description: result.message,
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update section",
        variant: "destructive",
      });
    }
  };

  const handleCopyToClipboard = async () => {
    try {
      const result = await getFinalTailoredResume(sessionId);
      if (result.success && result.data) {
        await navigator.clipboard.writeText(result.data.resumeText);
        toast({
          title: "Copied!",
          description: "Tailored resume copied to clipboard",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy to clipboard",
        variant: "destructive",
      });
    }
  };

  const handleExport = async (format: "txt" | "docx") => {
    setIsExporting(true);
    try {
      const result = await getFinalTailoredResume(sessionId);
      if (result.success && result.data) {
        const resumeText = result.data.resumeText;
        const blob = new Blob([resumeText], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `tailored-resume.${format === "txt" ? "txt" : "doc"}`;
        a.click();
        URL.revokeObjectURL(url);

        toast({
          title: "Exported!",
          description: `Resume exported as ${format.toUpperCase()}`,
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to export resume",
        variant: "destructive",
      });
    } finally {
      setIsExporting(false);
    }
  };

  // If not generated yet, show generation UI
  if (!tailoredResume?.generated) {
    return (
      <div className="glass rounded-xl p-8 border-2 border-dashed border-border/50">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
            <Sparkles className="w-10 h-10 text-primary" />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Generate Your Tailored Resume
            </h2>
            <p className="text-muted-foreground">
              Our AI will analyze your resume and the job description to create
              an optimized version that highlights relevant skills, uses strong
              action verbs, and includes ATS-friendly keywords.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
            <div className="p-4 rounded-lg bg-muted/50">
              <Target className="w-6 h-6 text-primary mb-2" />
              <h3 className="font-semibold text-sm mb-1">ATS Keywords</h3>
              <p className="text-xs text-muted-foreground">
                Add missing keywords from the job description
              </p>
            </div>
            <div className="p-4 rounded-lg bg-muted/50">
              <TrendingUp className="w-6 h-6 text-primary mb-2" />
              <h3 className="font-semibold text-sm mb-1">Action Verbs</h3>
              <p className="text-xs text-muted-foreground">
                Replace weak verbs with strong, impactful ones
              </p>
            </div>
            <div className="p-4 rounded-lg bg-muted/50">
              <FileText className="w-6 h-6 text-primary mb-2" />
              <h3 className="font-semibold text-sm mb-1">Quantify Impact</h3>
              <p className="text-xs text-muted-foreground">
                Add metrics to highlight achievements
              </p>
            </div>
          </div>

          <Button
            size="lg"
            className="gradient-primary text-white"
            onClick={handleGenerate}
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Generate Tailored Resume
              </>
            )}
          </Button>

          <p className="text-xs text-muted-foreground">
            This process takes about 10-15 seconds
          </p>
        </div>
      </div>
    );
  }

  // If generated, show the editor
  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass rounded-xl p-4 border border-border/50">
          <div className="flex items-center gap-3 mb-2">
            <Target className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-sm">Keywords Added</h3>
          </div>
          <p className="text-2xl font-bold text-foreground">
            {tailoredResume.summary.keywordsAdded.length}
          </p>
          <div className="flex flex-wrap gap-1 mt-2">
            {tailoredResume.summary.keywordsAdded.slice(0, 5).map((keyword, index) => (
              <span
                key={index}
                className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary"
              >
                {keyword}
              </span>
            ))}
            {tailoredResume.summary.keywordsAdded.length > 5 && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                +{tailoredResume.summary.keywordsAdded.length - 5} more
              </span>
            )}
          </div>
        </div>

        <div className="glass rounded-xl p-4 border border-border/50">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-5 h-5 text-blue-500" />
            <h3 className="font-semibold text-sm">Verbs Strengthened</h3>
          </div>
          <p className="text-2xl font-bold text-foreground">
            {tailoredResume.summary.verbsStrengthened}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Weak verbs replaced with strong action verbs
          </p>
        </div>

        <div className="glass rounded-xl p-4 border border-border/50">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-5 h-5 text-green-500" />
            <h3 className="font-semibold text-sm">Metrics Added</h3>
          </div>
          <p className="text-2xl font-bold text-foreground">
            {tailoredResume.summary.metricsAdded}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Quantifiable achievements highlighted
          </p>
        </div>
      </div>

      {/* Export Actions */}
      <div className="flex items-center justify-between p-4 glass rounded-xl border border-border/50">
        <p className="text-sm text-muted-foreground">
          Review each section below and accept, reject, or edit the AI suggestions
        </p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleCopyToClipboard}>
            <Copy className="w-4 h-4 mr-2" />
            Copy
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleExport("txt")}
            disabled={isExporting}
          >
            <Download className="w-4 h-4 mr-2" />
            Export TXT
          </Button>
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-4">
        {tailoredResume.sections.map((section, index) => (
          <div
            key={index}
            className="glass rounded-xl border-2 border-border/50 overflow-hidden"
          >
            {/* Section Header */}
            <div className="p-4 bg-muted/30 border-b border-border/50 flex items-center justify-between">
              <h3 className="font-bold text-lg text-foreground">{section.name}</h3>
              {section.userAction && (
                <span
                  className={`text-xs px-3 py-1 rounded-full font-medium ${
                    section.userAction === "accepted"
                      ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
                      : section.userAction === "rejected"
                      ? "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300"
                      : "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                  }`}
                >
                  {section.userAction === "accepted"
                    ? "Accepted"
                    : section.userAction === "rejected"
                    ? "Rejected"
                    : "Edited"}
                </span>
              )}
            </div>

            {/* Section Content */}
            <div className="p-6">
              {/* Desktop: Side-by-side */}
              <div className="hidden lg:grid lg:grid-cols-2 lg:gap-6">
                {/* Original */}
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground mb-2">
                    Original
                  </h4>
                  <div className="p-4 rounded-lg bg-muted/30 border border-border/30">
                    <p className="text-sm text-foreground whitespace-pre-wrap">
                      {section.original}
                    </p>
                  </div>
                </div>

                {/* Optimized */}
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground mb-2">
                    Optimized
                  </h4>
                  {editingSection === index ? (
                    <Textarea
                      value={editedText}
                      onChange={(e) => setEditedText(e.target.value)}
                      className="min-h-[200px] font-mono text-sm"
                    />
                  ) : (
                    <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                      <p className="text-sm text-foreground whitespace-pre-wrap">
                        {section.optimized}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Mobile: Tabbed */}
              <div className="lg:hidden">
                <Tabs defaultValue="optimized">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="original">Original</TabsTrigger>
                    <TabsTrigger value="optimized">Optimized</TabsTrigger>
                  </TabsList>
                  <TabsContent value="original" className="mt-4">
                    <div className="p-4 rounded-lg bg-muted/30 border border-border/30">
                      <p className="text-sm text-foreground whitespace-pre-wrap">
                        {section.original}
                      </p>
                    </div>
                  </TabsContent>
                  <TabsContent value="optimized" className="mt-4">
                    {editingSection === index ? (
                      <Textarea
                        value={editedText}
                        onChange={(e) => setEditedText(e.target.value)}
                        className="min-h-[200px] font-mono text-sm"
                      />
                    ) : (
                      <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                        <p className="text-sm text-foreground whitespace-pre-wrap">
                          {section.optimized}
                        </p>
                      </div>
                    )}
                  </TabsContent>
                </Tabs>
              </div>

              {/* Changes & Reasoning */}
              <div className="mt-4 space-y-3">
                <div>
                  <h5 className="text-xs font-semibold text-muted-foreground mb-2">
                    Changes Made:
                  </h5>
                  <ul className="list-disc list-inside space-y-1">
                    {section.changes.map((change, changeIndex) => (
                      <li
                        key={changeIndex}
                        className="text-xs text-muted-foreground"
                      >
                        {change}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800">
                  <h5 className="text-xs font-semibold text-blue-900 dark:text-blue-100 mb-1">
                    Why These Changes?
                  </h5>
                  <p className="text-xs text-blue-700 dark:text-blue-300">
                    {section.reasoning}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex items-center gap-2">
                {editingSection === index ? (
                  <>
                    <Button
                      size="sm"
                      onClick={() =>
                        handleSectionAction(index, "edited")
                      }
                      className="gradient-primary text-white"
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Save Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setEditingSection(null);
                        setEditedText("");
                      }}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      size="sm"
                      variant={
                        section.userAction === "accepted"
                          ? "default"
                          : "outline"
                      }
                      onClick={() => handleSectionAction(index, "accepted")}
                      className={
                        section.userAction === "accepted"
                          ? "bg-green-600 hover:bg-green-700"
                          : ""
                      }
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Accept
                    </Button>
                    <Button
                      size="sm"
                      variant={
                        section.userAction === "rejected"
                          ? "default"
                          : "outline"
                      }
                      onClick={() => handleSectionAction(index, "rejected")}
                      className={
                        section.userAction === "rejected"
                          ? "bg-red-600 hover:bg-red-700"
                          : ""
                      }
                    >
                      <X className="w-4 h-4 mr-2" />
                      Reject
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setEditingSection(index);
                        setEditedText(section.optimized);
                      }}
                    >
                      <Edit3 className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <div className="flex items-center justify-between pt-6">
        <Button variant="outline" onClick={() => router.back()}>
          Back
        </Button>
        <Button
          className="gradient-primary text-white"
          onClick={() => router.push(`/ai/job-prep/${sessionId}/questions`)}
        >
          Continue to Questions
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
