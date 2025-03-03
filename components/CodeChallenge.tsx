"use client";
import React, { useRef, useState } from "react";
import Editor from "@monaco-editor/react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Timer, HelpCircle, Lightbulb } from "lucide-react";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
import LanguageSelector from "@/components/LanguageSelector";
import { CODE_SNIPPETS } from "@/constants";
import CodeOutput from "./CodeOutput";




const CodeChallenge = ({ challenges }:any) => {
  const [activeTab, setActiveTab] = useState(0);
  const [language, setLanguage] = useState("javascript"); // Default language
  const [code, setCode] = useState(CODE_SNIPPETS[language]); // Default code snippet

  const [progress, setProgress] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes timer
  const [isHintsOpen, setIsHintsOpen] = useState(false);
  const editorRef = useRef(null); 



  const handleTabChange = (index:any) => {
    setActiveTab(index);
    setCode(CODE_SNIPPETS[language]); // Reset code snippet when switching challenges
  };

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
    setCode(CODE_SNIPPETS[lang]); // Update code snippet when language changes
  };

  const handleEditorMount = (editor: any) => {
    editorRef.current = editor; // Store the editor instance
  };

  // Timer logic
  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds:any) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="space-y-6">
      {/* Progress Tracker */}
      {/* <div className="space-y-2">
        <Progress value={progress} className="h-2" />
        <p className="text-sm text-muted-foreground">{progress === 100 ? "All challenges completed!" : `${progress}% completed`}</p>
      </div> */}

      {/* Timer */}
      <div className="md:flex block  items-center justify-between mb-4 ">
      <h1 className="text-2xl font-bold mb-3">Daily Coding Challenges</h1>
      <div className="flex items-center gap-2">
        <Timer className="w-5 h-5 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">Time Left: {formatTime(timeLeft)}</p>

      </div>
      </div>

      {/* Tabs for Challenges */}
      <Tabs defaultValue="0" className="w-full">
        <TabsList>
          {challenges.map((challenge:any, index:any) => (
            <TabsTrigger key={index} value={index.toString()} onClick={() => handleTabChange(index)}>
              Challenge {index + 1}
            </TabsTrigger>
          ))}
        </TabsList>
        {challenges.map((challenge:any, index:any) => (
          <TabsContent key={index} value={index.toString()}>
            <Card>
              <CardHeader>
                <CardTitle>{challenge.title}</CardTitle>
                <CardDescription className="text-sm text-muted-foreground">
                  Difficulty:{" "}
                  <span
                    className={`font-bold ${
                      challenge.difficulty === "Easy"
                        ? "text-green-500"
                        : challenge.difficulty === "Medium"
                        ? "text-yellow-500"
                        : "text-red-500"
                    }`}
                  >
                    {challenge.difficulty}
                  </span>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm">{challenge.description}</p>
                <div className="space-y-2">
                  <h3 className="font-semibold">Examples:</h3>
                  <pre className="bg-muted p-2 rounded text-sm">{challenge.examples}</pre>
                </div>

                {/* Code Editor and Output Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 border p-2 rounded-md ">
                  {/* Code Editor */}
                  <div className="space-y-2">
                    <h3 className="font-semibold">Your Code:</h3>
                    <LanguageSelector language={language} onSelect={handleLanguageChange} />
                    <Editor
                      height="75vh"
                      theme="vs-dark"
                      language={language}
                      defaultValue={CODE_SNIPPETS[language]}
                      value={code}
                      onChange={(value) => setCode(value || "")}
                      onMount={handleEditorMount}
                      className="border rounded"
                    />
                  </div>

                  {/* Output Console */}
                  <div className="space-y-2">
                   <CodeOutput editorRef={editorRef} language={language}/>
                </div>
                </div>

                {/* Hints Section */}
                <div className=" border rounded-lg p-2">
                    
                    
                <Collapsible open={isHintsOpen} onOpenChange={setIsHintsOpen}>
                  <div className="flex items-center justify-between">
                    <div className=" flex items-center gap-2">

                    <Lightbulb className=" text-yellow-500 animate-pulse"/>
                    <h3 className="font-semibold">Hints</h3>
                    </div>
                    <CollapsibleTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <HelpCircle className="w-4 h-4 mr-2" />
                        {isHintsOpen ? "Hide Hints" : "Show Hints"}
                      </Button>
                    </CollapsibleTrigger>
                  </div>
                  <CollapsibleContent>
                
                    <Card className="mt-2">
                      <CardContent className="p-4">
                        <p className="text-sm">Here are some hints to help you solve the challenge:</p>
                        <ul className="list-disc pl-6 mt-2 text-sm">
                          <li>Think about edge cases.</li>
                          <li>Break the problem into smaller parts.</li>
                          <li>Use a helper function if needed.</li>
                        </ul>
                      </CardContent>
                    </Card>
                  </CollapsibleContent>
                </Collapsible>
                </div>
              </CardContent>
             
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default CodeChallenge;