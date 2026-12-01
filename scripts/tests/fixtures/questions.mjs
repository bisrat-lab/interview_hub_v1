/**
 * Sample documents used by unit tests and docs/QUESTION_CONTENT_MIGRATION.md.
 * Shapes mirror production (`createdAt`/`createdBy` are stored as strings on
 * the imported records); content is illustrative, not copied from production.
 */

/** Legacy (v1) document: exactly the fields production documents have today. */
export const legacyQuestion = {
  _id: "665f1c2ab1f0c1a2b3c4d5e6",
  question: "What is the difference between a list and a tuple in Python?",
  answer:
    "Lists are mutable, so you can add, remove or change items after creation.\nTuples are immutable and are often used for fixed collections such as coordinates or dictionary keys.\n- `list` uses square brackets: `[1, 2]`\n- `tuple` uses parentheses: `(1, 2)`",
  description: "Tests understanding of core Python sequence types.",
  codeExample: "nums = [1, 2, 3]\nnums.append(4)\n\npoint = (10, 20)\n# point[0] = 5  -> TypeError",
  category: "Python",
  level: "easy",
  type: "Technical",
  createdBy: "65a0f0f0f0f0f0f0f0f0f0f0",
  likes: 12,
  createdAt: "2024-06-04T10:00:00.000Z",
  updatedAt: "2024-06-04T10:00:00.000Z",
};

/**
 * Enhanced (v2) document. Every legacy field is preserved byte-for-byte
 * (answer, codeExample, likes, IDs, authorship, timestamps); structured
 * content is added alongside it.
 */
export const enhancedQuestion = {
  _id: "665f1c2ab1f0c1a2b3c4d5e7",
  question: "What is a closure in JavaScript?",
  answer:
    "A closure is a function that remembers the variables from the scope where it was created, even after that outer function has returned.",
  description: "Core JavaScript scoping question.",
  codeExample:
    "function createCounter() {\n  let count = 0;\n  return function increment() {\n    count += 1;\n    return count;\n  };\n}\n\nconst counter = createCounter();\ncounter(); // 1\ncounter(); // 2",
  category: "javascript",
  level: "medium",
  type: "Technical",
  createdBy: "65a0f0f0f0f0f0f0f0f0f0f0",
  likes: 48,
  createdAt: "2024-06-04T10:00:00.000Z",
  updatedAt: "2024-06-04T10:00:00.000Z",

  quickAnswer:
    "A closure is a function bundled with references to the variables of the scope it was defined in, so it can keep reading and updating them after that scope has finished executing.",
  detailedExplanation:
    "Every function in JavaScript captures its **lexical environment** when it is created.\nWhen an inner function is returned or passed elsewhere, the variables it references stay alive because the inner function still holds a reference to them.\nThis is what makes patterns like:\n- private state (module pattern)\n- function factories and partial application\n- callbacks that remember context, such as event handlers\npossible without classes or globals.",
  codeLanguage: "javascript",
  codeExplanation:
    "`count` lives in `createCounter`'s scope. Each call to `counter()` updates the same captured variable, and nothing outside the closure can modify it directly.",
  realWorldExample:
    "A React `useState` setter or a debounced search handler relies on closures: the handler created during render keeps access to the props and state from that render.",
  commonMistakes: [
    "Saying closures copy variables. They keep a live reference, so later changes are visible.",
    "Forgetting the classic `var`-in-a-loop bug, where every callback sees the final loop value.",
    "Ignoring memory: long-lived closures keep large captured objects from being garbage-collected.",
  ],
  followUpQuestions: [
    "How would you fix a loop that schedules `setTimeout` callbacks with `var i`?",
    "How do closures relate to stale state in React hooks?",
    "Can a closure cause a memory leak? How would you detect it?",
  ],
  tags: ["closures", "scope", "functions"],
  references: [
    { title: "MDN: Closures", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures" },
  ],
  contentVersion: 2,
  reviewStatus: "approved",
};
