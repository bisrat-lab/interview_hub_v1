import { InterviewQuestion } from "@/types";
import { Code2 } from "lucide-react";


export const adminSidebarLinks = [
    {
        image : '/icons/admin/dashboard.svg',
        route : "/admin",
        text: "Dashboard"
    },
    {
        image : '/icons/admin/user.svg',
        route : "/admin/user",
        text: "User"
    },
    {
      image : '/icons/admin/interview.svg',
      route : "/admin/interview",
      text: "Interview"
  }
];


export const tech = [
  {
    icon: '/icons/tech/html.svg',
    category: 'HTML',
    title: "HTML5",
    questions: 120,
    likes: 150,
    description: "Master HTML interview questions with real-world examples.",
  },
  {
    icon: '/icons/tech/css.svg',
    category: 'CSS',
    title: "CSS",
    questions: 95,
    likes: 130,
    description: "Practice CSS interview questions tailored to your skill level.",
  },
  {
    icon: '/icons/tech/javascript.svg',
    category: 'Javascript',
    title: "JavaScript",
    questions: 200,
    likes: 300,
    description: "Learn JavaScript concepts with practical examples.",
  },
  {
    icon: '/icons/tech/react.svg',
    category: 'React',
    title: "React",
    questions: 180,
    likes: 250,
    description: "Ace React interviews with hands-on practice questions.",
  },
  {
    icon: '/icons/tech/java.svg',
    category: 'Java',
    title: "Java",
    questions: 180,
    likes: 250,
    description: "Ace Java interviews with hands-on practice questions.",
  },
  {
    icon: '/icons/tech/nextjs.svg',
    category: 'Next.js',
    title: "Next.js",
    questions: 180,
    likes: 250,
    description: "Ace Next.Js interviews with hands-on practice questions.",
  },
  {
    icon: '/icons/tech/node.svg',
    category: 'Node',
    title: "Next.js",
    questions: 180,
    likes: 250,
    description: "Ace Next.Js interviews with hands-on practice questions.",
  },
]

export const professions = [
  {
    icon: "/icons/profession/frontend.svg",
    category: "frontend",
    title: "Frontend Developer",
    questions: 40,
    likes: 150,
    description: "Specializes in building user interfaces and client-side functionality.",
  },
  {
    icon: "/icons/profession/backend.svg",
    category: "backend",
    title: "Backend Developer",
    questions: 55,
    likes: 130,
    description: "Focuses on server-side logic, databases, and APIs.",
  },
  {
    icon: "/icons/profession/fullstack.svg",
    category: "fullstack",
    title: "Full-Stack Developer",
    questions: 60,
    likes: 200,
    description: "Handles both frontend and backend development tasks.",
  },
  {
    icon: "/icons/profession/devops.svg",
    category: "devops",
    title: "DevOps Engineer",
    questions: 50,
    likes: 180,
    description: "Automates deployment and manages infrastructure for scalable applications.",
  },
  {
    icon: "/icons/profession/software.svg",
    category: "software",
    title: "Software Engineer",
    questions: 70,
    likes: 250,
    description: "Designs and develops software applications across the development lifecycle.",
  },
  {
    icon: "/icons/profession/data.svg",
    category: "datascience",
    title: "Data Scientist",
    questions: 45,
    likes: 220,
    description: "Analyzes complex data to provide actionable insights using machine learning.",
  },
  {
    icon: "/icons/profession/cloud.svg",
    category: "cloud",
    title: "Cloud Engineer",
    questions: 35,
    likes: 160,
    description: "Manages cloud infrastructure and services for scalability and reliability.",
  },
  {
    icon: "/icons/profession/mobile.svg",
    category: "mobile",
    title: "Mobile Developer",
    questions: 30,
    likes: 140,
    description: "Develops applications for iOS and Android platforms.",
  },
  {
    icon: "/icons/profession/uiux.svg",
    category: "uiux",
    title: "UI/UX Designer",
    questions: 25,
    likes: 120,
    description: "Designs user interfaces and experiences for optimal usability.",
  },
  {
    icon: "/icons/profession/cybersecurity.svg",
    category: "cybersecurity",
    title: "Cybersecurity Specialist",
    questions: 40,
    likes: 190,
    description: "Protects systems and networks from cyber threats.",
  },
];


export const language_version  = [
  {lang : "javascript", version: "18.15.0" },
  {lang : "typescript", version: "5.0.3" },
  {lang : "python", version: "3.10.0" },
  {lang : "java", version: "15.0.2" },
  {lang : "csharp", version: "6.12.0" },
  {lang : "php", version: "8.2.3" },
]

