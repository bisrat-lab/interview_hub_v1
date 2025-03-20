interface TestCase {
  nums?: number[];
  target?: number;
  value?: string | number;
  output: string;
}

export const javaTestRunner = (sourceCode: string, functionName: string, testCases: TestCase[]): string => {
  // Ensure the source code ends with a newline and no trailing characters after the last brace
  // const cleanSourceCode = sourceCode.trim().endsWith("}") ? sourceCode.trim() + "\n" : sourceCode.trim() + "\n}\n";
  const cleanSourceCode = sourceCode.trim().endsWith("}") ? sourceCode.trim() : sourceCode.trim() + "\n}";

  return `
${cleanSourceCode}

class TestRunner {
    public static void main(String[] args) {
        Solution solution = new Solution();
        java.util.ArrayList<String> results = new java.util.ArrayList<>();
        
        ${testCases
          .map((testCase) => {
            if ("nums" in testCase) {
              return `
                try {
                    int[] nums = ${JSON.stringify(testCase.nums).replace('[', '{').replace(']', '}')};
                    int result = solution.${functionName}(nums, ${testCase.target});
                    results.add(String.valueOf(result));
                } catch (Exception e) {
                    results.add("Error: " + e.getMessage());
                }
              `;
            } else {
              return `
                try {
                    int[] arr = ${JSON.stringify(testCase.value).replace('[', '{').replace(']', '}')};
                    int result = solution.${functionName}(arr, ${testCase.value});
                    results.add(String.valueOf(result));
                } catch (Exception e) {
                    results.add("Error: " + e.getMessage());
                }
              `;
            }
          })
          .join("\n")}
        
        String jsonOutput = "[" + String.join(",", results) + "]";
        System.out.println(jsonOutput);
    }
}
  `;
};