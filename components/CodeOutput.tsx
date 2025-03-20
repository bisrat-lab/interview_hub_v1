"use client"
// components/CodeOutput.tsx
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { executeCode } from "@/lib/action/executeCode";
import { Loader2, Check, X } from "lucide-react";

interface CodeOutputProps {
  editorRef: React.MutableRefObject<any>;
  language: string;
  testCases: { input: string; output: string }[];
  functionName: string;
}

const CodeOutput = ({ editorRef, language, testCases, functionName }: CodeOutputProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [testResults, setTestResults] = useState<any[]>([]);

  const runCode = async () => {
    const sourceCode = editorRef.current.getValue();
    if (!sourceCode) return;

    setIsLoading(true);
    setTestResults([]);

    try {
      const results = await executeCode(language, sourceCode, functionName, testCases);
      setTestResults(results);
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

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="font-medium ">Test Results</h4>
        <Button
          onClick={runCode}
          className=""
          disabled={isLoading}
        >
          {isLoading && <Loader2 className="animate-spin mr-2" />}
          Run Tests
        </Button>
      </div>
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
                  <p className="font-medium text-gray-900">Test {index + 1}</p>
                  <p className="text-gray-700">Input: {result.input}</p>
                  <p className="text-gray-700">Expected: {result.expected}</p>
                  <p className="text-gray-700">Got: {result.actual}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500">Run your code to see the results.</p>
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