export const LANGUAGE_VERSIONS : { [key: string]: string } = {
  javascript: "18.15.0",
  typescript: "5.0.3",
  python: "3.10.0",
  java: "15.0.2",
  csharp: "6.12.0",
  php: "8.2.3",
};
  

export const CODE_SNIPPETS: { [key: string]: string } = {
  javascript: `\nfunction greet(name) {\n\tconsole.log("Hello, " + name + "!");\n}\n\ngreet("Alex");\n`,
  typescript: `\ntype Params = {\n\tname: string;\n}\n\nfunction greet(data: Params) {\n\tconsole.log("Hello, " + data.name + "!");\n}\n\ngreet({ name: "Alex" });\n`,
  python: `\ndef greet(name):\n\tprint("Hello, " + name + "!")\n\ngreet("Alex")\n`,
  java: `\npublic class HelloWorld {\n\tpublic static void main(String[] args) {\n\t\tSystem.out.println("Hello World");\n\t}\n}\n`,
  csharp:
    'using System;\n\nnamespace HelloWorld\n{\n\tclass Hello { \n\t\tstatic void Main(string[] args) {\n\t\t\tConsole.WriteLine("Hello World in C#");\n\t\t}\n\t}\n}\n',
  php: "<?php\n\n$name = 'Alex';\necho $name;\n",
};

