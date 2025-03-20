interface TestCase {
    nums?: number[];
    target?: number;
    value?: string | number;
    output: string;
  }
  
  export const typescriptTestRunner = (sourceCode: string, functionName: string, testCases: TestCase[]): string => {
    // TypeScript is compiled to JavaScript before execution, so the runner is similar
    return `
      ${sourceCode}
  
      const results: string[] = [];
      
      ${testCases
        .map((testCase) => {
          if ("nums" in testCase) {
            return `
              try {
                const result = ${functionName}(${JSON.stringify(testCase.nums)}, ${testCase.target});
                results.push(JSON.stringify(result));
              } catch (e) {
                results.push("Error: " + (e as Error).message);
              }
            `;
          } else {
            return `
              try {
                const result = ${functionName}(${JSON.stringify(testCase.value)});
                results.push(JSON.stringify(result));
              } catch (e) {
                results.push("Error: " + (e as Error).message);
              }
            `;
          }
        })
        .join("\n")}
      
      console.log(JSON.stringify(results));
    `;
  };