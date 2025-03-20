// lib/action/executeCode.ts
import { LANGUAGE_VERSIONS } from "@/constants";
import axios, { AxiosError } from "axios";

const API = axios.create({
  baseURL: "https://emkc.org/api/v2/piston",
});

export const executeCode = async (
  language: string,
  sourceCode: string,
  functionName: string,
  testCases: { input: string; output: string }[]
) => {
  const results = [];

  for (const testCase of testCases) {
    try {
      // Add a delay of 1 second between requests
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Wrap the user's code in a function call
      const wrappedCode = `
${sourceCode}
console.log(${functionName}(${testCase.input}));
`;

      const response = await API.post("/execute", {
        language: language,
        version: LANGUAGE_VERSIONS[language],
        files: [
          {
            content: wrappedCode,
          },
        ],
      });

      const stdout = response.data.run.stdout.trim();
      const actualOutput = stdout; // Direct output from Piston
      const expectedOutput = testCase.output.replace(/'/g, ""); // Remove quotes from expected output

      results.push({
        passed: actualOutput === expectedOutput, // Compare without quotes
        input: testCase.input,
        expected: testCase.output,
        actual: stdout,
      });
    } catch (error) {
      // Narrow down the error type
      if (axios.isAxiosError(error)) {
        // Handle Axios errors (e.g., 429 rate limit)
        if (error.response && error.response.status === 429) {
          results.push({
            passed: false,
            input: testCase.input,
            expected: testCase.output,
            actual: "Rate limit exceeded. Please wait and try again.",
          });
        } else {
          results.push({
            passed: false,
            input: testCase.input,
            expected: testCase.output,
            actual: error.message || "Error executing code",
          });
        }
      } else if (error instanceof Error) {
        // Handle generic errors
        results.push({
          passed: false,
          input: testCase.input,
          expected: testCase.output,
          actual: error.message || "Error executing code",
        });
      } else {
        // Handle unknown errors
        results.push({
          passed: false,
          input: testCase.input,
          expected: testCase.output,
          actual: "An unknown error occurred.",
        });
      }
    }
  }

  return results;
};



// import { LANGUAGE_VERSIONS } from "@/constants";
// import axios from "axios";


// const API = axios.create({
//   baseURL: "https://emkc.org/api/v2/piston",
// });

// export const executeCode = async (language: string, sourceCode: string) => {
//   const response = await API.post("/execute", {
//     language: language,
//     version: LANGUAGE_VERSIONS[language],
//     files: [
//       {
//         content: sourceCode,
//       },
//     ],
//   });
//   return response.data;
// };