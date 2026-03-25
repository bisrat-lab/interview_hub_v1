// lib/action/executeCode.ts
import { LANGUAGE_VERSIONS } from "@/constants";
import axios, { AxiosError } from "axios";

const API = axios.create({
  baseURL: "https://emkc.org/api/v2/piston",
});

// Cache for execution results (simple in-memory cache)
const executionCache = new Map<string, any>();

/**
 * Execute a single test case with retry logic
 */
async function executeTestCase(
  language: string,
  sourceCode: string,
  functionName: string,
  testCase: { input: string; output: string },
  retries = 2
): Promise<any> {
  // Create cache key
  const cacheKey = `${language}-${sourceCode}-${testCase.input}`;

  // Check cache
  if (executionCache.has(cacheKey)) {
    return executionCache.get(cacheKey);
  }

  // Wrap the user's code in a function call
  const wrappedCode = `
${sourceCode}
console.log(${functionName}(${testCase.input}));
`;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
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
      const actualOutput = stdout;
      const expectedOutput = testCase.output.replace(/'/g, "");

      const result = {
        passed: actualOutput === expectedOutput,
        input: testCase.input,
        expected: testCase.output,
        actual: stdout,
      };

      // Cache the result
      executionCache.set(cacheKey, result);

      // Clean cache if it gets too large (keep last 100 entries)
      if (executionCache.size > 100) {
        const firstKey = executionCache.keys().next().value;
        if (firstKey) {
          executionCache.delete(firstKey);
        }
      }

      return result;
    } catch (error) {
      // If rate limited (429) and we have retries left, wait and retry
      if (axios.isAxiosError(error) && error.response?.status === 429 && attempt < retries) {
        const waitTime = Math.pow(2, attempt) * 1000; // Exponential backoff: 1s, 2s, 4s
        await new Promise((resolve) => setTimeout(resolve, waitTime));
        continue;
      }

      // Handle errors
      if (axios.isAxiosError(error)) {
        if (error.response && error.response.status === 429) {
          return {
            passed: false,
            input: testCase.input,
            expected: testCase.output,
            actual: "Rate limit exceeded. Please try again in a moment.",
          };
        } else {
          return {
            passed: false,
            input: testCase.input,
            expected: testCase.output,
            actual: error.message || "Error executing code",
          };
        }
      } else if (error instanceof Error) {
        return {
          passed: false,
          input: testCase.input,
          expected: testCase.output,
          actual: error.message || "Error executing code",
        };
      } else {
        return {
          passed: false,
          input: testCase.input,
          expected: testCase.output,
          actual: "An unknown error occurred.",
        };
      }
    }
  }

  // Should never reach here, but TypeScript needs a return
  return {
    passed: false,
    input: testCase.input,
    expected: testCase.output,
    actual: "Execution failed after retries.",
  };
}

/**
 * Execute all test cases in parallel with intelligent rate limiting
 */
export const executeCode = async (
  language: string,
  sourceCode: string,
  functionName: string,
  testCases: { input: string; output: string }[]
) => {
  // For small numbers of test cases (<=3), execute in parallel
  // For larger numbers, batch them to avoid overwhelming the API
  const batchSize = 3;

  if (testCases.length <= batchSize) {
    // Execute all in parallel
    const results = await Promise.all(
      testCases.map((testCase) =>
        executeTestCase(language, sourceCode, functionName, testCase)
      )
    );
    return results;
  } else {
    // Execute in batches
    const results: any[] = [];

    for (let i = 0; i < testCases.length; i += batchSize) {
      const batch = testCases.slice(i, i + batchSize);
      const batchResults = await Promise.all(
        batch.map((testCase) =>
          executeTestCase(language, sourceCode, functionName, testCase)
        )
      );
      results.push(...batchResults);

      // Add small delay between batches to respect rate limits
      if (i + batchSize < testCases.length) {
        await new Promise((resolve) => setTimeout(resolve, 500));
      }
    }

    return results;
  }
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