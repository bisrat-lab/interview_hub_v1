"use client";

import { useState } from "react";
import {
  Code,
  Lightbulb,
  Target,
  Calendar,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  Sparkles,
  AlertCircle,
  AlertTriangle,
  Info,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/hooks/use-toast";
import {
  calculateResumeScore,
  getSeverityColor,
  getWeaknessIcon,
  getWeaknessLabel,
  groupByWeaknessType,
} from "@/lib/utils/resumeScore";

interface InterviewQuestion {
  question: string;
  expectedAnswer: string;
  category: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

interface CodingChallenge {
  title: string;
  description: string;
  difficulty: "Easy" | "Medium" | "Hard";
  technologies: string[];
  testCases?: string[];
}

interface SkillGap {
  skill: string;
  status: "strong" | "missing" | "weak";
  recommendation: string;
  weaknessType?: "keyword" | "formatting" | "experience" | "ats";
  severity?: "critical" | "moderate" | "minor";
  resumeContext?: string;
}

interface PreparationDay {
  day: number;
  title: string;
  topics: string[];
  tasks: string[];
}

interface ResumeQuestion {
  question: string;
  relatedProject?: string;
  category: string;
}

interface JobPrepResultsProps {
  extractedSkills: string[];
  interviewQuestions: InterviewQuestion[];
  codingChallenges: CodingChallenge[];
  skillGaps: SkillGap[];
  preparationPlan: PreparationDay[];
  resumeQuestions: ResumeQuestion[];
}

const JobPrepResults = ({
  extractedSkills,
  interviewQuestions,
  codingChallenges,
  skillGaps,
  preparationPlan,
  resumeQuestions,
}: JobPrepResultsProps) => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(["skills", "questions"])
  );
  const [copiedIndex, setCopiedIndex] = useState<{section: string; index: number} | null>(null);

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  const copyToClipboard = async (text: string, section: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex({ section, index });
      toast({
        title: "Copied!",
        description: "Content copied to clipboard",
      });
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy to clipboard",
        variant: "destructive",
      });
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "text-green-600 bg-green-100 dark:bg-green-950 dark:text-green-400";
      case "Medium":
        return "text-yellow-600 bg-yellow-100 dark:bg-yellow-950 dark:text-yellow-400";
      case "Hard":
        return "text-red-600 bg-red-100 dark:bg-red-950 dark:text-red-400";
      default:
        return "text-gray-600 bg-gray-100 dark:bg-gray-800 dark:text-gray-400";
    }
  };

  const getSkillStatusColor = (status: string) => {
    switch (status) {
      case "strong":
        return "text-green-600 bg-green-100 dark:bg-green-950 dark:text-green-400 border-green-300";
      case "missing":
        return "text-red-600 bg-red-100 dark:bg-red-950 dark:text-red-400 border-red-300";
      case "weak":
        return "text-yellow-600 bg-yellow-100 dark:bg-yellow-950 dark:text-yellow-400 border-yellow-300";
      default:
        return "text-gray-600 bg-gray-100 dark:bg-gray-800 dark:text-gray-400 border-gray-300";
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      {/* Extracted Skills */}
      <section className="relative">
        <div className="glass rounded-2xl p-6 border-2 border-border/50 hover:border-primary/50 transition-all duration-300 overflow-hidden">
          <button
            onClick={() => toggleSection("skills")}
            className="w-full flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <h2 className="text-2xl font-bold text-foreground">Extracted Skills</h2>
                <p className="text-sm text-muted-foreground">
                  {extractedSkills.length} key skills identified
                </p>
              </div>
            </div>
            {expandedSections.has("skills") ? (
              <ChevronUp className="w-5 h-5 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-5 h-5 text-muted-foreground" />
            )}
          </button>

          {expandedSections.has("skills") && (
            <div className="mt-6 flex flex-wrap gap-2">
              {extractedSkills.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Interview Questions */}
      <section className="relative">
        <div className="glass rounded-2xl p-6 border-2 border-border/50 hover:border-primary/50 transition-all duration-300 overflow-hidden">
          <button
            onClick={() => toggleSection("questions")}
            className="w-full flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <h2 className="text-2xl font-bold text-foreground">Interview Questions</h2>
                <p className="text-sm text-muted-foreground">
                  {interviewQuestions.length} targeted questions
                </p>
              </div>
            </div>
            {expandedSections.has("questions") ? (
              <ChevronUp className="w-5 h-5 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-5 h-5 text-muted-foreground" />
            )}
          </button>

          {expandedSections.has("questions") && (
            <div className="mt-6 space-y-4">
              {interviewQuestions.map((q, index) => (
                <div
                  key={index}
                  className="surface-2 rounded-xl p-5 border border-border/30 hover:border-primary/30 transition-all duration-200"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">
                          {q.category}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${getDifficultyColor(q.difficulty)}`}>
                          {q.difficulty}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-foreground mb-2">
                        {q.question}
                      </h3>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => copyToClipboard(`Q: ${q.question}\n\nA: ${q.expectedAnswer}`, "questions", index)}
                    >
                      {copiedIndex?.section === "questions" && copiedIndex?.index === index ? (
                        <Check className="w-4 h-4 text-green-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                  <div className="pl-4 border-l-2 border-primary/30">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {q.expectedAnswer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Coding Challenges */}
      <section className="relative">
        <div className="glass rounded-2xl p-6 border-2 border-border/50 hover:border-primary/50 transition-all duration-300 overflow-hidden">
          <button
            onClick={() => toggleSection("challenges")}
            className="w-full flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                <Code className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <h2 className="text-2xl font-bold text-foreground">Coding Challenges</h2>
                <p className="text-sm text-muted-foreground">
                  {codingChallenges.length} practical challenges
                </p>
              </div>
            </div>
            {expandedSections.has("challenges") ? (
              <ChevronUp className="w-5 h-5 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-5 h-5 text-muted-foreground" />
            )}
          </button>

          {expandedSections.has("challenges") && (
            <div className="mt-6 space-y-4">
              {codingChallenges.map((challenge, index) => (
                <div
                  key={index}
                  className="surface-2 rounded-xl p-5 border border-border/30 hover:border-primary/30 transition-all duration-200"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${getDifficultyColor(challenge.difficulty)}`}>
                          {challenge.difficulty}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-2">
                        {challenge.title}
                      </h3>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => copyToClipboard(`${challenge.title}\n\n${challenge.description}`, "challenges", index)}
                    >
                      {copiedIndex?.section === "challenges" && copiedIndex?.index === index ? (
                        <Check className="w-4 h-4 text-green-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                    {challenge.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {challenge.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 rounded-full bg-secondary/10 text-secondary border border-secondary/20 text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {challenge.testCases && challenge.testCases.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-border/30">
                      <p className="text-xs font-semibold text-muted-foreground mb-2">Test Cases:</p>
                      <ul className="list-disc list-inside space-y-1">
                        {challenge.testCases.map((testCase, tcIndex) => (
                          <li key={tcIndex} className="text-xs text-muted-foreground">
                            {testCase}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Skill Gap Analysis & Resume Weakness Detector */}
      <section className="relative">
        <div className="glass rounded-2xl p-6 border-2 border-border/50 hover:border-primary/50 transition-all duration-300 overflow-hidden">
          <button
            onClick={() => toggleSection("skillGaps")}
            className="w-full flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <h2 className="text-2xl font-bold text-foreground">Skill Gap & Resume Analysis</h2>
                <p className="text-sm text-muted-foreground">
                  {skillGaps.length} skills analyzed with weakness detection
                </p>
              </div>
            </div>
            {expandedSections.has("skillGaps") ? (
              <ChevronUp className="w-5 h-5 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-5 h-5 text-muted-foreground" />
            )}
          </button>

          {expandedSections.has("skillGaps") && (
            <div className="mt-6 space-y-6">
              {/* Resume Strength Score */}
              {(() => {
                const scoreData = calculateResumeScore(skillGaps);
                return (
                  <div className="surface-2 rounded-xl p-6 border-2 border-border/30">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-foreground mb-1">Resume Strength Score</h3>
                        <p className="text-sm text-muted-foreground">{scoreData.description}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <p className={`text-4xl font-bold ${
                            scoreData.color === "green" ? "text-green-600 dark:text-green-400" :
                            scoreData.color === "blue" ? "text-blue-600 dark:text-blue-400" :
                            scoreData.color === "yellow" ? "text-yellow-600 dark:text-yellow-400" :
                            "text-red-600 dark:text-red-400"
                          }`}>
                            {scoreData.score}
                          </p>
                          <p className="text-xs text-muted-foreground uppercase font-semibold">{scoreData.rating}</p>
                        </div>
                        <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                          scoreData.color === "green" ? "bg-green-100 dark:bg-green-950" :
                          scoreData.color === "blue" ? "bg-blue-100 dark:bg-blue-950" :
                          scoreData.color === "yellow" ? "bg-yellow-100 dark:bg-yellow-950" :
                          "bg-red-100 dark:bg-red-950"
                        }`}>
                          <TrendingUp className={`w-8 h-8 ${
                            scoreData.color === "green" ? "text-green-600 dark:text-green-400" :
                            scoreData.color === "blue" ? "text-blue-600 dark:text-blue-400" :
                            scoreData.color === "yellow" ? "text-yellow-600 dark:text-yellow-400" :
                            "text-red-600 dark:text-red-400"
                          }`} />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Tabbed Weakness View */}
              {(() => {
                const groupedGaps = groupByWeaknessType(skillGaps);
                const hasWeaknesses = skillGaps.some(gap => gap.weaknessType);

                if (!hasWeaknesses) {
                  // Fallback to simple list if no weakness types
                  return (
                    <div className="space-y-3">
                      {skillGaps.map((gap, index) => (
                        <div
                          key={index}
                          className={`surface-2 rounded-xl p-4 border-2 ${getSkillStatusColor(gap.status)} transition-all duration-200`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-base font-semibold text-foreground">
                              {gap.skill}
                            </h3>
                            <span className={`text-xs px-3 py-1 rounded-full font-semibold uppercase ${getSkillStatusColor(gap.status)}`}>
                              {gap.status}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {gap.recommendation}
                          </p>
                        </div>
                      ))}
                    </div>
                  );
                }

                return (
                  <Tabs defaultValue="all" className="w-full">
                    <TabsList className="grid w-full grid-cols-5">
                      <TabsTrigger value="all">
                        All ({skillGaps.length})
                      </TabsTrigger>
                      <TabsTrigger value="keyword">
                        {getWeaknessIcon("keyword")} Keywords ({groupedGaps.keyword.length})
                      </TabsTrigger>
                      <TabsTrigger value="formatting">
                        {getWeaknessIcon("formatting")} Format ({groupedGaps.formatting.length})
                      </TabsTrigger>
                      <TabsTrigger value="experience">
                        {getWeaknessIcon("experience")} Experience ({groupedGaps.experience.length})
                      </TabsTrigger>
                      <TabsTrigger value="ats">
                        {getWeaknessIcon("ats")} ATS ({groupedGaps.ats.length})
                      </TabsTrigger>
                    </TabsList>

                    {/* All Tab */}
                    <TabsContent value="all" className="space-y-3 mt-4">
                      {skillGaps.map((gap, index) => (
                        <div
                          key={index}
                          className="surface-2 rounded-xl p-4 border border-border/30 hover:border-primary/30 transition-all duration-200"
                        >
                          <div className="flex items-start justify-between gap-3 mb-3">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="text-base font-semibold text-foreground">
                                {gap.weaknessType && `${getWeaknessIcon(gap.weaknessType)} `}
                                {gap.skill}
                              </h3>
                              <span className={`text-xs px-2 py-1 rounded-full font-semibold uppercase ${getSkillStatusColor(gap.status)}`}>
                                {gap.status}
                              </span>
                              {gap.severity && (
                                <span className={`text-xs px-2 py-1 rounded-full font-medium border ${getSeverityColor(gap.severity)}`}>
                                  {gap.severity === "critical" && <AlertCircle className="w-3 h-3 inline mr-1" />}
                                  {gap.severity === "moderate" && <AlertTriangle className="w-3 h-3 inline mr-1" />}
                                  {gap.severity === "minor" && <Info className="w-3 h-3 inline mr-1" />}
                                  {gap.severity}
                                </span>
                              )}
                              {gap.weaknessType && (
                                <span className="text-xs px-2 py-1 rounded-full bg-secondary/10 text-secondary font-medium">
                                  {getWeaknessLabel(gap.weaknessType)}
                                </span>
                              )}
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {gap.recommendation}
                          </p>
                          {gap.resumeContext && (
                            <div className="mt-3 pt-3 border-t border-border/20">
                              <p className="text-xs font-semibold text-muted-foreground mb-1">Context:</p>
                              <p className="text-xs text-muted-foreground italic">
                                {gap.resumeContext}
                              </p>
                            </div>
                          )}
                        </div>
                      ))}
                    </TabsContent>

                    {/* Keyword Tab */}
                    <TabsContent value="keyword" className="space-y-3 mt-4">
                      {groupedGaps.keyword.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">
                          <p className="text-sm">No missing keyword issues found</p>
                        </div>
                      ) : (
                        groupedGaps.keyword.map((gap, index) => (
                          <div
                            key={index}
                            className="surface-2 rounded-xl p-4 border border-border/30 hover:border-primary/30 transition-all duration-200"
                          >
                            <div className="flex items-start justify-between gap-3 mb-3">
                              <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="text-base font-semibold text-foreground">
                                  {getWeaknessIcon("keyword")} {gap.skill}
                                </h3>
                                {gap.severity && (
                                  <span className={`text-xs px-2 py-1 rounded-full font-medium border ${getSeverityColor(gap.severity)}`}>
                                    {gap.severity === "critical" && <AlertCircle className="w-3 h-3 inline mr-1" />}
                                    {gap.severity === "moderate" && <AlertTriangle className="w-3 h-3 inline mr-1" />}
                                    {gap.severity === "minor" && <Info className="w-3 h-3 inline mr-1" />}
                                    {gap.severity}
                                  </span>
                                )}
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">
                              {gap.recommendation}
                            </p>
                            {gap.resumeContext && (
                              <div className="mt-3 pt-3 border-t border-border/20">
                                <p className="text-xs font-semibold text-muted-foreground mb-1">Context:</p>
                                <p className="text-xs text-muted-foreground italic">
                                  {gap.resumeContext}
                                </p>
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </TabsContent>

                    {/* Formatting Tab */}
                    <TabsContent value="formatting" className="space-y-3 mt-4">
                      {groupedGaps.formatting.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">
                          <p className="text-sm">No formatting issues found</p>
                        </div>
                      ) : (
                        groupedGaps.formatting.map((gap, index) => (
                          <div
                            key={index}
                            className="surface-2 rounded-xl p-4 border border-border/30 hover:border-primary/30 transition-all duration-200"
                          >
                            <div className="flex items-start justify-between gap-3 mb-3">
                              <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="text-base font-semibold text-foreground">
                                  {getWeaknessIcon("formatting")} {gap.skill}
                                </h3>
                                {gap.severity && (
                                  <span className={`text-xs px-2 py-1 rounded-full font-medium border ${getSeverityColor(gap.severity)}`}>
                                    {gap.severity === "critical" && <AlertCircle className="w-3 h-3 inline mr-1" />}
                                    {gap.severity === "moderate" && <AlertTriangle className="w-3 h-3 inline mr-1" />}
                                    {gap.severity === "minor" && <Info className="w-3 h-3 inline mr-1" />}
                                    {gap.severity}
                                  </span>
                                )}
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">
                              {gap.recommendation}
                            </p>
                            {gap.resumeContext && (
                              <div className="mt-3 pt-3 border-t border-border/20">
                                <p className="text-xs font-semibold text-muted-foreground mb-1">Context:</p>
                                <p className="text-xs text-muted-foreground italic">
                                  {gap.resumeContext}
                                </p>
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </TabsContent>

                    {/* Experience Tab */}
                    <TabsContent value="experience" className="space-y-3 mt-4">
                      {groupedGaps.experience.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">
                          <p className="text-sm">No experience gaps found</p>
                        </div>
                      ) : (
                        groupedGaps.experience.map((gap, index) => (
                          <div
                            key={index}
                            className="surface-2 rounded-xl p-4 border border-border/30 hover:border-primary/30 transition-all duration-200"
                          >
                            <div className="flex items-start justify-between gap-3 mb-3">
                              <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="text-base font-semibold text-foreground">
                                  {getWeaknessIcon("experience")} {gap.skill}
                                </h3>
                                {gap.severity && (
                                  <span className={`text-xs px-2 py-1 rounded-full font-medium border ${getSeverityColor(gap.severity)}`}>
                                    {gap.severity === "critical" && <AlertCircle className="w-3 h-3 inline mr-1" />}
                                    {gap.severity === "moderate" && <AlertTriangle className="w-3 h-3 inline mr-1" />}
                                    {gap.severity === "minor" && <Info className="w-3 h-3 inline mr-1" />}
                                    {gap.severity}
                                  </span>
                                )}
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">
                              {gap.recommendation}
                            </p>
                            {gap.resumeContext && (
                              <div className="mt-3 pt-3 border-t border-border/20">
                                <p className="text-xs font-semibold text-muted-foreground mb-1">Context:</p>
                                <p className="text-xs text-muted-foreground italic">
                                  {gap.resumeContext}
                                </p>
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </TabsContent>

                    {/* ATS Tab */}
                    <TabsContent value="ats" className="space-y-3 mt-4">
                      {groupedGaps.ats.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">
                          <p className="text-sm">No ATS optimization issues found</p>
                        </div>
                      ) : (
                        groupedGaps.ats.map((gap, index) => (
                          <div
                            key={index}
                            className="surface-2 rounded-xl p-4 border border-border/30 hover:border-primary/30 transition-all duration-200"
                          >
                            <div className="flex items-start justify-between gap-3 mb-3">
                              <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="text-base font-semibold text-foreground">
                                  {getWeaknessIcon("ats")} {gap.skill}
                                </h3>
                                {gap.severity && (
                                  <span className={`text-xs px-2 py-1 rounded-full font-medium border ${getSeverityColor(gap.severity)}`}>
                                    {gap.severity === "critical" && <AlertCircle className="w-3 h-3 inline mr-1" />}
                                    {gap.severity === "moderate" && <AlertTriangle className="w-3 h-3 inline mr-1" />}
                                    {gap.severity === "minor" && <Info className="w-3 h-3 inline mr-1" />}
                                    {gap.severity}
                                  </span>
                                )}
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">
                              {gap.recommendation}
                            </p>
                            {gap.resumeContext && (
                              <div className="mt-3 pt-3 border-t border-border/20">
                                <p className="text-xs font-semibold text-muted-foreground mb-1">Context:</p>
                                <p className="text-xs text-muted-foreground italic">
                                  {gap.resumeContext}
                                </p>
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </TabsContent>
                  </Tabs>
                );
              })()}
            </div>
          )}
        </div>
      </section>

      {/* Preparation Roadmap */}
      <section className="relative">
        <div className="glass rounded-2xl p-6 border-2 border-border/50 hover:border-primary/50 transition-all duration-300 overflow-hidden">
          <button
            onClick={() => toggleSection("roadmap")}
            className="w-full flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <h2 className="text-2xl font-bold text-foreground">Preparation Roadmap</h2>
                <p className="text-sm text-muted-foreground">
                  {preparationPlan.length}-day preparation plan
                </p>
              </div>
            </div>
            {expandedSections.has("roadmap") ? (
              <ChevronUp className="w-5 h-5 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-5 h-5 text-muted-foreground" />
            )}
          </button>

          {expandedSections.has("roadmap") && (
            <div className="mt-6 space-y-4">
              {preparationPlan.map((day, index) => (
                <div
                  key={index}
                  className="surface-2 rounded-xl p-5 border border-border/30 hover:border-primary/30 transition-all duration-200"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-lg">
                      {day.day}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-foreground mb-3">
                        {day.title}
                      </h3>
                      <div className="space-y-3">
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground mb-2">Topics:</p>
                          <div className="flex flex-wrap gap-2">
                            {day.topics.map((topic, topicIndex) => (
                              <span
                                key={topicIndex}
                                className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
                              >
                                {topic}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground mb-2">Tasks:</p>
                          <ul className="list-disc list-inside space-y-1">
                            {day.tasks.map((task, taskIndex) => (
                              <li key={taskIndex} className="text-sm text-muted-foreground">
                                {task}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Resume-Based Questions */}
      {resumeQuestions.length > 0 && (
        <section className="relative">
          <div className="glass rounded-2xl p-6 border-2 border-border/50 hover:border-primary/50 transition-all duration-300 overflow-hidden">
            <button
              onClick={() => toggleSection("resumeQuestions")}
              className="w-full flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                  <Lightbulb className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <h2 className="text-2xl font-bold text-foreground">Resume-Based Questions</h2>
                  <p className="text-sm text-muted-foreground">
                    {resumeQuestions.length} questions about your experience
                  </p>
                </div>
              </div>
              {expandedSections.has("resumeQuestions") ? (
                <ChevronUp className="w-5 h-5 text-muted-foreground" />
              ) : (
                <ChevronDown className="w-5 h-5 text-muted-foreground" />
              )}
            </button>

            {expandedSections.has("resumeQuestions") && (
              <div className="mt-6 space-y-3">
                {resumeQuestions.map((q, index) => (
                  <div
                    key={index}
                    className="surface-2 rounded-xl p-4 border border-border/30 hover:border-primary/30 transition-all duration-200"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs px-2 py-1 rounded-full bg-secondary/10 text-secondary font-medium">
                            {q.category}
                          </span>
                          {q.relatedProject && (
                            <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">
                              {q.relatedProject}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-foreground font-medium">
                          {q.question}
                        </p>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => copyToClipboard(q.question, "resumeQuestions", index)}
                      >
                        {copiedIndex?.section === "resumeQuestions" && copiedIndex?.index === index ? (
                          <Check className="w-4 h-4 text-green-600" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};

export default JobPrepResults;
