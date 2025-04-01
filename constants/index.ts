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
  {
    icon: '/icons/tech/node.svg',
    category: 'git',
    title: "Next.js",
    questions: 180,
    likes: 250,
    description: "Ace Next.Js interviews with hands-on practice questions.",
  },
  {
    icon: '/icons/tech/data-analytics.svg',
    category: 'Data Analytics',
    title: "Data Analytics",
    questions: 180,
    likes: 250,
    description: "Ace Data Analytics interviews with hands-on practice questions.",
  },
]

export const professions = [
  {
    icon: "/icons/profession/frontend.svg",
    category: "frontend",
    title: "Frontend Developer",
    questions: 40,
    likes: 450,
    description: "Specializes in building user interfaces and client-side functionality.",
  },
  {
    icon: "/icons/profession/sharepoint.svg",
    category: "sp",
    title: "Sharepoint Developer",
    questions: 60,
    likes: 190,
    description: "Expert in creating and managing SharePoint solutions.",
  },
  {
    icon: "/icons/profession/mulesoft.svg",
    category: "mulesoft",
    title: "Mulesoft Developer",
    questions: 60,
    likes: 210,
    description: "Specialist in building integrations with MuleSoft.",
  },
  {
    icon: "/icons/profession/backend.svg",
    category: "backend",
    title: "Backend Developer",
    questions: 0,
    likes: 0,
    description: "Focuses on server-side logic, databases, and APIs.",
  },
  {
    icon: "/icons/profession/fullstack.svg",
    category: "fullstack",
    title: "Full-Stack Developer",
    questions: 0,
    likes: 0,
    description: "Handles both frontend and backend development tasks.",
  },
  {
    icon: "/icons/profession/devops.svg",
    category: "devops",
    title: "DevOps Engineer",
    questions: 0,
    likes: 0,
    description: "Automates deployment and manages infrastructure for scalable applications.",
  },
  {
    icon: "/icons/profession/software.svg",
    category: "software",
    title: "Software Engineer",
    questions: 0,
    likes: 0,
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
    questions: 0,
    likes: 0,
    description: "Manages cloud infrastructure and services for scalability and reliability.",
  },
  {
    icon: "/icons/profession/mobile.svg",
    category: "mobile",
    title: "Mobile Developer",
    questions: 0,
    likes: 0,
    description: "Develops applications for iOS and Android platforms.",
  },
  {
    icon: "/icons/profession/uiux.svg",
    category: "uiux",
    title: "UI/UX Designer",
    questions: 0,
    likes: 0,
    description: "Designs user interfaces and experiences for optimal usability.",
  },
  {
    icon: "/icons/profession/cybersecurity.svg",
    category: "cybersecurity",
    title: "Cybersecurity Specialist",
    questions: 0,
    likes: 0,
    description: "Protects systems and networks from cyber threats.",
  },
  {
    icon: '/icons/profession/data-analytics.svg',
    category: 'Data Analytics',
    title: "Data Analytics",
    questions: 0,
    likes: 0,
    description: "Ace Data Analytics interviews with hands-on practice questions.",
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


//!Only Javascript



// app/constants/index.ts
export const CodeChallengeData = [
  // EASY QUESTIONS
  {
    title: "Reverse a String",
    description: "Write a function that takes a string as input and returns the string reversed.",
    difficulty: "Easy",
    functionName: "reverseString",
    examples: [
      { example: "Input: 'hello'\nOutput: 'olleh'" },
      { example: "Input: 'world'\nOutput: 'dlrow'" },
    ],
    starterCode: {
      javascript: "function reverseString(str) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "'hello'", output: "'olleh'" },
      { input: "'world'", output: "'dlrow'" },
    ],
    hint: "Consider using array methods or a loop to reverse the characters."
  },
  {
    title: "Two Sum",
    description: "Given an array of integers and a target sum, return the indices of the two numbers that add up to the target.",
    difficulty: "Easy",
    functionName: "twoSum",
    examples: [
      { example: "Input: [2, 7, 11, 15], target = 9\nOutput: [0, 1]" },
      { example: "Input: [3, 2, 4], target = 6\nOutput: [1, 2]" },
    ],
    starterCode: {
      javascript: "function twoSum(nums, target) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[2, 7, 11, 15], 9", output: "[0, 1]" },
      { input: "[3, 2, 4], 6", output: "[1, 2]" },
    ],
    hint: "Use a hash map to store complements for O(n) time complexity."
  },
  {
    title: "Palindrome Check",
    description: "Determine if a given string is a palindrome (reads the same forward and backward).",
    difficulty: "Easy",
    functionName: "isPalindrome",
    examples: [
      { example: "Input: 'racecar'\nOutput: true" },
      { example: "Input: 'hello'\nOutput: false" },
    ],
    starterCode: {
      javascript: "function isPalindrome(str) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "'racecar'", output: "true" },
      { input: "'hello'", output: "false" },
    ],
    hint: "Compare characters from the start and end moving inward."
  },
  {
    title: "FizzBuzz",
    description: "Given an integer n, return a string array where each element i (1 <= i <= n) is 'FizzBuzz' if i is divisible by 3 and 5, 'Fizz' if divisible by 3, 'Buzz' if divisible by 5, or the number itself as a string.",
    difficulty: "Easy",
    functionName: "fizzBuzz",
    examples: [
      { example: "Input: 5\nOutput: ['1', '2', 'Fizz', '4', 'Buzz']" },
      { example: "Input: 3\nOutput: ['1', '2', 'Fizz']" },
    ],
    starterCode: {
      javascript: "function fizzBuzz(n) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "5", output: "['1', '2', 'Fizz', '4', 'Buzz']" },
      { input: "15", output: "['1', '2', 'Fizz', '4', 'Buzz', 'Fizz', '7', '8', 'Fizz', 'Buzz', '11', 'Fizz', '13', '14', 'FizzBuzz']" },
    ],
    hint: "Use modulo operator (%) to check divisibility."
  },
  {
    title: "Find Maximum",
    description: "Find the maximum value in an array of integers.",
    difficulty: "Easy",
    functionName: "findMax",
    examples: [
      { example: "Input: [1, 5, 3, 9, 2]\nOutput: 9" },
      { example: "Input: [-1, -5, -3]\nOutput: -1" },
    ],
    starterCode: {
      javascript: "function findMax(arr) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[1, 5, 3, 9, 2]", output: "9" },
      { input: "[-1, -5, -3]", output: "-1" },
    ],
    hint: "Iterate through the array and keep track of the largest value."
  },
  {
    title: "Factorial",
    description: "Write a function to compute the factorial of a non-negative integer n.",
    difficulty: "Easy",
    functionName: "factorial",
    examples: [
      { example: "Input: 5\nOutput: 120" },
      { example: "Input: 0\nOutput: 1" },
    ],
    starterCode: {
      javascript: "function factorial(n) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "5", output: "120" },
      { input: "0", output: "1" },
      { input: "3", output: "6" },
    ],
    hint: "Use recursion or iteration to multiply numbers from 1 to n."
  },
  {
    title: "Fibonacci Number",
    description: "Given a number n, return the nth Fibonacci number (starting with 0 as the 0th number).",
    difficulty: "Easy",
    functionName: "fib",
    examples: [
      { example: "Input: 5\nOutput: 5" },
      { example: "Input: 2\nOutput: 1" },
    ],
    starterCode: {
      javascript: "function fib(n) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "5", output: "5" },
      { input: "2", output: "1" },
      { input: "0", output: "0" },
    ],
    hint: "Use iteration or memoization to avoid recalculating values."
  },
  {
    title: "Remove Duplicates from Sorted Array",
    description: "Given a sorted array, remove duplicates in-place and return the new length.",
    difficulty: "Easy",
    functionName: "removeDuplicates",
    examples: [
      { example: "Input: [1, 1, 2]\nOutput: 2" },
      { example: "Input: [0, 0, 1, 1, 1, 2, 2, 3]\nOutput: 4" },
    ],
    starterCode: {
      javascript: "function removeDuplicates(nums) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[1, 1, 2]", output: "2" },
      { input: "[0, 0, 1, 1, 1, 2, 2, 3]", output: "4" },
    ],
    hint: "Use two pointers to track unique elements."
  },
  {
    title: "Count Primes",
    description: "Count the number of prime numbers less than a given number n.",
    difficulty: "Easy",
    functionName: "countPrimes",
    examples: [
      { example: "Input: 10\nOutput: 4" },
      { example: "Input: 5\nOutput: 2" },
    ],
    starterCode: {
      javascript: "function countPrimes(n) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "10", output: "4" },
      { input: "5", output: "2" },
      { input: "2", output: "0" },
    ],
    hint: "Use the Sieve of Eratosthenes for efficiency."
  },
  {
    title: "Reverse Linked List",
    description: "Reverse a singly linked list and return the new head.",
    difficulty: "Easy",
    functionName: "reverseList",
    examples: [
      { example: "Input: 1->2->3->4->5\nOutput: 5->4->3->2->1" },
      { example: "Input: []\nOutput: []" },
    ],
    starterCode: {
      javascript: "function reverseList(head) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[1, 2, 3, 4, 5]", output: "[5, 4, 3, 2, 1]" },
      { input: "[]", output: "[]" },
    ],
    hint: "Use three pointers (prev, current, next) to reverse links."
  },
  {
    title: "Climbing Stairs",
    description: "You can climb 1 or 2 steps at a time. Return the number of distinct ways to climb n stairs.",
    difficulty: "Easy",
    functionName: "climbStairs",
    examples: [
      { example: "Input: 2\nOutput: 2" },
      { example: "Input: 3\nOutput: 3" },
    ],
    starterCode: {
      javascript: "function climbStairs(n) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "2", output: "2" },
      { input: "3", output: "3" },
      { input: "1", output: "1" },
    ],
    hint: "This is a Fibonacci-like problem solvable with dynamic programming."
  },
  {
    title: "Power of Two",
    description: "Determine if a given integer is a power of two.",
    difficulty: "Easy",
    functionName: "isPowerOfTwo",
    examples: [
      { example: "Input: 16\nOutput: true" },
      { example: "Input: 3\nOutput: false" },
    ],
    starterCode: {
      javascript: "function isPowerOfTwo(n) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "16", output: "true" },
      { input: "3", output: "false" },
      { input: "1", output: "true" },
    ],
    hint: "Check if n has only one set bit using bitwise operations."
  },
  {
    title: "Single Number",
    description: "Given an array where every element appears twice except one, find that single number.",
    difficulty: "Easy",
    functionName: "singleNumber",
    examples: [
      { example: "Input: [2, 2, 1]\nOutput: 1" },
      { example: "Input: [4, 1, 2, 1, 2]\nOutput: 4" },
    ],
    starterCode: {
      javascript: "function singleNumber(nums) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[2, 2, 1]", output: "1" },
      { input: "[4, 1, 2, 1, 2]", output: "4" },
    ],
    hint: "Use XOR operation to cancel out duplicates."
  },
  {
    title: "Intersection of Two Arrays",
    description: "Given two arrays, return an array of their intersection (elements that appear in both).",
    difficulty: "Easy",
    functionName: "intersection",
    examples: [
      { example: "Input: [1, 2, 2, 1], [2, 2]\nOutput: [2]" },
      { example: "Input: [4, 9, 5], [9, 4, 9, 8, 4]\nOutput: [4, 9]" },
    ],
    starterCode: {
      javascript: "function intersection(nums1, nums2) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[1, 2, 2, 1], [2, 2]", output: "[2]" },
      { input: "[4, 9, 5], [9, 4, 9, 8, 4]", output: "[4, 9]" },
    ],
    hint: "Use a hash set to store one array’s elements."
  },
  {
    title: "Move Zeroes",
    description: "Given an array, move all zeroes to the end while maintaining the relative order of non-zero elements.",
    difficulty: "Easy",
    functionName: "moveZeroes",
    examples: [
      { example: "Input: [0, 1, 0, 3, 12]\nOutput: [1, 3, 12, 0, 0]" },
      { example: "Input: [0]\nOutput: [0]" },
    ],
    starterCode: {
      javascript: "function moveZeroes(nums) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[0, 1, 0, 3, 12]", output: "[1, 3, 12, 0, 0]" },
      { input: "[0]", output: "[0]" },
    ],
    hint: "Use two passes: one to place non-zeroes, then fill with zeroes."
  },
  {
    title: "Valid Parentheses",
    description: "Given a string containing only '(', ')', '{', '}', '[', ']', determine if it is valid (brackets close in correct order).",
    difficulty: "Easy",
    functionName: "isValid",
    examples: [
      { example: "Input: '()'\nOutput: true" },
      { example: "Input: '([)]'\nOutput: false" },
    ],
    starterCode: {
      javascript: "function isValid(s) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "'()'", output: "true" },
      { input: "'([)]'", output: "false" },
      { input: "'{[]}'", output: "true" },
    ],
    hint: "Use a stack to match opening and closing brackets."
  },
  {
    title: "Merge Two Sorted Lists",
    description: "Merge two sorted linked lists into one sorted linked list.",
    difficulty: "Easy",
    functionName: "mergeTwoLists",
    examples: [
      { example: "Input: 1->2->4, 1->3->4\nOutput: 1->1->2->3->4->4" },
      { example: "Input: [], []\nOutput: []" },
    ],
    starterCode: {
      javascript: "function mergeTwoLists(l1, l2) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[1, 2, 4], [1, 3, 4]", output: "[1, 1, 2, 3, 4, 4]" },
      { input: "[], []", output: "[]" },
    ],
    hint: "Use a dummy node and compare elements iteratively."
  },

  // MEDIUM QUESTIONS
  {
    title: "Binary Search",
    description: "Implement a binary search algorithm to find the index of a target value in a sorted array. Return -1 if not found.",
    difficulty: "Medium",
    functionName: "search",
    examples: [
      { example: "Input: [1, 2, 3, 4, 5], target = 4\nOutput: 3" },
      { example: "Input: [1, 2, 3], target = 6\nOutput: -1" },
    ],
    starterCode: {
      javascript: "function search(nums, target) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[1, 2, 3, 4, 5], 4", output: "3" },
      { input: "[1, 3, 5, 7, 9], 5", output: "2" },
      { input: "[1, 2, 3], 6", output: "-1" },
    ],
    hint: "Use two pointers (left and right) and calculate the middle index."
  },
  {
    title: "Longest Substring Without Repeating Characters",
    description: "Given a string, find the length of the longest substring without repeating characters.",
    difficulty: "Medium",
    functionName: "lengthOfLongestSubstring",
    examples: [
      { example: "Input: 'abcabcbb'\nOutput: 3" },
      { example: "Input: 'bbbbb'\nOutput: 1" },
    ],
    starterCode: {
      javascript: "function lengthOfLongestSubstring(s) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "'abcabcbb'", output: "3" },
      { input: "'bbbbb'", output: "1" },
      { input: "'pwwkew'", output: "3" },
    ],
    hint: "Use a sliding window with a hash set or map to track unique characters."
  },
  {
    title: "Merge Intervals",
    description: "Given an array of intervals where intervals[i] = [start, end], merge overlapping intervals and return the merged list.",
    difficulty: "Medium",
    functionName: "merge",
    examples: [
      { example: "Input: [[1, 3], [2, 6], [8, 10], [15, 18]]\nOutput: [[1, 6], [8, 10], [15, 18]]" },
      { example: "Input: [[1, 4], [4, 5]]\nOutput: [[1, 5]]" },
    ],
    starterCode: {
      javascript: "function merge(intervals) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[[1, 3], [2, 6], [8, 10], [15, 18]]", output: "[[1, 6], [8, 10], [15, 18]]" },
      { input: "[[1, 4], [4, 5]]", output: "[[1, 5]]" },
    ],
    hint: "Sort intervals by start time and merge overlapping ones."
  },
  {
    title: "Group Anagrams",
    description: "Given an array of strings, group all anagrams together.",
    difficulty: "Medium",
    functionName: "groupAnagrams",
    examples: [
      { example: "Input: ['eat', 'tea', 'tan', 'ate', 'nat', 'bat']\nOutput: [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]" },
      { example: "Input: ['']\nOutput: [['']]" },
    ],
    starterCode: {
      javascript: "function groupAnagrams(strs) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "['eat', 'tea', 'tan', 'ate', 'nat', 'bat']", output: "[['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]" },
      { input: "['']", output: "[['']]" },
    ],
    hint: "Sort each string and use it as a key in a hash map."
  },
  {
    title: "Container With Most Water",
    description: "Given an array of heights representing vertical lines, find two lines that form a container with the most water.",
    difficulty: "Medium",
    functionName: "maxArea",
    examples: [
      { example: "Input: [1, 8, 6, 2, 5, 4, 8, 3, 7]\nOutput: 49" },
      { example: "Input: [1, 1]\nOutput: 1" },
    ],
    starterCode: {
      javascript: "function maxArea(height) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[1, 8, 6, 2, 5, 4, 8, 3, 7]", output: "49" },
      { input: "[1, 1]", output: "1" },
    ],
    hint: "Use two pointers from both ends and move the shorter one inward."
  },
  {
    title: "Longest Palindromic Substring",
    description: "Given a string, return the longest palindromic substring.",
    difficulty: "Medium",
    functionName: "longestPalindrome",
    examples: [
      { example: "Input: 'babad'\nOutput: 'bab'" },
      { example: "Input: 'cbbd'\nOutput: 'bb'" },
    ],
    starterCode: {
      javascript: "function longestPalindrome(s) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "'babad'", output: "'bab'" },
      { input: "'cbbd'", output: "'bb'" },
    ],
    hint: "Expand around the center for each character."
  },
  {
    title: "Kth Largest Element in an Array",
    description: "Find the kth largest element in an unsorted array.",
    difficulty: "Medium",
    functionName: "findKthLargest",
    examples: [
      { example: "Input: [3, 2, 1, 5, 6, 4], k = 2\nOutput: 5" },
      { example: "Input: [3, 2, 3, 1, 2, 4, 5, 5, 6], k = 4\nOutput: 4" },
    ],
    starterCode: {
      javascript: "function findKthLargest(nums, k) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[3, 2, 1, 5, 6, 4], 2", output: "5" },
      { input: "[3, 2, 3, 1, 2, 4, 5, 5, 6], 4", output: "4" },
    ],
    hint: "Use a min-heap or quickselect algorithm."
  },
  {
    title: "Search in Rotated Sorted Array",
    description: "Search for a target value in a rotated sorted array and return its index, or -1 if not found.",
    difficulty: "Medium",
    functionName: "searchRotated",
    examples: [
      { example: "Input: [4, 5, 6, 7, 0, 1, 2], target = 0\nOutput: 4" },
      { example: "Input: [4, 5, 6, 7, 0, 1, 2], target = 3\nOutput: -1" },
    ],
    starterCode: {
      javascript: "function searchRotated(nums, target) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[4, 5, 6, 7, 0, 1, 2], 0", output: "4" },
      { input: "[4, 5, 6, 7, 0, 1, 2], 3", output: "-1" },
    ],
    hint: "Modify binary search to handle the rotation point."
  },
  {
    title: "Generate Parentheses",
    description: "Given n pairs of parentheses, generate all valid combinations.",
    difficulty: "Medium",
    functionName: "generateParenthesis",
    examples: [
      { example: "Input: 3\nOutput: ['((()))', '(()())', '(())()', '()(())', '()()()']" },
      { example: "Input: 1\nOutput: ['()']" },
    ],
    starterCode: {
      javascript: "function generateParenthesis(n) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "3", output: "['((()))', '(()())', '(())()', '()(())', '()()()']" },
      { input: "1", output: "['()']" },
    ],
    hint: "Use backtracking with counters for open and close parentheses."
  },
  {
    title: "Course Schedule",
    description: "Given a number of courses and prerequisites as pairs, determine if you can finish all courses.",
    difficulty: "Medium",
    functionName: "canFinish",
    examples: [
      { example: "Input: numCourses = 2, prerequisites = [[1, 0]]\nOutput: true" },
      { example: "Input: numCourses = 2, prerequisites = [[1, 0], [0, 1]]\nOutput: false" },
    ],
    starterCode: {
      javascript: "function canFinish(numCourses, prerequisites) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "2, [[1, 0]]", output: "true" },
      { input: "2, [[1, 0], [0, 1]]", output: "false" },
    ],
    hint: "Detect cycles in a directed graph using DFS or topological sort."
  },
  {
    title: "Add Two Numbers",
    description: "Add two numbers represented as linked lists (digits in reverse order) and return the sum as a linked list.",
    difficulty: "Medium",
    functionName: "addTwoNumbers",
    examples: [
      { example: "Input: 2->4->3, 5->6->4\nOutput: 7->0->8" },
      { example: "Input: 0, 0\nOutput: 0" },
    ],
    starterCode: {
      javascript: "function addTwoNumbers(l1, l2) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[2, 4, 3], [5, 6, 4]", output: "[7, 0, 8]" },
      { input: "[0], [0]", output: "[0]" },
    ],
    hint: "Handle carry-over while iterating through both lists."
  },
  {
    title: "Minimum Path Sum",
    description: "Given a m x n grid filled with non-negative numbers, find the minimum path sum from top-left to bottom-right.",
    difficulty: "Medium",
    functionName: "minPathSum",
    examples: [
      { example: "Input: [[1, 3, 1], [1, 5, 1], [4, 2, 1]]\nOutput: 7" },
      { example: "Input: [[1, 2], [1, 1]]\nOutput: 3" },
    ],
    starterCode: {
      javascript: "function minPathSum(grid) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[[1, 3, 1], [1, 5, 1], [4, 2, 1]]", output: "7" },
      { input: "[[1, 2], [1, 1]]", output: "3" },
    ],
    hint: "Use dynamic programming to build the minimum path."
  },
  {
    title: "Subarray Sum Equals K",
    description: "Given an array of integers and an integer k, return the total number of continuous subarrays whose sum equals k.",
    difficulty: "Medium",
    functionName: "subarraySum",
    examples: [
      { example: "Input: [1, 1, 1], k = 2\nOutput: 2" },
      { example: "Input: [1, 2, 3], k = 3\nOutput: 2" },
    ],
    starterCode: {
      javascript: "function subarraySum(nums, k) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[1, 1, 1], 2", output: "2" },
      { input: "[1, 2, 3], 3", output: "2" },
    ],
    hint: "Use a hash map to store cumulative sums."
  },
  {
    title: "Set Matrix Zeroes",
    description: "Given an m x n matrix, if an element is 0, set its entire row and column to 0 in-place.",
    difficulty: "Medium",
    functionName: "setZeroes",
    examples: [
      { example: "Input: [[1, 1, 1], [1, 0, 1], [1, 1, 1]]\nOutput: [[1, 0, 1], [0, 0, 0], [1, 0, 1]]" },
      { example: "Input: [[0, 1]]\nOutput: [[0, 0]]" },
    ],
    starterCode: {
      javascript: "function setZeroes(matrix) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[[1, 1, 1], [1, 0, 1], [1, 1, 1]]", output: "[[1, 0, 1], [0, 0, 0], [1, 0, 1]]" },
      { input: "[[0, 1]]", output: "[[0, 0]]" },
    ],
    hint: "Use the first row and column as markers."
  },
  {
    title: "Spiral Matrix",
    description: "Given an m x n matrix, return all elements in spiral order.",
    difficulty: "Medium",
    functionName: "spiralOrder",
    examples: [
      { example: "Input: [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nOutput: [1, 2, 3, 6, 9, 8, 7, 4, 5]" },
      { example: "Input: [[1, 2], [3, 4]]\nOutput: [1, 2, 4, 3]" },
    ],
    starterCode: {
      javascript: "function spiralOrder(matrix) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[[1, 2, 3], [4, 5, 6], [7, 8, 9]]", output: "[1, 2, 3, 6, 9, 8, 7, 4, 5]" },
      { input: "[[1, 2], [3, 4]]", output: "[1, 2, 4, 3]" },
    ],
    hint: "Use four pointers to track boundaries."
  },
  {
    title: "Combination Sum",
    description: "Given an array of distinct integers and a target, return all unique combinations where the numbers sum to the target.",
    difficulty: "Medium",
    functionName: "combinationSum",
    examples: [
      { example: "Input: [2, 3, 6, 7], target = 7\nOutput: [[2, 2, 3], [7]]" },
      { example: "Input: [2, 3, 5], target = 8\nOutput: [[2, 2, 2, 2], [2, 3, 3], [3, 5]]" },
    ],
    starterCode: {
      javascript: "function combinationSum(candidates, target) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[2, 3, 6, 7], 7", output: "[[2, 2, 3], [7]]" },
      { input: "[2, 3, 5], 8", output: "[[2, 2, 2, 2], [2, 3, 3], [3, 5]]" },
    ],
    hint: "Use backtracking to explore all possibilities."
  },
  {
    title: "Jump Game",
    description: "Given an array of non-negative integers representing max jump lengths, determine if you can reach the last index.",
    difficulty: "Medium",
    functionName: "canJump",
    examples: [
      { example: "Input: [2, 3, 1, 1, 4]\nOutput: true" },
      { example: "Input: [3, 2, 1, 0, 4]\nOutput: false" },
    ],
    starterCode: {
      javascript: "function canJump(nums) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[2, 3, 1, 1, 4]", output: "true" },
      { input: "[3, 2, 1, 0, 4]", output: "false" },
    ],
    hint: "Track the maximum reachable index."
  },
  {
    title: "Unique Paths",
    description: "A robot moves in a m x n grid from top-left to bottom-right (only right or down). How many unique paths are there?",
    difficulty: "Medium",
    functionName: "uniquePaths",
    examples: [
      { example: "Input: m = 3, n = 7\nOutput: 28" },
      { example: "Input: m = 3, n = 2\nOutput: 3" },
    ],
    starterCode: {
      javascript: "function uniquePaths(m, n) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "3, 7", output: "28" },
      { input: "3, 2", output: "3" },
    ],
    hint: "Use dynamic programming or combinatorial math."
  },
  {
    title: "Sort Colors",
    description: "Given an array with 0s, 1s, and 2s, sort them in-place (Dutch National Flag problem).",
    difficulty: "Medium",
    functionName: "sortColors",
    examples: [
      { example: "Input: [2, 0, 2, 1, 1, 0]\nOutput: [0, 0, 1, 1, 2, 2]" },
      { example: "Input: [2, 0, 1]\nOutput: [0, 1, 2]" },
    ],
    starterCode: {
      javascript: "function sortColors(nums) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[2, 0, 2, 1, 1, 0]", output: "[0, 0, 1, 1, 2, 2]" },
      { input: "[2, 0, 1]", output: "[0, 1, 2]" },
    ],
    hint: "Use three pointers (low, mid, high) to partition."
  },
  {
    title: "Permutations",
    description: "Given an array of distinct integers, return all possible permutations.",
    difficulty: "Medium",
    functionName: "permute",
    examples: [
      { example: "Input: [1, 2, 3]\nOutput: [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]" },
      { example: "Input: [0, 1]\nOutput: [[0, 1], [1, 0]]" },
    ],
    starterCode: {
      javascript: "function permute(nums) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[1, 2, 3]", output: "[[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]" },
      { input: "[0, 1]", output: "[[0, 1], [1, 0]]" },
    ],
    hint: "Use backtracking to swap elements."
  },
  {
    title: "Rotate Array",
    description: "Rotate an array to the right by k steps.",
    difficulty: "Medium",
    functionName: "rotate",
    examples: [
      { example: "Input: [1, 2, 3, 4, 5], k = 2\nOutput: [4, 5, 1, 2, 3]" },
      { example: "Input: [-1, -100, 3, 99], k = 2\nOutput: [3, 99, -1, -100]" },
    ],
    starterCode: {
      javascript: "function rotate(nums, k) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[1, 2, 3, 4, 5], 2", output: "[4, 5, 1, 2, 3]" },
      { input: "[-1, -100, 3, 99], 2", output: "[3, 99, -1, -100]" },
    ],
    hint: "Consider reversing the array in parts."
  },
  {
    title: "Top K Frequent Elements",
    description: "Given an array of integers, return the k most frequent elements.",
    difficulty: "Medium",
    functionName: "topKFrequent",
    examples: [
      { example: "Input: [1, 1, 1, 2, 2, 3], k = 2\nOutput: [1, 2]" },
      { example: "Input: [1], k = 1\nOutput: [1]" },
    ],
    starterCode: {
      javascript: "function topKFrequent(nums, k) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[1, 1, 1, 2, 2, 3], 2", output: "[1, 2]" },
      { input: "[1], 1", output: "[1]" },
    ],
    hint: "Use a hash map to count frequencies and sort by frequency."
  },
  {
    title: "LRU Cache",
    description: "Design a Least Recently Used (LRU) cache with get and put operations in O(1) time complexity.",
    difficulty: "Medium",
    functionName: "LRUCache",
    examples: [
      { example: "Input: capacity = 2, operations = ['put(1,1)', 'put(2,2)', 'get(1)', 'put(3,3)', 'get(2)']\nOutput: [null, null, 1, null, -1]" },
      { example: "Input: capacity = 1, operations = ['put(1,1)', 'put(2,2)', 'get(1)']\nOutput: [null, null, -1]" },
    ],
    starterCode: {
      javascript: "class LRUCache {\n  constructor(capacity) {\n    // Your code here\n  }\n  get(key) {\n    // Your code here\n  }\n  put(key, value) {\n    // Your code here\n  }\n}",
    },
    testCases: [
      { input: "capacity = 2, ['put(1,1)', 'put(2,2)', 'get(1)', 'put(3,3)', 'get(2)']", output: "[null, null, 1, null, -1]" },
      { input: "capacity = 1, ['put(1,1)', 'put(2,2)', 'get(1)']", output: "[null, null, -1]" },
    ],
    hint: "Use a doubly linked list and hash map for O(1) operations."
  },

  // HARD QUESTIONS
  {
    title: "Median of Two Sorted Arrays",
    description: "Given two sorted arrays, find the median of the combined sorted array.",
    difficulty: "Hard",
    functionName: "findMedianSortedArrays",
    examples: [
      { example: "Input: [1, 3], [2]\nOutput: 2.0" },
      { example: "Input: [1, 2], [3, 4]\nOutput: 2.5" },
    ],
    starterCode: {
      javascript: "function findMedianSortedArrays(nums1, nums2) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[1, 3], [2]", output: "2.0" },
      { input: "[1, 2], [3, 4]", output: "2.5" },
    ],
    hint: "Use binary search to partition the arrays."
  },
  {
    title: "Trapping Rain Water",
    description: "Given an array of heights representing bars, calculate how much water can be trapped between them after raining.",
    difficulty: "Hard",
    functionName: "trap",
    examples: [
      { example: "Input: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]\nOutput: 6" },
      { example: "Input: [4, 2, 0, 3, 2, 5]\nOutput: 9" },
    ],
    starterCode: {
      javascript: "function trap(height) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]", output: "6" },
      { input: "[4, 2, 0, 3, 2, 5]", output: "9" },
    ],
    hint: "Use two pointers or precompute max left and right heights."
  },
  {
    title: "Word Ladder",
    description: "Given a start word, end word, and a word list, find the shortest transformation sequence length from start to end by changing one letter at a time.",
    difficulty: "Hard",
    functionName: "ladderLength",
    examples: [
      { example: "Input: 'hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log', 'cog']\nOutput: 5" },
      { example: "Input: 'hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log']\nOutput: 0" },
    ],
    starterCode: {
      javascript: "function ladderLength(beginWord, endWord, wordList) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "'hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log', 'cog']", output: "5" },
      { input: "'hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log']", output: "0" },
    ],
    hint: "Use BFS to find the shortest path."
  },
  {
    title: "Regular Expression Matching",
    description: "Implement regular expression matching with support for '.' (any character) and '*' (zero or more of the previous character).",
    difficulty: "Hard",
    functionName: "isMatch",
    examples: [
      { example: "Input: 'aa', 'a*'\nOutput: true" },
      { example: "Input: 'ab', '.*'\nOutput: true" },
    ],
    starterCode: {
      javascript: "function isMatch(s, p) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "'aa', 'a*'", output: "true" },
      { input: "'ab', '.*'", output: "true" },
      { input: "'mississippi', 'mis*is*ip*.'", output: "true" },
    ],
    hint: "Use dynamic programming with a 2D table."
  },
  {
    title: "Sudoku Solver",
    description: "Write a function to solve a 9x9 Sudoku puzzle by filling the empty cells (represented by '.').",
    difficulty: "Hard",
    functionName: "solveSudoku",
    examples: [
      { example: "Input: [['5','3','.','.','7','.','.','.','.'], ...]\nOutput: Solved board" },
      { example: "Input: [['8','.','.','.','.','.','.','.','.'], ...]\nOutput: Solved board" },
    ],
    starterCode: {
      javascript: "function solveSudoku(board) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[['5','3','.','.','7','.','.','.','.'],['6','.','.','1','9','5','.','.','.'],['.','9','8','.','.','.','.','6','.'],['8','.','.','.','6','.','.','.','3'],['4','.','.','8','.','3','.','.','1'],['7','.','.','.','2','.','.','.','6'],['.','6','.','.','.','.','2','8','.'],['.','.','.','4','1','9','.','.','5'],['.','.','.','.','8','.','.','7','9']]", output: "Solved board" },
    ],
    hint: "Use backtracking to try numbers 1-9 and check validity."
  },
  {
    title: "Longest Valid Parentheses",
    description: "Given a string containing only '(' and ')', find the length of the longest valid parentheses substring.",
    difficulty: "Hard",
    functionName: "longestValidParentheses",
    examples: [
      { example: "Input: '(()'\nOutput: 2" },
      { example: "Input: ')()())'\nOutput: 4" },
    ],
    starterCode: {
      javascript: "function longestValidParentheses(s) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "'(()'", output: "2" },
      { input: "')()())'", output: "4" },
      { input: "'()(()'", output: "2" },
    ],
    hint: "Use a stack or two-pass approach to track valid lengths."
  },
  {
    title: "N-Queens",
    description: "Solve the N-Queens puzzle by placing n queens on an n x n chessboard such that no two queens attack each other.",
    difficulty: "Hard",
    functionName: "solveNQueens",
    examples: [
      { example: "Input: 4\nOutput: [['.Q..', '...Q', 'Q...', '..Q.'], ['..Q.', 'Q...', '...Q', '.Q..']]" },
      { example: "Input: 1\nOutput: [['Q']]" },
    ],
    starterCode: {
      javascript: "function solveNQueens(n) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "4", output: "[['.Q..', '...Q', 'Q...', '..Q.'], ['..Q.', 'Q...', '...Q', '.Q..']]" },
      { input: "1", output: "[['Q']]" },
    ],
    hint: "Use backtracking with row-by-row placement."
  },
  {
    title: "First Missing Positive",
    description: "Given an unsorted integer array, find the smallest missing positive integer.",
    difficulty: "Hard",
    functionName: "firstMissingPositive",
    examples: [
      { example: "Input: [1, 2, 0]\nOutput: 3" },
      { example: "Input: [3, 4, -1, 1]\nOutput: 2" },
    ],
    starterCode: {
      javascript: "function firstMissingPositive(nums) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[1, 2, 0]", output: "3" },
      { input: "[3, 4, -1, 1]", output: "2" },
      { input: "[7, 8, 9, 11, 12]", output: "1" },
    ],
    hint: "Use the array itself as a hash table."
  },
  {
    title: "Wildcard Matching",
    description: "Implement wildcard pattern matching with '?' (any single character) and '*' (any sequence of characters).",
    difficulty: "Hard",
    functionName: "isMatchWildcard",
    examples: [
      { example: "Input: 'aa', 'a*'\nOutput: true" },
      { example: "Input: 'cb', '?a'\nOutput: false" },
    ],
    starterCode: {
      javascript: "function isMatchWildcard(s, p) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "'aa', 'a*'", output: "true" },
      { input: "'cb', '?a'", output: "false" },
      { input: "'adceb', '*a*b'", output: "true" },
    ],
    hint: "Use dynamic programming or two-pointer approach."
  },
  {
    title: "Maximal Rectangle",
    description: "Given a 2D binary matrix filled with 0s and 1s, find the largest rectangle containing only 1s and return its area.",
    difficulty: "Hard",
    functionName: "maximalRectangle",
    examples: [
      { example: "Input: [['1','0','1','0','0'],['1','0','1','1','1'],['1','1','1','1','1'],['1','0','0','1','0']]\nOutput: 6" },
      { example: "Input: [['0']]\nOutput: 0" },
    ],
    starterCode: {
      javascript: "function maximalRectangle(matrix) {\n  // Your code here\n}",
    },
    testCases: [
      { input: "[['1','0','1','0','0'],['1','0','1','1','1'],['1','1','1','1','1'],['1','0','0','1','0']]", output: "6" },
      { input: "[['0']]", output: "0" },
    ],
    hint: "Convert to histogram problem for each row."
  },

  // MORE EASY/MEDIUM QUESTIONS TO REACH 20
  
 
];


  // export const CodeChallengeData = [
  //   {
  //     title: "Binary Search",
  //     description: "Implement a binary search algorithm to find the index of a target value in a sorted array.",
  //     difficulty: "Medium",
  //     examples: "Input: [1, 2, 3, 4, 5], target = 4\nOutput: 3",
  //     functionName: "binarySearch",
  //     starterCode: {
  //       javascript: "function binarySearch(arr, target) {\n  // Your code here\n}",
  //       typescript: "function binarySearch(arr: number[], target: number): number {\n  // Your code here\n}",
  //       python: "def binarySearch(arr, target):\n    # Your code here\n",
  //       java: "import java.util.Scanner;\n\npublic class Solution {\n    public int search(int[] nums, int target) {\n        // Your code here\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String numsStr = scanner.nextLine();\n        int target = scanner.nextInt();\n        int[] nums = java.util.Arrays.stream(numsStr.replaceAll(\"[\\\\[\\\\]]\", \"\").split(\",\")).mapToInt(Integer::parseInt).toArray();\n        Solution solution = new Solution();\n        System.out.println(solution.search(nums, target));\n    }\n}",
  //       csharp: "public class Solution {\n    public int BinarySearch(int[] arr, int target) {\n        // Your code here\n        return -1;\n    }\n}",
  //       php: "<?php\nfunction binarySearch($arr, $target) {\n    // Your code here\n    return -1;\n}\n?>",
  //     },
      
  //     testCases: [
  //       { input: "[1, 2, 3, 4, 5], 4", output: "3" },
  //       { input: "[1, 3, 5, 7, 9], 5", output: "2" },
  //       { input: "[1, 2, 3], 6", output: "-1" },
  //     ],
  //   },
  // ];
  // export const CodeChallengeData = [
 
  //   {
  //     "title": "Reverse a String",
  //     "description": "Write a function that takes a string as input and returns the string reversed.",
  //     "difficulty": "Easy",
  //     "functionName": "reverseString",
  //     "examples": "Input: 'hello'\nOutput: 'olleh'",
  //     "starterCode": "function reverseString(str) {\n  // Your code here\n}",
  //     "testCases": [
  //       { "input": "'hello'", "output": "'olleh'" },
  //       { "input": "'world'", "output": "'dlrow'" }
  //     ]
  //   },
  //   {
  //     "title": "Two Sum",
  //     "description": "Given an array of integers and a target sum, return the indices of the two numbers that add up to the target.",
  //     "difficulty": "Easy",
  //     "functionName": "twoSum",
  //     "examples": "Input: [2, 7, 11, 15], target = 9\nOutput: [0, 1]",
  //     "starterCode": "function twoSum(nums, target) {\n  // Your code here\n}",
  //     "testCases": [
  //       { "input": "[2, 7, 11, 15], 9", "output": "[0, 1]" },
  //       { "input": "[3, 2, 4], 6", "output": "[1, 2]" }
  //     ]
  //   },
    // {
    //   "title": "Palindrome Check",
    //   "description": "Write a function to check if a given string is a palindrome.",
    //   "difficulty": "Easy",
    //   "functionName": "isPalindrome",
    //   "examples": "Input: 'racecar'\nOutput: true",
    //   "starterCode": "function isPalindrome(str) {\n  // Your code here\n}",
    //   "testCases": [
    //     { "input": "'racecar'", "output": "true" },
    //     { "input": "'hello'", "output": "false" }
    //   ]
    // },
    // {
    //   "title": "FizzBuzz",
    //   "description": "Write a program that prints the numbers from 1 to 100. But for multiples of 3, print 'Fizz' instead of the number, and for multiples of 5, print 'Buzz'. For numbers that are multiples of both 3 and 5, print 'FizzBuzz'.",
    //   "difficulty": "Easy",
    //   "functionName": "isPalindrome",
    //   "examples": "Input: 15\nOutput: ['1', '2', 'Fizz', '4', 'Buzz', 'Fizz', '7', '8', 'Fizz', 'Buzz', '11', 'Fizz', '13', '14', 'FizzBuzz']",
    //   "starterCode": "function fizzBuzz(n) {\n  // Your code here\n}",
    //   "testCases": [
    //     { "input": "15", "output": "['1', '2', 'Fizz', '4', 'Buzz', 'Fizz', '7', '8', 'Fizz', 'Buzz', '11', 'Fizz', '13', '14', 'FizzBuzz']" },
    //     { "input": "5", "output": "['1', '2', 'Fizz', '4', 'Buzz']" }
    //   ]
    // },
    // {
    //   "title": "Linked List Cycle",
    //   "description": "Given a linked list, determine if it has a cycle in it.",
    //   "difficulty": "Medium",
    //   "functionName": "isPalindrome",
    //   "examples": "Input: head = [3, 2, 0, -4], pos = 1\nOutput: true",
    //   "starterCode": "function hasCycle(head) {\n  // Your code here\n}",
    //   "testCases": [
    //     { "input": "[3, 2, 0, -4], 1", "output": "true" },
    //     { "input": "[1, 2], 0", "output": "false" }
    //   ]
    // },
    // {
    //   "title": "Binary Search",
    //   "description": "Implement a binary search algorithm to find the index of a target value in a sorted array.",
    //   "difficulty": "Medium",
    //   "functionName": "binarySearch",
    //   "examples": "Input: [1, 2, 3, 4, 5], target = 4\nOutput: 3",
    //   "starterCode": "function binarySearch(nums, target) {\n  // Your code here\n}",
    //   "testCases": [
    //     { "input": "[1, 2, 3, 4, 5], 4", "output": "3" },
    //     { "input": "[1, 3, 5, 7, 9], 5", "output": "2" },
    //     { "input": "[1, 2, 3, 4, 5], 6", "output": "-1" }
    //   ]
    // },
    // {
    //   "title": "Merge Two Sorted Lists",
    //   "description": "Merge two sorted linked lists and return it as a new sorted list.",
    //   "difficulty": "Medium",
    //   "functionName": "Binary",
    //   "examples": "Input: l1 = [1, 2, 4], l2 = [1, 3, 4]\nOutput: [1, 1, 2, 3, 4, 4]",
    //   "starterCode": "function mergeTwoLists(l1, l2) {\n  // Your code here\n}",
    //   "testCases": [
    //     { "input": "[1, 2, 4], [1, 3, 4]", "output": "[1, 1, 2, 3, 4, 4]" },
    //     { "input": "[], [0]", "output": "[0]" }
    //   ]
    // },
    // {
    //   "title": "Longest Substring Without Repeating Characters",
    //   "description": "Given a string, find the length of the longest substring without repeating characters.",
    //   "difficulty": "Medium",
    //   "functionName": "Longest",
    //   "examples": "Input: 'abcabcbb'\nOutput: 3",
    //   "starterCode": "function lengthOfLongestSubstring(s) {\n  // Your code here\n}",
    //   "testCases": [
    //     { "input": "'abcabcbb'", "output": "3" },
    //     { "input": "'bbbbb'", "output": "1" }
    //   ]
    // },
    // {
    //   "title": "Valid Parentheses",
    //   "description": "Given a string containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
    //   "difficulty": "Easy",
    //   "functionName": "Parentheses",
    //   "examples": "Input: '()[]{}'\nOutput: true",
    //   "starterCode": "function isValid(s) {\n  // Your code here\n}",
    //   "testCases": [
    //     { "input": "'()[]{}'", "output": "true" },
    //     { "input": "'(]'", "output": "false" }
    //   ]
    // },
    // {
    //   "title": "Maximum Subarray",
    //   "description": "Given an integer array, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.",
    //   "difficulty": "Medium",
    //   "functionName": "Subarray",
    //   "examples": "Input: [-2, 1, -3, 4, -1, 2, 1, -5, 4]\nOutput: 6",
    //   "starterCode": "function maxSubArray(nums) {\n  // Your code here\n}",
    //   "testCases": [
    //     { "input": "[-2, 1, -3, 4, -1, 2, 1, -5, 4]", "output": "6" },
    //     { "input": "[1]", "output": "1" }
    //   ]
    // }
  //]