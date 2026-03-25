"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  Code2,
  Lightbulb,
  TrendingUp,
  AlertTriangle,
  Zap,
  Lock,
  Eye,
  ChevronDown,
  ChevronUp,
  ArrowUp,
} from "lucide-react";
import { getPrimaryEditorialSolution } from "@/lib/action/editorialSolutions";
import Editor from "@monaco-editor/react";

interface EditorialSolutionProps {
  challengeId: string;
  language?: string;
  hasAttempted?: boolean; // Whether user has attempted the challenge
  allowUnlock?: boolean; // Allow users to unlock without attempting
}

const EditorialSolution = ({
  challengeId,
  language = "javascript",
  hasAttempted = false,
  allowUnlock = true,
}: EditorialSolutionProps) => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [editorial, setEditorial] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    explanation: true,
    code: true,
    complexity: false,
    insights: false,
    alternatives: false,
    mistakes: false,
    tips: false,
  });

  const fetchEditorial = async () => {
    setIsLoading(true);
    try {
      const result = await getPrimaryEditorialSolution(challengeId, language);
      if (result.success && result.data) {
        setEditorial(result.data);
      }
    } catch (error) {
      console.error("Error fetching editorial:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isUnlocked) {
      fetchEditorial();
    }
  }, [isUnlocked, challengeId, language]);

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections({ ...expandedSections, [section]: !expandedSections[section] });
  };

  const unlockEditorial = () => {
    setIsUnlocked(true);
  };

  // Show unlock message if not attempted and not unlocked
  if (!hasAttempted && !isUnlocked) {
    return (
      <Card className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border-2 border-blue-200/50 dark:border-blue-800/30">
        <CardContent className="p-6 text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
            <Lock className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Editorial Solution Locked
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              {allowUnlock
                ? "Try solving the problem first, or unlock the editorial to learn the optimal approach."
                : "Run your code at least once to unlock the editorial solution."}
            </p>
          </div>
          {allowUnlock && (
            <Button
              onClick={unlockEditorial}
              className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600"
            >
              <Eye className="w-4 h-4 mr-2" />
              Unlock Editorial Solution
            </Button>
          )}
        </CardContent>
      </Card>
    );
  }

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
            <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!editorial) {
    return (
      <Card className="bg-gray-50 dark:bg-gray-900">
        <CardContent className="p-6 text-center">
          <BookOpen className="w-12 h-12 mx-auto text-gray-400 mb-3" />
          <p className="text-sm text-gray-600 dark:text-gray-400">
            No editorial solution available for this challenge yet.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <Card className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white border-0">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Editorial Solution</h3>
              <p className="text-sm text-white/80">
                Optimal approach with detailed explanation
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Approach & Explanation */}
      <CollapsibleSection
        title="Approach & Explanation"
        icon={<Lightbulb className="w-5 h-5" />}
        isExpanded={expandedSections.explanation}
        onToggle={() => toggleSection("explanation")}
        accentColor="emerald"
      >
        <div className="space-y-3">
          <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
            <h4 className="font-semibold text-emerald-900 dark:text-emerald-300 mb-2">
              High-Level Approach
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
              {editorial.approach}
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
              Step-by-Step Explanation
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
              {editorial.explanation}
            </p>
          </div>
        </div>
      </CollapsibleSection>

      {/* Code Solution */}
      <CollapsibleSection
        title="Code Solution"
        icon={<Code2 className="w-5 h-5" />}
        isExpanded={expandedSections.code}
        onToggle={() => toggleSection("code")}
        accentColor="blue"
      >
        <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
          <Editor
            height="300px"
            language={editorial.language}
            value={editorial.code}
            theme="vs-dark"
            options={{
              readOnly: true,
              minimap: { enabled: false },
              fontSize: 14,
              scrollBeyondLastLine: false,
            }}
          />
        </div>
      </CollapsibleSection>

      {/* Complexity Analysis */}
      <CollapsibleSection
        title="Complexity Analysis"
        icon={<TrendingUp className="w-5 h-5" />}
        isExpanded={expandedSections.complexity}
        onToggle={() => toggleSection("complexity")}
        accentColor="purple"
      >
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-purple-50 dark:bg-purple-950/20 rounded-lg border border-purple-200 dark:border-purple-800">
            <div className="text-xs text-purple-600 dark:text-purple-400 font-medium mb-1">
              Time Complexity
            </div>
            <div className="text-2xl font-bold text-purple-900 dark:text-purple-300">
              {editorial.timeComplexity}
            </div>
          </div>
          <div className="p-4 bg-purple-50 dark:bg-purple-950/20 rounded-lg border border-purple-200 dark:border-purple-800">
            <div className="text-xs text-purple-600 dark:text-purple-400 font-medium mb-1">
              Space Complexity
            </div>
            <div className="text-2xl font-bold text-purple-900 dark:text-purple-300">
              {editorial.spaceComplexity}
            </div>
          </div>
        </div>
      </CollapsibleSection>

      {/* Key Insights */}
      {editorial.keyInsights && editorial.keyInsights.length > 0 && (
        <CollapsibleSection
          title="Key Insights"
          icon={<Zap className="w-5 h-5" />}
          isExpanded={expandedSections.insights}
          onToggle={() => toggleSection("insights")}
          accentColor="yellow"
        >
          <ul className="space-y-2">
            {editorial.keyInsights.map((insight: string, index: number) => (
              <li
                key={index}
                className="flex items-start gap-2 p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg border border-yellow-200 dark:border-yellow-800"
              >
                <Zap className="w-4 h-4 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700 dark:text-gray-300">{insight}</span>
              </li>
            ))}
          </ul>
        </CollapsibleSection>
      )}

      {/* Common Mistakes */}
      {editorial.commonMistakes && editorial.commonMistakes.length > 0 && (
        <CollapsibleSection
          title="Common Mistakes to Avoid"
          icon={<AlertTriangle className="w-5 h-5" />}
          isExpanded={expandedSections.mistakes}
          onToggle={() => toggleSection("mistakes")}
          accentColor="red"
        >
          <ul className="space-y-2">
            {editorial.commonMistakes.map((mistake: string, index: number) => (
              <li
                key={index}
                className="flex items-start gap-2 p-3 bg-red-50 dark:bg-red-950/20 rounded-lg border border-red-200 dark:border-red-800"
              >
                <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700 dark:text-gray-300">{mistake}</span>
              </li>
            ))}
          </ul>
        </CollapsibleSection>
      )}

      {/* Alternative Approaches */}
      {editorial.alternatives && editorial.alternatives.length > 0 && (
        <CollapsibleSection
          title="Alternative Approaches"
          icon={<ArrowUp className="w-5 h-5" />}
          isExpanded={expandedSections.alternatives}
          onToggle={() => toggleSection("alternatives")}
          accentColor="indigo"
        >
          <div className="space-y-4">
            {editorial.alternatives.map((alt: any, index: number) => (
              <div
                key={index}
                className="p-4 bg-indigo-50 dark:bg-indigo-950/20 rounded-lg border border-indigo-200 dark:border-indigo-800"
              >
                <h5 className="font-semibold text-indigo-900 dark:text-indigo-300 mb-2">
                  {alt.title}
                </h5>
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                  {alt.description}
                </p>
                <div className="flex gap-4 text-xs text-gray-600 dark:text-gray-400">
                  <span>Time: {alt.timeComplexity}</span>
                  <span>Space: {alt.spaceComplexity}</span>
                </div>
                {alt.whenToUse && (
                  <p className="text-xs text-indigo-600 dark:text-indigo-400 mt-2">
                    💡 {alt.whenToUse}
                  </p>
                )}
              </div>
            ))}
          </div>
        </CollapsibleSection>
      )}
    </div>
  );
};

