interface TestCase {
  nums?: number[];
  target?: number;
  value?: string | number;
  output: string;
}

export const pythonTestRunner = (
  sourceCode: string,
  functionName: string,
  testCases: TestCase[]
): string => {
  return `
${sourceCode}

import json

results = []

${testCases
  .map((testCase) => {
    if ("nums" in testCase) {
      return `
try:
    result = ${functionName}(${JSON.stringify(testCase.nums)}, ${
        testCase.target
      })
    results.append(json.dumps(result))
except Exception as e:
    results.append(json.dumps("Error: " + str(e)))
      `;
    } else {
      return `
try:
    result = ${functionName}(${JSON.stringify(testCase.value)})
    results.append(json.dumps(result))
except Exception as e:
    results.append(json.dumps("Error: " + str(e)))
      `;
    }
  })
  .join("\n")}

print(json.dumps(results))
  `;
};
