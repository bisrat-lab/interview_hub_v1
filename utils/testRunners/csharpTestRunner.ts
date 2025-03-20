interface TestCase {
    nums?: number[];
    target?: number;
    value?: string | number;
    output: string;
  }
  
  export const csharpTestRunner = (sourceCode: string, functionName: string, testCases: TestCase[]): string => {
    return `
  using System;
  using System.Collections.Generic;
  using Newtonsoft.Json;
  
  ${sourceCode}
  
  class Program {
      static void Main(string[] args) {
          Solution solution = new Solution();
          List<string> results = new List<string>();
          
          ${testCases
            .map((testCase) => {
              if ("nums" in testCase) {
                return `
                  try {
                      int[] nums = ${JSON.stringify(testCase.nums)};
                      int result = solution.${functionName}(nums, ${testCase.target});
                      results.Add(result.ToString());
                  } catch (Exception e) {
                      results.Add("Error: " + e.Message);
                  }
                `;
              } else {
                return `
                  try {
                      int[] arr = ${JSON.stringify(testCase.value)};
                      int result = solution.${functionName}(arr, ${testCase.value});
                      results.Add(result.ToString());
                  } catch (Exception e) {
                      results.Add("Error: " + e.Message);
                  }
                `;
              }
            })
            .join("\n")}
          
          Console.WriteLine(JsonConvert.SerializeObject(results));
      }
  }
    `;
  };