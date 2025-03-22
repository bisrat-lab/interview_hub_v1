// components/CodeChallenge.tsx
"use client";
import React, { useRef, useState, useEffect } from "react";
import Editor from "@monaco-editor/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Timer,
  Lightbulb,
  Vote,
  ArrowBigUpDash,
  ArrowBigUp,
  ArrowBigDown,
} from "lucide-react";
import LanguageSelector from "@/components/LanguageSelector";
import CodeOutput from "./CodeOutput";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

const CodeChallenge = ({ challenges }: any) => {
  const [activeChallenge, setActiveChallenge] = useState(0);
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState(challenges[0].starterCode["javascript"]);
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const editorRef = useRef(null);

  // Sample solutions data
  const [solutions, setSolutions] = useState([
    {
      id: 1,
      user: { name: "Tigist Chekol", avatar: "" },
      code: "function reverseString(str) {\n  return str.split('').reverse().join('');\n}",
      upvotes: 12,
      downVotes: 4,
      timestamp: "2025-03-03T14:00:00Z",
    },
    {
      id: 2,
      user: { name: "Aman Zegeye", avatar: "" },
      code: "function reverseString(str) {\n  return str.split('').reduce((reversed, char) => char + reversed, '');\n}",
      upvotes: 42,
      downVotes: 14,
      timestamp: "2025-01-02T14:00:00Z",
    },
  ]);

  const handleChallengeSelect = (index: number) => {
    setActiveChallenge(index);
    setCode(challenges[index].starterCode[language]);
  };

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
    setCode(challenges[activeChallenge].starterCode[lang]);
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

  const handleVote = (solutionId: number, type:string) => {
    setSolutions(
      solutions.map((solution) =>
        solution.id === solutionId
          ? { ...solution, upvotes: solution.upvotes + 1 }
          : solution
      )
    );
  };

  return (
    <div className="min-h-screen p-2  md:p-10">
      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel - Challenge List */}
        <div className="lg:col-span-1 space-y-4 ">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Code Challenges
            </h2>
            <div className="flex items-center gap-3 bg-white dark:bg-gray-800 px-4 py-2 rounded-full shadow-sm">
              <Timer className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>
          <ScrollArea className="h-[calc(100vh-200px)] rounded-md border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-950">
            <div className="md:p-3 p-2 space-y-4">
              {challenges.map((challenge: any, index: number) => (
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
                      <div>
                        <h3 className="md:text-lg text-sm font-semibold text-gray-900 dark:text-white">
                          {challenge.title}
                        </h3>
                        <p className="md:text-sm text-xs text-gray-600 dark:text-gray-300">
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
                        <div className="flex items-center gap-2 text-yellow-600 dark:text-yellow-300">
                          <Lightbulb size={14} className="w-4 h-4" />
                          <p className="text-xs">{challenge.hint}</p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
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
                testCases={challenges[activeChallenge].testCases}
                functionName={challenges[activeChallenge].functionName}
              />
            </CardContent>
          </Card>

          {/* Solutions Section */}
          <Card className="bg-white dark:bg-gray-800 shadow-md">
            <CardContent className="-p-1 m-2 md:p-6  space-y-4">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Community Solutions{" "}
                <span className=" text-xs font-extralight animate-pulse border ">
                  ** Under development **{" "}
                </span>
              </h3>
              <div className="space-y-2">
                <Input
                  disabled
                  placeholder="Share your solution..."
                  className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-gray-200"
                />
                <Button
                  disabled
                  className="bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700"
                >
                  Submit
                </Button>
              </div>
              <ScrollArea className="h-[500px] rounded-md border border-gray-200 dark:border-gray-700">
                <div className="md:p-4 p-2">
                  {solutions.map((solution) => (
                    <div
                      key={solution.id}
                      className="border-b border-gray-200 dark:border-gray-700 py-4 last:border-0"
                    >
                      <div className="flex items-center md:gap-3 gap-2 mb-3">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={solution.user.avatar} />
                          <AvatarFallback className="bg-gray-200 dark:bg-gray-600 text-gray-900 dark:text-white">
                            {solution.user.name[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {solution.user.name}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {new Date(solution.timestamp).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        {/* Voting Section */}
                        <div className="flex flex-col items-center gap-1 bg-gray-50 dark:bg-gray-800 rounded-lg p-2 shadow-sm">
                          <button
                            onClick={() => handleVote(solution.id, "upvote")} // Assuming handleVote accepts a type
                            className="group flex items-center justify-center p-1 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors duration-200"
                          >
                            <ArrowBigUp
                              size={24}
                              className="group-hover:scale-110 transition-transform duration-200"
                            />
                          </button>
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                            {solution.upvotes - solution.downVotes}{" "}
                            {/* Net votes */}
                          </span>
                          <button
                            onClick={() => handleVote(solution.id, "downvote")} // Assuming handleVote accepts a type
                            className="group flex items-center justify-center p-1 text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-300 transition-colors duration-200"
                          >
                            <ArrowBigDown
                              size={24}
                              className="group-hover:scale-110 transition-transform duration-200"
                            />
                          </button>
                        </div>
                        {/* Code Section */}
                        <pre className="flex-1 bg-gray-100 dark:bg-gray-700 p-3 rounded-md text-sm text-gray-800 dark:text-gray-200 shadow-inner">
                          {solution.code}
                        </pre>
                      </div>
                    </div>
                  ))}
                  <div className="h-4" />
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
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