// Collapsible Section Component
interface CollapsibleSectionProps {
  title: string;
  icon: React.ReactNode;
  isExpanded: boolean;
  onToggle: () => void;
  accentColor: string;
  children: React.ReactNode;
}

const CollapsibleSection = ({
  title,
  icon,
  isExpanded,
  onToggle,
  accentColor,
  children,
}: CollapsibleSectionProps) => {
  const colorClasses = {
    emerald: "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-300",
    blue: "bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-300",
    purple: "bg-purple-50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-800 text-purple-900 dark:text-purple-300",
    yellow: "bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800 text-yellow-900 dark:text-yellow-300",
    red: "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800 text-red-900 dark:text-red-300",
    indigo: "bg-indigo-50 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-800 text-indigo-900 dark:text-indigo-300",
  }[accentColor];

  return (
    <Card className="border-2 border-border/50">
      <CardContent className="p-0">
        <button
          onClick={onToggle}
          className={`w-full p-4 flex items-center justify-between transition-colors hover:bg-muted/50 ${colorClasses}`}
        >
          <div className="flex items-center gap-3">
            {icon}
            <h4 className="font-semibold">{title}</h4>
          </div>
          {isExpanded ? (
            <ChevronUp className="w-5 h-5" />
          ) : (
            <ChevronDown className="w-5 h-5" />
          )}
        </button>
        {isExpanded && <div className="p-4 border-t border-border/50">{children}</div>}
      </CardContent>
    </Card>
  );
};

export default EditorialSolution;
