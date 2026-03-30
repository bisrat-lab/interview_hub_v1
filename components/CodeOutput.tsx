"use client"
// components/CodeOutput.tsx
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { executeCode } from "@/lib/action/executeCode";
import { saveSolutionAttempt } from "@/lib/action/challengeProgress";
import { Loader2, Check, X, Trophy } from "lucide-react";

interface CodeOutputProps {
  editorRef: React.MutableRefObject<any>;
  language: string;
  testCases: { input: string; output: string }[];
  functionName: string;
  challengeId: string;
  isAuthenticated: boolean;
}

const CodeOutput = ({
  editorRef,
  language,
  testCases,
  functionName,
  challengeId,
  isAuthenticated
}: CodeOutputProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [testResults, setTestResults] = useState<any[]>([]);
  const [progressMessage, setProgressMessage] = useState<string | null>(null);

  const runCode = async () => {
    const sourceCode = editorRef.current.getValue();
    if (!sourceCode) return;

    setIsLoading(true);
    setTestResults([]);
    setProgressMessage(null);

    try {
      const startTime = Date.now();
      const results = await executeCode(language, sourceCode, functionName, testCases);
      const executionTime = Date.now() - startTime;

      setTestResults(results);

      // Save progress if authenticated
      if (isAuthenticated) {
        const testsPassed = results.filter((r: any) => r.passed).length;
        const testsTotal = results.length;

        const progressResult = await saveSolutionAttempt(challengeId, {
          code: sourceCode,
          language,
          testsPassed,
          testsTotal,
          executionTime,
        });

        if (progressResult.success) {
          setProgressMessage(progressResult.message || "Progress saved!");
          // Clear message after 3 seconds
          setTimeout(() => setProgressMessage(null), 3000);
        }
      }
    } catch (error) {
      setTestResults([
        {
          passed: false,
          input: "N/A",
          expected: "N/A",
          actual: error instanceof Error ? error.message : "Failed to execute code",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const allTestsPassed = testResults.length > 0 && testResults.every((r) => r.passed);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="font-medium">Test Results</h4>
        <Button
          onClick={runCode}
          className=""
          disabled={isLoading || !isAuthenticated}
          title={!isAuthenticated ? "Sign in to run tests" : ""}
        >
          {isLoading && <Loader2 className="animate-spin mr-2" />}
          Run Tests
        </Button>
      </div>

      {/* Auth CTA for unauthenticated users */}
      {!isAuthenticated && (
        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
          <p className="text-sm text-yellow-800 dark:text-yellow-300">
            <strong>Sign in required:</strong> You need to be logged in to run tests and save your progress.
          </p>
        </div>
      )}

      {/* Progress Message */}
      {progressMessage && (
        <div
          className={`flex items-center gap-2 p-3 rounded-lg ${
            allTestsPassed
              ? "bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800"
              : "bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800"
          }`}
        >
          {allTestsPassed ? (
            <Trophy className="w-5 h-5 text-green-600 dark:text-green-400" />
          ) : (
            <Check className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          )}
          <span
            className={`text-sm font-medium ${
              allTestsPassed
                ? "text-green-700 dark:text-green-300"
                : "text-blue-700 dark:text-blue-300"
            }`}
          >
            {progressMessage}
          </span>
        </div>
      )}

      <Card className="bg-gray-5 border-gray-200">
        <CardContent className="p-4 text-sm">
          {testResults.length > 0 ? (
            testResults.map((result, index) => (
              <div
                key={index}
                className="flex items-start gap-2 py-2 border-b border-gray-200 last:border-0"
              >
                {result.passed ? (
                  <Check className="w-4 h-4 text-green-600 mt-1" />
                ) : (
                  <X className="w-4 h-4 text-red-600 mt-1" />
                )}
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    Test {index + 1}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300">
                    Input: {result.input}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300">
                    Expected: {result.expected}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300">
                    Got: {result.actual}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 dark:text-gray-400">
              Run your code to see the results.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default CodeOutput;


// import React, { useState } from "react";
// import { Button } from "./ui/button";
// import { Card, CardContent } from "./ui/card";
// import { executeCode } from "@/lib/action/executeCode";
// import { Loader2, Check, X } from "lucide-react";

// interface CodeOutputProps {
//   editorRef: React.MutableRefObject<any>;
//   language: string;
//   testCases: { input: string; output: string }[];
// }

// const CodeOutput = ({ editorRef, language, testCases }: CodeOutputProps) => {
//   const [output, setOutput] = useState<string[] | null>(null);
//   const [isLoading, setIsLoading] = useState(false);
//   const [testResults, setTestResults] = useState<any[]>([]);

//   const runCode = async () => {
//     const sourceCode = editorRef.current.getValue();
//     if (!sourceCode) return;

//     setIsLoading(true);
//     setOutput(null);
//     setTestResults([]);

//     try {
//       const result = await executeCode(language, sourceCode);
//       const stdout = result.run.stdout ? result.run.stdout.split("\n") : [];
//       const stderr = result.run.stderr ? [result.run.stderr] : [];
      
//       setOutput(stdout.length > 0 ? stdout : stderr);
      
//       const results = testCases.map((test, index) => {
//         const expected = test.output;
//         const actual = stdout[index] || "";
//         return {
//           passed: actual.trim() === expected.trim(),
//           input: test.input,
//           expected,
//           actual
//         };
//       });
//       setTestResults(results);
//     } catch (error) {
//       setOutput(["Error executing code"]);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="space-y-3">
//       <div className="flex items-center justify-between">
//         <h4 className="font-medium text-gray-900">Test Results</h4>
//         <Button 
//           onClick={runCode}
//           className="bg-blue-500 hover:bg-blue-600"
//           disabled={isLoading}
//         >
//           {isLoading && <Loader2 className="animate-spin mr-2" />}
//           Run Tests
//         </Button>
//       </div>
//       <Card className="bg-gray-50 border-gray-200">
//         <CardContent className="p-4 text-sm">
//           { output ? (
//             output.map((line, i) => (
//               <p key={i} className="text-gray-700">{line}</p>
//             ))
//           ) : (
//             <p className="text-gray-500">Run your code to see the results.</p>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default CodeOutput;

//! 111111
// import React, { useState } from "react";
// import { Button } from "./ui/button";
// import { Card, CardContent } from "./ui/card";
// import { executeCode } from "@/lib/action/executeCode";
// import { Loader2 } from "lucide-react";


// interface CodeOutputProps {
//   editorRef: React.MutableRefObject<any>; // Reference to the Monaco editor
//   language: string; // Selected programming language
// }

// const CodeOutput = ({ editorRef, language }: CodeOutputProps) => {
//   const [output, setOutput] = useState<string[] | null>(null);
//   const [isLoading, setIsLoading] = useState(false);
//   const [isError, setIsError] = useState(false);

//   const runCode = async () => {
//     console.log(editorRef.current)
//     const sourceCode = editorRef.current.getValue(); // Get code from the editor
//     if (!sourceCode) return;

//     setIsLoading(true);
//     setIsError(false);
//     setOutput(null);

//     try {
//       const result = await executeCode(language, sourceCode); // Execute code using Piston API
//       if (result.run.stdout) {
//         setOutput(result.run.stdout.split("\n")); // Split output by lines
//       } else if (result.run.stderr) {
//         setOutput([result.run.stderr]); // Display error message
//         setIsError(true);
//       } else {
//         setOutput(["No output available."]);
//       }
//     } catch (error) {
//       console.error("Error executing code:", error);
//       setOutput(["Failed to execute code. Please try again."]);
//       setIsError(true);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="space-y-2">
//       <h3 className="font-semibold">Output:</h3>
//       <Button  onClick={runCode} >
//         {isLoading ? ( 
//             <>
//             <Loader2 className="animate-spin" />
//             <span> Please wait</span>
//             </> 
//      ) : "Run Code"}
//       </Button>
//       <Card className=" h-96">
//         <CardContent className="p-4">
//           {output ? (
//             output.map((line, i) => (
//               <p key={i} className={isError ? "text-red-500" : "text-green-600"}>
//                 {line}
//               </p>
//             ))
//           ) : (
//             'Click "Run Code" to see the output here'
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default CodeOutput;
