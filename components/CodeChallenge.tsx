// components/CodeChallenge.tsx
"use client";
import React, { useRef, useState, useEffect, useMemo } from "react";
import Editor from "@monaco-editor/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Timer, Lightbulb, Lock, ArrowRight, Sparkles } from "lucide-react";
import LanguageSelector from "@/components/LanguageSelector";
import CodeOutput from "./CodeOutput";
import { ScrollArea } from "@/components/ui/scroll-area";
import HintsPanel from "@/components/challenge/HintsPanel";
import EditorialSolution from "@/components/challenge/EditorialSolution";
import ChallengeFiltersComponent, { ChallengeFilters } from "@/components/challenge/ChallengeFilters";
import Link from "next/link";
import { GUEST_FREE_CHALLENGE_COUNT } from "@/lib/access/freeTier";

interface CodeChallengeProps {
  challenges: any[];
  userProgress: any[] | null;
  userStats: any | null;
  isAuthenticated: boolean;
}

// Free challenges are fixed by catalogue position (shared with the server-side
// editorial gate), so UI filters cannot unlock premium challenges.
const FREE_CHALLENGES_COUNT = GUEST_FREE_CHALLENGE_COUNT;

const CodeChallenge = ({
  challenges,
  userProgress,
  userStats,
  isAuthenticated
}: CodeChallengeProps) => {
  // `challenges` arrives in canonical catalogue order, matching the server's
  // free set (lib/access/freeChallenges.ts).
  const freeChallengeIds = useMemo(
    () => new Set(challenges.slice(0, FREE_CHALLENGES_COUNT).map((c: any) => c.id)),
    [challenges]
  );
  const isFreeChallengeId = (id: unknown) => typeof id === "string" && freeChallengeIds.has(id);

  const [activeChallenge, setActiveChallenge] = useState(0);
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState(
    challenges[0]?.starterCode?.["javascript"] || "// No challenges available"
  );
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const editorRef = useRef(null);

  // Filtering state
  const [filters, setFilters] = useState<ChallengeFilters>({
    search: "",
    difficulty: [],
    category: [],
    status: [],
    companies: [],
    tags: [],
  });

  // Helper function to get progress for a challenge
  const getChallengeProgressStatus = (challengeId: string) => {
    if (!userProgress) return "not_started";
    const progress = userProgress.find((p: any) => p.challengeId === challengeId);
    return progress?.status || "not_started";
  };

  // Extract unique values for filters
  const availableCategories = Array.from(
    new Set(challenges.map((c: any) => c.category).filter(Boolean))
  ).sort();

  const availableCompanies = Array.from(
    new Set(challenges.flatMap((c: any) => c.companies || []))
  ).sort();

  const availableTags = Array.from(
    new Set(challenges.flatMap((c: any) => c.tags || []))
  ).sort();

  // Filtering logic
  const filteredChallenges = challenges.filter((challenge: any) => {
    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const matchesSearch =
        challenge.title.toLowerCase().includes(searchLower) ||
        challenge.description.toLowerCase().includes(searchLower);
      if (!matchesSearch) return false;
    }

    // Difficulty filter
    if (filters.difficulty.length > 0) {
      if (!filters.difficulty.includes(challenge.difficulty)) return false;
    }

    // Category filter
    if (filters.category.length > 0) {
      if (!challenge.category || !filters.category.includes(challenge.category)) return false;
    }

    // Status filter
    if (filters.status.length > 0) {
      const status = getChallengeProgressStatus(challenge.id);
      if (!filters.status.includes(status)) return false;
    }

    // Companies filter
    if (filters.companies.length > 0) {
      if (!challenge.companies || !challenge.companies.some((c: string) => filters.companies.includes(c))) {
        return false;
      }
    }

    // Tags filter
    if (filters.tags.length > 0) {
      if (!challenge.tags || !challenge.tags.some((t: string) => filters.tags.includes(t))) {
        return false;
      }
    }

    return true;
  });

  // Update active challenge when filters change
  useEffect(() => {
    if (filteredChallenges.length > 0) {
      if (activeChallenge >= filteredChallenges.length) {
        setActiveChallenge(0);
        setCode(filteredChallenges[0].starterCode[language] || "");
      } else {
        // Update code for current active challenge in case it changed
        setCode(filteredChallenges[activeChallenge]?.starterCode?.[language] || "");
      }
    } else {
      setCode("// No challenges match your filters");
    }
  }, [filteredChallenges.length, filters]);

  const handleChallengeSelect = (index: number) => {
    // Check if challenge is locked
    if (!isAuthenticated && !isFreeChallengeId(filteredChallenges[index]?.id)) {
      return; // Don't allow selection of locked challenges
    }

    setActiveChallenge(index);
    setCode(filteredChallenges[index].starterCode[language]);
  };

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
    setCode(filteredChallenges[activeChallenge].starterCode[lang]);
  };

  const handleEditorMount = (editor: any) => {
    editorRef.current = editor;
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // Check if current challenge is locked
  const isCurrentChallengeLocked =
    !isAuthenticated && !isFreeChallengeId(filteredChallenges[activeChallenge]?.id);

  return (
    <div className="min-h-screen p-2 md:p-10">
      {/* Login CTA Banner - Show after scrolling past free challenges */}
      {!isAuthenticated && (
        <div className="mb-6 relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 p-[2px] shadow-2xl animate-gradient">
          <div className="glass rounded-[14px] p-6 bg-background/95 backdrop-blur-xl">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold gradient-text">
                    Unlock All {challenges.length} Coding Challenges
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    You've accessed {FREE_CHALLENGES_COUNT} free challenges. Sign in to unlock {challenges.length - FREE_CHALLENGES_COUNT}+ premium problems with detailed solutions.
                  </p>
                </div>
              </div>
              <Link href="/sign-in">
                <Button className="gradient-primary text-white rounded-full px-8 py-6 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-2 whitespace-nowrap">
                  Sign In to Unlock
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel - Challenge List */}
        <div className="lg:col-span-1 space-y-4">
          {/* Filters */}
          <ChallengeFiltersComponent
            filters={filters}
            onFiltersChange={setFilters}
            availableCategories={availableCategories}
            availableCompanies={availableCompanies}
            availableTags={availableTags}
            totalChallenges={challenges.length}
            filteredCount={filteredChallenges.length}
          />

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Challenges
              </h2>
              <div className="flex items-center gap-3 bg-white dark:bg-gray-800 px-4 py-2 rounded-full shadow-sm">
                <Timer className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                  {formatTime(timeLeft)}
                </span>
              </div>
            </div>
            {isAuthenticated && userStats && (
              <div className="grid grid-cols-3 gap-2 bg-white dark:bg-gray-800 p-3 rounded-lg shadow-sm">
                <div className="text-center">
                  <div className="text-lg font-bold text-green-600 dark:text-green-400">
                    {userStats.totalSolved}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Solved</div>
                </div>
                <div className="text-center border-x border-gray-200 dark:border-gray-700">
                  <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                    {userStats.totalAttempted}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Attempted</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-purple-600 dark:text-purple-400">
                    {Math.round(userStats.successRate)}%
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Success</div>
                </div>
              </div>
            )}
          </div>
          <ScrollArea className="h-[calc(100vh-200px)] rounded-md border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-950">
            <div className="md:p-3 p-2 space-y-4">
              {filteredChallenges.length === 0 ? (
                <div className="text-center py-12 px-4">
                  <p className="text-gray-500 dark:text-gray-400 mb-2">No challenges found</p>
                  <p className="text-sm text-gray-400 dark:text-gray-500">
                    Try adjusting your filters
                  </p>
                </div>
              ) : (
                filteredChallenges.map((challenge: any, index: number) => {
                  const status = getChallengeProgressStatus(challenge.id);
                  const isLocked = !isAuthenticated && !isFreeChallengeId(challenge.id);

                  return (
                    <div key={index} className="relative group">
                      <Card
                        className={`transition-all ${
                          isLocked
                            ? "opacity-60 cursor-not-allowed"
                            : "cursor-pointer"
                        } ${
                          activeChallenge === index && !isLocked
                            ? "bg-blue-50 dark:bg-blue-900/20 border-blue-500 dark:border-blue-400"
                            : "bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700"
                        } shadow-sm border`}
                        onClick={() => handleChallengeSelect(index)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <h3 className="md:text-lg text-sm font-semibold text-gray-900 dark:text-white">
                                  {challenge.title}
                                </h3>
                                {isLocked && (
                                  <Lock className="w-4 h-4 text-gray-400" />
                                )}
                                {!isLocked && status === "solved" && (
                                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300">
                                    ✓ Solved
                                  </span>
                                )}
                                {!isLocked && status === "attempted" && (
                                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300">
                                    In Progress
                                  </span>
                                )}
                              </div>
                              <p className="md:text-sm text-xs text-gray-600 dark:text-gray-300 mt-1">
                                Difficulty:{" "}
                                <span
                                  className={`font-medium ${
                                    challenge.difficulty === "Easy"
                                      ? "text-green-600 dark:text-green-400"
                                      : challenge.difficulty === "Medium"
                                      ? "text-yellow-600 dark:text-yellow-300"
                                      : "text-red-600 dark:text-red-400"
                                  }`}
                                >
                                  {challenge.difficulty}
                                </span>
                              </p>
                            </div>
                            {activeChallenge === index && !isLocked && (
                              <div className="w-2 h-2 bg-blue-500 dark:bg-blue-400 rounded-full" />
                            )}
                          </div>
                          {activeChallenge === index && !isLocked && (
                            <div className="mt-4 space-y-3 text-sm md:text-base">
                              <p className="text-gray-700 dark:text-gray-200">
                                {challenge.description}
                              </p>
                              <div>
                                <h4 className="font-medium text-gray-900 dark:text-white">
                                  Example:
                                </h4>
                                {challenge.examples.map((example: any, i: number) => (
                                  <pre
                                    key={i}
                                    className="bg-gray-100 dark:bg-gray-700 p-3 rounded-md text-sm text-gray-800 dark:text-gray-200 mt-1 text-wrap"
                                  >
                                    {example.example}
                                  </pre>
                                ))}
                              </div>
                              {/* Hints Panel */}
                              {challenge.hints && challenge.hints.length > 0 && (
                                <HintsPanel
                                  hints={challenge.hints}
                                  challengeId={challenge.id}
                                  hintsUsed={
                                    userProgress?.find((p: any) => p.challengeId === challenge.id)
                                      ?.hintsUsed || []
                                  }
                                  isAuthenticated={isAuthenticated}
                                />
                              )}
                              {/* Fallback for old single hint format */}
                              {!challenge.hints && challenge.hint && (
                                <div className="flex items-center gap-2 text-yellow-600 dark:text-yellow-300">
                                  <Lightbulb size={14} className="w-4 h-4" />
                                  <p className="text-xs">{challenge.hint}</p>
                                </div>
                              )}
                            </div>
                          )}
                        </CardContent>
                      </Card>

                      {/* Blur Overlay for Locked Challenges */}
                      {isLocked && (
                        <div className="absolute inset-0 backdrop-blur-sm bg-gradient-to-t from-gray-900/40 to-transparent rounded-lg flex items-center justify-center pointer-events-none">
                          <div className="text-center p-4">
                            <Lock className="w-8 h-8 text-white mx-auto mb-2 drop-shadow-lg" />
                            <p className="text-xs font-semibold text-white drop-shadow-md">
                              Premium Challenge
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
              <div className="h-4" />
            </div>
          </ScrollArea>
        </div>

        {/* Right Panel - Editor and Solutions */}
        <div className="lg:col-span-2 space-y-6">
          {/* Editor Section */}
          <Card className="bg-white dark:bg-gray-800 shadow-md relative">
            <CardContent className="-p-1 m-2 md:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Your Solution
                </h3>
                <LanguageSelector
                  language={language}
                  onSelect={handleLanguageChange}
                />
              </div>

              {/* Editor with potential blur for locked challenges */}
              <div className="relative">
                <Editor
                  height="400px"
                  theme="vs-dark"
                  language={language}
                  value={code}
                  onChange={(value) => setCode(value || "")}
                  onMount={handleEditorMount}
                  className="border rounded-md border-gray-200 dark:border-gray-700 overflow-hidden"
                  options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    scrollBeyondLastLine: false,
                    readOnly: isCurrentChallengeLocked,
                  }}
                />

                {/* Overlay for locked editor */}
                {isCurrentChallengeLocked && (
                  <div className="absolute inset-0 backdrop-blur-sm bg-gradient-to-b from-gray-900/60 to-gray-900/80 rounded-md flex items-center justify-center">
                    <div className="text-center p-8 glass rounded-2xl max-w-md">
                      <Lock className="w-16 h-16 text-white mx-auto mb-4 drop-shadow-2xl" />
                      <h4 className="text-xl font-bold text-white mb-2">
                        Premium Challenge
                      </h4>
                      <p className="text-gray-200 mb-6">
                        Sign in to unlock full code editor, run tests, and view solutions
                      </p>
                      <Link href="/sign-in">
                        <Button className="gradient-primary text-white rounded-full px-6 py-3 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-2 mx-auto">
                          Sign In to Continue
                          <ArrowRight className="w-5 h-5" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <CodeOutput
                editorRef={editorRef}
                language={language}
                testCases={filteredChallenges[activeChallenge]?.testCases || []}
                functionName={filteredChallenges[activeChallenge]?.functionName || ""}
                challengeId={filteredChallenges[activeChallenge]?.id || ""}
                isAuthenticated={isAuthenticated}
              />
            </CardContent>
          </Card>

          {/* Editorial Solution Section */}
          {filteredChallenges[activeChallenge] && (
            <div className="relative">
              <EditorialSolution
                challengeId={filteredChallenges[activeChallenge].id}
                language={language}
                hasAttempted={
                  userProgress?.some(
                    (p: any) => p.challengeId === filteredChallenges[activeChallenge].id
                  ) || false
                }
                allowUnlock={isAuthenticated}
              />

              {/* Overlay for locked solutions */}
              {!isAuthenticated && (
                <div className="absolute inset-0 backdrop-blur-md bg-gradient-to-b from-gray-900/40 to-gray-900/70 rounded-lg flex items-center justify-center">
                  <div className="text-center p-8">
                    <Lock className="w-12 h-12 text-white mx-auto mb-3 drop-shadow-lg" />
                    <p className="text-sm font-semibold text-white drop-shadow-md">
                      Sign in to view editorial solutions
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CodeChallenge;
