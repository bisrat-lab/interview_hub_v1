// components/CodeChallenge.tsx
"use client";
import React, { useRef, useState, useEffect } from "react";
import Editor from "@monaco-editor/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Timer, Lightbulb } from "lucide-react";
import LanguageSelector from "@/components/LanguageSelector";
import CodeOutput from "./CodeOutput";
import { ScrollArea } from "@/components/ui/scroll-area";
import HintsPanel from "@/components/challenge/HintsPanel";
import EditorialSolution from "@/components/challenge/EditorialSolution";
import ChallengeFiltersComponent, { ChallengeFilters } from "@/components/challenge/ChallengeFilters";

interface CodeChallengeProps {
  challenges: any[];
  userProgress: any[] | null;
  userStats: any | null;
  isAuthenticated: boolean;
}

const CodeChallenge = ({
  challenges,
  userProgress,
  userStats,
  isAuthenticated
}: CodeChallengeProps) => {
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

  return (
    <div className="min-h-screen p-2 md:p-10">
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
                  return (
                    <Card
                    key={index}
                    className={`cursor-pointer transition-all ${
                      activeChallenge === index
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
                            {status === "solved" && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300">
                                ✓ Solved
                              </span>
                            )}
                            {status === "attempted" && (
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
                        {activeChallenge === index && (
                          <div className="w-2 h-2 bg-blue-500 dark:bg-blue-400 rounded-full" />
                        )}
                      </div>
                    {activeChallenge === index && (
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
          <Card className="bg-white dark:bg-gray-800 shadow-md">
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
                }}
              />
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
            <EditorialSolution
              challengeId={filteredChallenges[activeChallenge].id}
              language={language}
              hasAttempted={
                userProgress?.some(
                  (p: any) => p.challengeId === filteredChallenges[activeChallenge].id
                ) || false
              }
              allowUnlock={true}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default CodeChallenge;

// import React, { useRef, useState } from "react";
// import Editor from "@monaco-editor/react";
// import { Button } from "@/components/ui/button";
// import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
// import { Progress } from "@/components/ui/progress";
// import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
// import { Timer, HelpCircle, Lightbulb } from "lucide-react";
// import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
// import LanguageSelector from "@/components/LanguageSelector";
// import { CODE_SNIPPETS } from "@/constants";
// import CodeOutput from "./CodeOutput";

// const CodeChallenge = ({ challenges }:any) => {
//   const [activeTab, setActiveTab] = useState(0);
//   const [language, setLanguage] = useState("javascript"); // Default language
//   const [code, setCode] = useState(CODE_SNIPPETS[language]); // Default code snippet

//   const [progress, setProgress] = useState(0);
//   const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes timer
//   const [isHintsOpen, setIsHintsOpen] = useState(false);
//   const editorRef = useRef(null);

//   const handleTabChange = (index:any) => {
//     setActiveTab(index);
//     setCode(CODE_SNIPPETS[language]); // Reset code snippet when switching challenges
//   };

//   const handleLanguageChange = (lang: string) => {
//     setLanguage(lang);
//     setCode(CODE_SNIPPETS[lang]); // Update code snippet when language changes
//   };

//   const handleEditorMount = (editor: any) => {
//     editorRef.current = editor; // Store the editor instance
//   };

//   // Timer logic
//   React.useEffect(() => {
//     const timer = setInterval(() => {
//       setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
//     }, 1000);
//     return () => clearInterval(timer);
//   }, []);

//   const formatTime = (seconds:any) => {
//     const minutes = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
//   };

//   return (
//     <div className="space-y-6">
//       {/* Progress Tracker */}
//       {/* <div className="space-y-2">
//         <Progress value={progress} className="h-2" />
//         <p className="text-sm text-muted-foreground">{progress === 100 ? "All challenges completed!" : `${progress}% completed`}</p>
//       </div> */}

//       {/* Timer */}
//       <div className="md:flex block  items-center justify-between mb-4 ">
//       <h1 className="text-2xl font-bold mb-3">Daily Coding Challenges</h1>
//       <div className="flex items-center gap-2">
//         <Timer className="w-5 h-5 text-muted-foreground" />
//         <p className="text-sm text-muted-foreground">Time Left: {formatTime(timeLeft)}</p>

//       </div>
//       </div>

//       {/* Tabs for Challenges */}
//       <Tabs defaultValue="0" className="w-full">
//         <TabsList>
//           {challenges.map((challenge:any, index:any) => (
//             <TabsTrigger key={index} value={index.toString()} onClick={() => handleTabChange(index)}>
//               Challenge {index + 1}
//             </TabsTrigger>
//           ))}
//         </TabsList>
//         {challenges.map((challenge:any, index:any) => (
//           <TabsContent key={index} value={index.toString()}>
//             <Card>
//               <CardHeader>
//                 <CardTitle>{challenge.title}</CardTitle>
//                 <CardDescription className="text-sm text-muted-foreground">
//                   Difficulty:{" "}
//                   <span
//                     className={`font-bold ${
//                       challenge.difficulty === "Easy"
//                         ? "text-green-500"
//                         : challenge.difficulty === "Medium"
//                         ? "text-yellow-500"
//                         : "text-red-500"
//                     }`}
//                   >
//                     {challenge.difficulty}
//                   </span>
//                 </CardDescription>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <p className="text-sm">{challenge.description}</p>
//                 <div className="space-y-2">
//                   <h3 className="font-semibold">Examples:</h3>
//                   <pre className="bg-muted p-2 rounded text-sm">{challenge.examples}</pre>
//                 </div>

//                 {/* Code Editor and Output Section */}
//                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 border p-2 rounded-md ">
//                   {/* Code Editor */}
//                   <div className="space-y-2">
//                     <h3 className="font-semibold">Your Code:</h3>
//                     <LanguageSelector language={language} onSelect={handleLanguageChange} />
//                     <Editor
//                       height="75vh"
//                       theme="vs-dark"
//                       language={language}
//                       defaultValue={CODE_SNIPPETS[language]}
//                       value={code}
//                       onChange={(value) => setCode(value || "")}
//                       onMount={handleEditorMount}
//                       className="border rounded"
//                     />
//                   </div>

//                   {/* Output Console */}
//                   <div className="space-y-2">
//                    <CodeOutput editorRef={editorRef} language={language}/>
//                 </div>
//                 </div>

//                 {/* Hints Section */}
//                 <div className=" border rounded-lg p-2">

//                 <Collapsible open={isHintsOpen} onOpenChange={setIsHintsOpen}>
//                   <div className="flex items-center justify-between">
//                     <div className=" flex items-center gap-2">

//                     <Lightbulb className=" text-yellow-500 animate-pulse"/>
//                     <h3 className="font-semibold">Hints</h3>
//                     </div>
//                     <CollapsibleTrigger asChild>
//                       <Button variant="ghost" size="sm">
//                         <HelpCircle className="w-4 h-4 mr-2" />
//                         {isHintsOpen ? "Hide Hints" : "Show Hints"}
//                       </Button>
//                     </CollapsibleTrigger>
//                   </div>
//                   <CollapsibleContent>

//                     <Card className="mt-2">
//                       <CardContent className="p-4">
//                         <p className="text-sm">Here are some hints to help you solve the challenge:</p>
//                         <ul className="list-disc pl-6 mt-2 text-sm">
//                           <li>Think about edge cases.</li>
//                           <li>Break the problem into smaller parts.</li>
//                           <li>Use a helper function if needed.</li>
//                         </ul>
//                       </CardContent>
//                     </Card>
//                   </CollapsibleContent>
//                 </Collapsible>
//                 </div>
//               </CardContent>

//             </Card>
//           </TabsContent>
//         ))}
//       </Tabs>
//     </div>
//   );
// };

// export default CodeChallenge;
