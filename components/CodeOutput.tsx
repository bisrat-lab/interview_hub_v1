"use client";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { executeCode } from "@/lib/action/executeCode";
import { Loader2 } from "lucide-react";


interface CodeOutputProps {
  editorRef: React.MutableRefObject<any>; // Reference to the Monaco editor
  language: string; // Selected programming language
}

const CodeOutput = ({ editorRef, language }: CodeOutputProps) => {
  const [output, setOutput] = useState<string[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const runCode = async () => {
    console.log(editorRef.current)
    const sourceCode = editorRef.current.getValue(); // Get code from the editor
    if (!sourceCode) return;

    setIsLoading(true);
    setIsError(false);
    setOutput(null);

    try {
      const result = await executeCode(language, sourceCode); // Execute code using Piston API
      if (result.run.stdout) {
        setOutput(result.run.stdout.split("\n")); // Split output by lines
      } else if (result.run.stderr) {
        setOutput([result.run.stderr]); // Display error message
        setIsError(true);
      } else {
        setOutput(["No output available."]);
      }
    } catch (error) {
      console.error("Error executing code:", error);
      setOutput(["Failed to execute code. Please try again."]);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-2">
      <h3 className="font-semibold">Output:</h3>
      <Button  onClick={runCode} >
        {isLoading ? ( 
            <>
            <Loader2 className="animate-spin" />
            <span> Please wait</span>
            </> 
     ) : "Run Code"}
      </Button>
      <Card className=" h-96">
        <CardContent className="p-4">
          {output ? (
            output.map((line, i) => (
              <p key={i} className={isError ? "text-red-500" : "text-green-600"}>
                {line}
              </p>
            ))
          ) : (
            'Click "Run Code" to see the output here'
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default CodeOutput;
