interface TestCase {
    nums?: number[];
    target?: number;
    value?: string | number;
    output: string;
  }
  
  export const phpTestRunner = (sourceCode: string, functionName: string, testCases: TestCase[]): string => {
    return `
  <?php
  
  ${sourceCode}
  
  $results = [];
  
  ${testCases
    .map((testCase) => {
      if ("nums" in testCase) {
        return `
          try {
              $result = ${functionName}(${JSON.stringify(testCase.nums)}, ${testCase.target});
              $results[] = json_encode($result);
          } catch (Exception $e) {
              $results[] = "Error: " . $e->getMessage();
          }
        `;
      } else {
        return `
          try {
              $result = ${functionName}(${JSON.stringify(testCase.value)});
              $results[] = json_encode($result);
          } catch (Exception $e) {
              $results[] = "Error: " . $e->getMessage();
          }
        `;
      }
    })
    .join("\n")}
  
  echo json_encode($results);
  ?>
    `;
  };