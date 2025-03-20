// utils/testRunners/javascriptTestRunner.ts
interface TestCase {
    nums?: number[];
    target?: number;
    value?: string | number;
    output: string;
  }
  
  export const javascriptTestRunner = (sourceCode: string, functionName: string, testCases: TestCase[]): string => {
    return `
      ${sourceCode}
  
      const results = [];
      
      ${testCases
        .map((testCase) => {
          if ("nums" in testCase) {
            return `
              try {
                const result = ${functionName}(${JSON.stringify(testCase.nums)}, ${testCase.target});
                results.push(JSON.stringify(result));
              } catch (e) {
                results.push("Error: " + e.message);
              }
            `;
          } else {
            return `
              try {
                const result = ${functionName}(${JSON.stringify(testCase.value)});
                results.push(JSON.stringify(result));
              } catch (e) {
                results.push("Error: " + e.message);
              }
            `;
          }
        })
        .join("\n")}
      
      console.log(JSON.stringify(results));
    `;
  };