export const interviewQuestions: InterviewQuestion[] = [
    {_id:"1",
      question: "What is the difference between `let`, `const`, and `var` in JavaScript?",
      answer: "`let` and `const` are block-scoped, while `var` is function-scoped. `let` allows reassignment, but `const` does not.",
      description: "Understanding variable declarations is fundamental in JavaScript.",
      codeExample: `
  // Example of let
  let x = 10;
  x = 20; // Valid
  
  // Example of const
  const y = 30;
  y = 40; // Error: Assignment to constant variable
  
  // Example of var
  var z = 50;
  z = 60; // Valid
  `,
      category: "JavaScript",
      level: "Easy",
      type: "Technical",
      createdBy: "65f8c8f8e4b0c1a2b3c4d5e6", // Replace with a valid ObjectId
      likes: 15,
    },
    {_id:"2",
      question: "Explain the concept of closures in JavaScript.",
      answer: "A closure is a function that retains access to its lexical scope, even when the function is executed outside that scope.",
      description: "Closures are commonly used for data encapsulation and callbacks.",
      codeExample: `
  function outerFunction() {
    let outerVariable = "I'm outside!";
  
    function innerFunction() {
      console.log(outerVariable); // Accessing outerVariable from the outer scope
    }
  
    return innerFunction;
  }
  
  const closureExample = outerFunction();
  closureExample(); // Output: "I'm outside!"
  `,
      category: "JavaScript",
      level: "Medium",
      type: "Technical",
      createdBy: "65f8c8f8e4b0c1a2b3c4d5e6", // Replace with a valid ObjectId
      likes: 25,
    },
    {_id:"3",
      question: "What is the purpose of the `use strict` directive in JavaScript?",
      answer: "`use strict` enforces stricter parsing and error handling in your code, helping to catch common mistakes.",
      description: "Using `use strict` is considered a best practice in modern JavaScript.",
      codeExample: `
  "use strict";
  
  x = 10; // Error: x is not defined
  
  function example() {
    y = 20; // Error: y is not defined
  }
  `,
      category: "JavaScript",
      level: "Easy",
      type: "Technical",
      createdBy: "65f8c8f8e4b0c1a2b3c4d5e6", // Replace with a valid ObjectId
      likes: 10,
    },
    {
        _id:"4",
      question: "How does the `this` keyword work in JavaScript?",
      answer: "The `this` keyword refers to the object that is executing the current function. Its value depends on how the function is called.",
      description: "Understanding `this` is crucial for working with object-oriented JavaScript.",
      codeExample: `
  const obj = {
    name: "John",
    greet: function() {
      console.log("Hello, " + this.name);
    }
  };
  
  obj.greet(); // Output: "Hello, John"
  
  const greetFunc = obj.greet;
  greetFunc(); // Output: "Hello, undefined" (this refers to the global object)
  `,
      category: "JavaScript",
      level: "Medium",
      type: "Technical",
      createdBy: "65f8c8f8e4b0c1a2b3c4d5e6", // Replace with a valid ObjectId
      likes: 20,
    },
    {
        _id:"5",
      question: "What is the Virtual DOM in React?",
      answer: "The Virtual DOM is a lightweight copy of the actual DOM. React uses it to optimize updates and improve performance.",
      description: "The Virtual DOM is a key concept in React's rendering process.",
      codeExample: `
  // Example of React rendering with Virtual DOM
  function App() {
    const [count, setCount] = React.useState(0);
  
    return (
      <div>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
      </div>
    );
  }
  
  ReactDOM.render(<App />, document.getElementById("root"));
  `,
      category: "React",
      level: "Medium",
      type: "Technical",
      createdBy: "65f8c8f8e4b0c1a2b3c4d5e6", // Replace with a valid ObjectId
      likes: 30,
    },
    {
        _id:"6",
      question: "What are the key differences between HTML and HTML5?",
      answer: "HTML5 introduces new elements like `<header>`, `<footer>`, and `<article>`, as well as support for multimedia (e.g., `<audio>`, `<video>`).",
      description: "HTML5 is the latest version of HTML and includes many new features.",
      codeExample: `
  <!-- Example of HTML5 semantic elements -->
  <header>
    <h1>Welcome to My Website</h1>
  </header>
  <article>
    <p>This is an article about HTML5.</p>
  </article>
  <footer>
    <p>© 2023 My Website</p>
  </footer>
  `,
      category: "HTML",
      level: "Easy",
      type: "Technical",
      createdBy: "65f8c8f8e4b0c1a2b3c4d5e6", // Replace with a valid ObjectId
      likes: 12,
    },
    {
        _id:"7",
      question: "How do you center a div horizontally and vertically in CSS?",
      answer: "You can use Flexbox: `display: flex; justify-content: center; align-items: center;`.",
      description: "Centering elements is a common task in CSS.",
      codeExample: `
  /* Example of centering a div with Flexbox */
  .container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
  }
  
  <div class="container">
    <div>Centered Content</div>
  </div>
  `,
      category: "CSS",
      level: "Easy",
      type: "Technical",
      createdBy: "65f8c8f8e4b0c1a2b3c4d5e6", // Replace with a valid ObjectId
      likes: 18,
    },
    {
        _id:"8",
      question: "What is the event loop in Node.js?",
      answer: "The event loop is a mechanism that allows Node.js to perform non-blocking I/O operations, despite being single-threaded.",
      description: "Understanding the event loop is essential for writing efficient Node.js code.",
      codeExample: `
  // Example of asynchronous code in Node.js
  console.log("Start");
  
  setTimeout(() => {
    console.log("Timeout callback");
  }, 1000);
  
  console.log("End");
  
  // Output:
  // Start
  // End
  // Timeout callback (after 1 second)
  `,
      category: "Node.js",
      level: "Hard",
      type: "Technical",
      createdBy: "65f8c8f8e4b0c1a2b3c4d5e6", // Replace with a valid ObjectId
      likes: 22,
    },
    {
        _id:"9",
      question: "Describe a time when you had to handle a difficult team member.",
      answer: "I once worked with a team member who was not meeting deadlines. I scheduled a one-on-one meeting to understand their challenges and offered support. We broke down tasks into smaller milestones, which helped them stay on track.",
      description: "This question assesses conflict resolution and teamwork skills.",
      category: "Behavioral",
      level: "Medium",
      type: "Behavioral",
      createdBy: "65f8c8f8e4b0c1a2b3c4d5e6", // Replace with a valid ObjectId
      likes: 8,
    },
    {
        _id:"10",
      question: "What is the difference between `==` and `===` in JavaScript?",
      answer: "`==` performs type coercion before comparison, while `===` checks both value and type without coercion.",
      description: "Using `===` is generally recommended to avoid unexpected behavior.",
      codeExample: `
  // Example of == vs ===
  console.log(5 == "5"); // true (type coercion)
  console.log(5 === "5"); // false (no type coercion)
  `,
      category: "JavaScript",
      level: "Easy",
      type: "Technical",
      createdBy: "65f8c8f8e4b0c1a2b3c4d5e6", // Replace with a valid ObjectId
      likes: 14,
    },
    {_id:"11",
      question: "What is the difference between `let`, `const`, and `var` in JavaScript?",
      answer: "`let` and `const` are block-scoped, while `var` is function-scoped. `let` allows reassignment, but `const` does not.",
      description: "Understanding variable declarations is fundamental in JavaScript.",
      codeExample: `
  // Example of let
  let x = 10;
  x = 20; // Valid
  
  // Example of const
  const y = 30;
  y = 40; // Error: Assignment to constant variable
  
  // Example of var
  var z = 50;
  z = 60; // Valid
  `,
      category: "JavaScript",
      level: "Easy",
      type: "Technical",
      createdBy: "65f8c8f8e4b0c1a2b3c4d5e6", // Replace with a valid ObjectId
      likes: 15,
    },
    {_id:"12",
      question: "What is the difference between `let`, `const`, and `var` in JavaScript?",
      answer: "`let` and `const` are block-scoped, while `var` is function-scoped. `let` allows reassignment, but `const` does not.",
      description: "Understanding variable declarations is fundamental in JavaScript.",
      codeExample: `
  // Example of let
  let x = 10;
  x = 20; // Valid
  
  // Example of const
  const y = 30;
  y = 40; // Error: Assignment to constant variable
  
  // Example of var
  var z = 50;
  z = 60; // Valid
  `,
      category: "JavaScript",
      level: "Easy",
      type: "Technical",
      createdBy: "65f8c8f8e4b0c1a2b3c4d5e6", // Replace with a valid ObjectId
      likes: 15,
    },
    {_id:"13",
      question: "What is the difference between `let`, `const`, and `var` in JavaScript?",
      answer: "`let` and `const` are block-scoped, while `var` is function-scoped. `let` allows reassignment, but `const` does not.",
      description: "Understanding variable declarations is fundamental in JavaScript.",
      codeExample: `
  // Example of let
  let x = 10;
  x = 20; // Valid
  
  // Example of const
  const y = 30;
  y = 40; // Error: Assignment to constant variable
  
  // Example of var
  var z = 50;
  z = 60; // Valid
  `,
      category: "JavaScript",
      level: "Easy",
      type: "Technical",
      createdBy: "65f8c8f8e4b0c1a2b3c4d5e6", // Replace with a valid ObjectId
      likes: 15,
    },
    {_id:"14",
      question: "What is the difference between `let`, `const`, and `var` in JavaScript?",
      answer: "`let` and `const` are block-scoped, while `var` is function-scoped. `let` allows reassignment, but `const` does not.",
      description: "Understanding variable declarations is fundamental in JavaScript.",
      codeExample: `
  // Example of let
  let x = 10;
  x = 20; // Valid
  
  // Example of const
  const y = 30;
  y = 40; // Error: Assignment to constant variable
  
  // Example of var
  var z = 50;
  z = 60; // Valid
  `,
      category: "JavaScript",
      level: "Easy",
      type: "Technical",
      createdBy: "65f8c8f8e4b0c1a2b3c4d5e6", // Replace with a valid ObjectId
      likes: 15,
    },
    {_id:"15",
      question: "What is the difference between `let`, `const`, and `var` in JavaScript?",
      answer: "`let` and `const` are block-scoped, while `var` is function-scoped. `let` allows reassignment, but `const` does not.",
      description: "Understanding variable declarations is fundamental in JavaScript.",
      codeExample: `
  // Example of let
  let x = 10;
  x = 20; // Valid
  
  // Example of const
  const y = 30;
  y = 40; // Error: Assignment to constant variable
  
  // Example of var
  var z = 50;
  z = 60; // Valid
  `,
      category: "JavaScript",
      level: "Easy",
      type: "Technical",
      createdBy: "65f8c8f8e4b0c1a2b3c4d5e6", // Replace with a valid ObjectId
      likes: 15,
    },
    {_id:"16",
      question: "What is the difference between `let`, `const`, and `var` in JavaScript?",
      answer: "`let` and `const` are block-scoped, while `var` is function-scoped. `let` allows reassignment, but `const` does not.",
      description: "Understanding variable declarations is fundamental in JavaScript.",
      codeExample: `
  // Example of let
  let x = 10;
  x = 20; // Valid
  
  // Example of const
  const y = 30;
  y = 40; // Error: Assignment to constant variable
  
  // Example of var
  var z = 50;
  z = 60; // Valid
  `,
      category: "JavaScript",
      level: "Easy",
      type: "Technical",
      createdBy: "65f8c8f8e4b0c1a2b3c4d5e6", // Replace with a valid ObjectId
      likes: 15,
    },
  ];


  export const CodeChallengeData = [
    {
      "title": "Reverse a String",
      "description": "Write a function that takes a string as input and returns the string reversed.",
      "difficulty": "Easy",
      "examples": "Input: 'hello'\nOutput: 'olleh'",
      "starterCode": "function reverseString(str) {\n  // Your code here\n}",
      "testCases": [
        { "input": "'hello'", "output": "'olleh'" },
        { "input": "'world'", "output": "'dlrow'" }
      ]
    },
    {
      "title": "Two Sum",
      "description": "Given an array of integers and a target sum, return the indices of the two numbers that add up to the target.",
      "difficulty": "Easy",
      "examples": "Input: [2, 7, 11, 15], target = 9\nOutput: [0, 1]",
      "starterCode": "function twoSum(nums, target) {\n  // Your code here\n}",
      "testCases": [
        { "input": "[2, 7, 11, 15], 9", "output": "[0, 1]" },
        { "input": "[3, 2, 4], 6", "output": "[1, 2]" }
      ]
    },
    {
      "title": "Palindrome Check",
      "description": "Write a function to check if a given string is a palindrome.",
      "difficulty": "Easy",
      "examples": "Input: 'racecar'\nOutput: true",
      "starterCode": "function isPalindrome(str) {\n  // Your code here\n}",
      "testCases": [
        { "input": "'racecar'", "output": "true" },
        { "input": "'hello'", "output": "false" }
      ]
    },
    {
      "title": "FizzBuzz",
      "description": "Write a program that prints the numbers from 1 to 100. But for multiples of 3, print 'Fizz' instead of the number, and for multiples of 5, print 'Buzz'. For numbers that are multiples of both 3 and 5, print 'FizzBuzz'.",
      "difficulty": "Easy",
      "examples": "Input: 15\nOutput: ['1', '2', 'Fizz', '4', 'Buzz', 'Fizz', '7', '8', 'Fizz', 'Buzz', '11', 'Fizz', '13', '14', 'FizzBuzz']",
      "starterCode": "function fizzBuzz(n) {\n  // Your code here\n}",
      "testCases": [
        { "input": "15", "output": "['1', '2', 'Fizz', '4', 'Buzz', 'Fizz', '7', '8', 'Fizz', 'Buzz', '11', 'Fizz', '13', '14', 'FizzBuzz']" },
        { "input": "5", "output": "['1', '2', 'Fizz', '4', 'Buzz']" }
      ]
    },
    {
      "title": "Linked List Cycle",
      "description": "Given a linked list, determine if it has a cycle in it.",
      "difficulty": "Medium",
      "examples": "Input: head = [3, 2, 0, -4], pos = 1\nOutput: true",
      "starterCode": "function hasCycle(head) {\n  // Your code here\n}",
      "testCases": [
        { "input": "[3, 2, 0, -4], 1", "output": "true" },
        { "input": "[1, 2], 0", "output": "false" }
      ]
    },
    {
      "title": "Binary Search",
      "description": "Implement a binary search algorithm to find the index of a target value in a sorted array.",
      "difficulty": "Medium",
      "examples": "Input: [1, 2, 3, 4, 5], target = 4\nOutput: 3",
      "starterCode": "function binarySearch(nums, target) {\n  // Your code here\n}",
      "testCases": [
        { "input": "[1, 2, 3, 4, 5], 4", "output": "3" },
        { "input": "[1, 2, 3, 4, 5], 6", "output": "-1" }
      ]
    },
    {
      "title": "Merge Two Sorted Lists",
      "description": "Merge two sorted linked lists and return it as a new sorted list.",
      "difficulty": "Medium",
      "examples": "Input: l1 = [1, 2, 4], l2 = [1, 3, 4]\nOutput: [1, 1, 2, 3, 4, 4]",
      "starterCode": "function mergeTwoLists(l1, l2) {\n  // Your code here\n}",
      "testCases": [
        { "input": "[1, 2, 4], [1, 3, 4]", "output": "[1, 1, 2, 3, 4, 4]" },
        { "input": "[], [0]", "output": "[0]" }
      ]
    },
    {
      "title": "Longest Substring Without Repeating Characters",
      "description": "Given a string, find the length of the longest substring without repeating characters.",
      "difficulty": "Medium",
      "examples": "Input: 'abcabcbb'\nOutput: 3",
      "starterCode": "function lengthOfLongestSubstring(s) {\n  // Your code here\n}",
      "testCases": [
        { "input": "'abcabcbb'", "output": "3" },
        { "input": "'bbbbb'", "output": "1" }
      ]
    },
    {
      "title": "Valid Parentheses",
      "description": "Given a string containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
      "difficulty": "Easy",
      "examples": "Input: '()[]{}'\nOutput: true",
      "starterCode": "function isValid(s) {\n  // Your code here\n}",
      "testCases": [
        { "input": "'()[]{}'", "output": "true" },
        { "input": "'(]'", "output": "false" }
      ]
    },
    {
      "title": "Maximum Subarray",
      "description": "Given an integer array, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.",
      "difficulty": "Medium",
      "examples": "Input: [-2, 1, -3, 4, -1, 2, 1, -5, 4]\nOutput: 6",
      "starterCode": "function maxSubArray(nums) {\n  // Your code here\n}",
      "testCases": [
        { "input": "[-2, 1, -3, 4, -1, 2, 1, -5, 4]", "output": "6" },
        { "input": "[1]", "output": "1" }
      ]
    }
  ]