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
    views: 5000,
  },
  {
    icon: '/icons/tech/css.svg',
    category: 'CSS',
    title: "CSS",
    questions: 95,
    likes: 130,
    description: "Practice CSS interview questions tailored to your skill level.",
    views:2500
  },
  {
    icon: '/icons/tech/javascript.svg',
    category: 'Javascript',
    title: "JavaScript",
    questions: 200,
    likes: 300,
    description: "Learn JavaScript concepts with practical examples.",
    views:2345
  },
  {
    icon: '/icons/tech/react.svg',
    category: 'React',
    title: "React",
    questions: 180,
    likes: 250,
    description: "Ace React interviews with hands-on practice questions.",
    views:500
  },
  {
    icon: '/icons/tech/java.svg',
    category: 'Java',
    title: "Java",
    questions: 180,
    likes: 250,
    description: "Ace Java interviews with hands-on practice questions.",
    views:200
  },
  {
    icon: '/icons/tech/nextjs.svg',
    category: 'Next',
    title: "Next.js",
    questions: 180,
    likes: 250,
    description: "Ace Next.Js interviews with hands-on practice questions.",
    views:2300
  },
  {
    icon: '/icons/tech/node.svg',
    category: 'Node',
    title: "Next.js",
    questions: 180,
    likes: 250,
    description: "Ace Next.Js interviews with hands-on practice questions.",
    views:2500
  },
  {
    icon: '/icons/tech/node.svg',
    category: 'git',
    title: "Next.js",
    questions: 180,
    likes: 250,
    description: "Ace Next.Js interviews with hands-on practice questions.",
    views:400
  },
  {
    icon: '/icons/tech/data-analytics.svg',
    category: 'Data Analytics',
    title: "Data Analytics",
    questions: 180,
    likes: 250,
    description: "Ace Data Analytics interviews with hands-on practice questions.",
    views:2345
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
    views: 5000
  },
  {
    icon: "/icons/profession/sharepoint.svg",
    category: "sp",
    title: "Sharepoint Developer",
    questions: 60,
    likes: 190,
    description: "Expert in creating and managing SharePoint solutions.",
    views:2045
  },
  {
    icon: "/icons/profession/mulesoft.svg",
    category: "mulesoft",
    title: "Mulesoft Developer",
    questions: 60,
    likes: 210,
    description: "Specialist in building integrations with MuleSoft.",
    views:678
  },
  {
    icon: "/icons/profession/backend.svg",
    category: "backend",
    title: "Backend Developer",
    questions: 0,
    likes: 0,
    description: "Focuses on server-side logic, databases, and APIs.",
    views:2678
  },
  {
    icon: "/icons/profession/fullstack.svg",
    category: "fullstack",
    title: "Full-Stack Developer",
    questions: 0,
    likes: 0,
    description: "Handles both frontend and backend development tasks.",
    views: 234
  },
  {
    icon: "/icons/profession/devops.svg",
    category: "devops",
    title: "DevOps Engineer",
    questions: 0,
    likes: 0,
    description: "Automates deployment and manages infrastructure for scalable applications.",
    views:2056
  },
  {
    icon: "/icons/profession/software.svg",
    category: "software",
    title: "Software Engineer",
    questions: 0,
    likes: 0,
    description: "Designs and develops software applications across the development lifecycle.",
    views:200
  },
  {
    icon: "/icons/profession/data.svg",
    category: "datascience",
    title: "Data Scientist",
    questions: 45,
    likes: 220,
    description: "Analyzes complex data to provide actionable insights using machine learning.",
    views:204
  },
  {
    icon: "/icons/profession/cloud.svg",
    category: "cloud",
    title: "Cloud Engineer",
    questions: 0,
    likes: 0,
    description: "Manages cloud infrastructure and services for scalability and reliability.",
    views:0
  },
  {
    icon: "/icons/profession/mobile.svg",
    category: "mobile",
    title: "Mobile Developer",
    questions: 0,
    likes: 0,
    description: "Develops applications for iOS and Android platforms.",
    views:2
  },
  {
    icon: "/icons/profession/uiux.svg",
    category: "uiux",
    title: "UI/UX Designer",
    questions: 0,
    likes: 0,
    description: "Designs user interfaces and experiences for optimal usability.",
    views:20
  },
  {
    icon: "/icons/profession/cybersecurity.svg",
    category: "cybersecurity",
    title: "Cybersecurity Specialist",
    questions: 0,
    likes: 0,
    description: "Protects systems and networks from cyber threats.",
    views:12
  },
  {
    icon: '/icons/profession/data-analytics.svg',
    category: 'Data Analytics',
    title: "Data Analytics",
    questions: 0,
    likes: 0,
    description: "Ace Data Analytics interviews with hands-on practice questions.",
    views:23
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
    id: "reverse-string",
    title: "Reverse a String",
    description: "Write a function that takes a string as input and returns the string reversed.",
    difficulty: "Easy",
    category: "String Manipulation",
    tags: ["strings", "arrays", "basics"],
    companies: ["Google", "Amazon", "Facebook"],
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
    hints: [
      "Think about how you can access characters in a string.",
      "You can convert the string to an array using split(), then use array methods.",
      "The reverse() method works on arrays. Don't forget to join() the result back into a string.",
      "Alternative: Use a loop to build the reversed string from end to start."
    ]
  },
  {
    id: "two-sum",
    title: "Two Sum",
    description: "Given an array of integers and a target sum, return the indices of the two numbers that add up to the target.",
    difficulty: "Easy",
    category: "Arrays & Hashing",
    tags: ["arrays", "hash-map", "two-pointers"],
    companies: ["Amazon", "Google", "Microsoft", "Apple"],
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
    hints: [
      "The brute force approach is to check every pair of numbers. What's the time complexity?",
      "For each number, you need to find its complement (target - current number).",
      "A hash map can store numbers you've seen and allow O(1) lookup.",
      "Store each number with its index as you iterate. Check if (target - current) exists in the map."
    ]
  },
  {
    id: "palindrome-check",
    title: "Palindrome Check",
    description: "Determine if a given string is a palindrome (reads the same forward and backward).",
    difficulty: "Easy",
    category: "String Manipulation",
    tags: ["strings", "two-pointers"],
    companies: ["Facebook", "Amazon"],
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
    hints: [
      "A palindrome reads the same forwards and backwards.",
      "You can reverse the string and compare it with the original.",
      "More efficient: Use two pointers, one at the start and one at the end.",
      "Move the pointers towards the center, comparing characters at each step."
    ]
  },
  {
    id: "fizz-buzz",
    title: "FizzBuzz",
    description: "Given an integer n, return a string array where each element i (1 <= i <= n) is 'FizzBuzz' if i is divisible by 3 and 5, 'Fizz' if divisible by 3, 'Buzz' if divisible by 5, or the number itself as a string.",
    difficulty: "Easy",
    category: "Math & Logic",
    tags: ["math", "conditions", "basics"],
    companies: ["Various (Common Interview)"],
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
    hints: [
      "Loop from 1 to n and build the result array.",
      "The modulo operator (%) returns the remainder of division. n % 3 === 0 means divisible by 3.",
      "Check divisibility by 15 (3 and 5) first, before checking 3 or 5 individually.",
      "Use if-else statements or a more elegant approach with string concatenation."
    ]
  },
  {
    id: "find-maximum",
    title: "Find Maximum",
    description: "Find the maximum value in an array of integers.",
    difficulty: "Easy",
    category: "Arrays",
    tags: ["arrays", "iteration", "basics"],
    companies: ["Various"],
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
    hints: [
      "You need to track the largest number seen so far.",
      "Initialize a variable with the first element or negative infinity.",
      "Loop through each element and update your max variable if you find a larger number.",
      "JavaScript has Math.max() that can work with arrays: Math.max(...arr)"
    ]
  },
  {
    id: "factorial",
    title: "Factorial",
    description: "Write a function to compute the factorial of a non-negative integer n.",
    difficulty: "Easy",
    category: "Math & Recursion",
    tags: ["math", "recursion", "loops"],
    companies: ["Various"],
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
    hints: [
      "Factorial of n is n! = n × (n-1) × (n-2) × ... × 1",
      "Remember that 0! = 1 by definition (base case).",
      "You can solve this with iteration using a loop.",
      "Or use recursion: factorial(n) = n * factorial(n-1), with base case factorial(0) = 1"
    ]
  },
  {
    id: "fibonacci-number",
    title: "Fibonacci Number",
    description: "Given a number n, return the nth Fibonacci number (starting with 0 as the 0th number).",
    difficulty: "Easy",
    category: "Dynamic Programming",
    tags: ["dynamic-programming", "recursion", "math"],
    companies: ["Amazon", "Microsoft"],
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
    hints: [
      "Fibonacci sequence: 0, 1, 1, 2, 3, 5, 8, 13... Each number is the sum of the previous two.",
      "Base cases: fib(0) = 0, fib(1) = 1",
      "Avoid recursion without memoization - it recalculates values many times (O(2^n) time).",
      "Use iteration with two variables to track the last two numbers, or use memoization/DP."
    ]
  },
  {
    id: "remove-duplicates",
    title: "Remove Duplicates from Sorted Array",
    description: "Given a sorted array, remove duplicates in-place and return the new length.",
    difficulty: "Easy",
    category: "Arrays & Two Pointers",
    tags: ["arrays", "two-pointers", "in-place"],
    companies: ["Facebook", "Bloomberg"],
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
    hints: [
      "The array is already sorted, so duplicates are adjacent.",
      "Use two pointers: one for reading, one for writing unique elements.",
      "Keep a slow pointer at the position where the next unique element should go.",
      "Fast pointer scans the array. When it finds a new unique value, copy it to slow pointer position and increment slow."
    ]
  },
  {
    id: "count-primes",
    title: "Count Primes",
    description: "Count the number of prime numbers less than a given number n.",
    difficulty: "Easy",
    category: "Math & Algorithms",
    tags: ["math", "sieve", "optimization"],
    companies: ["Amazon"],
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
    hints: [
      "Brute force: Check each number to see if it's prime. This is slow for large n.",
      "A prime number is only divisible by 1 and itself.",
      "Sieve of Eratosthenes: Mark all multiples of each prime as composite.",
      "Create boolean array, iterate from 2 to sqrt(n), mark multiples of each prime as false."
    ]
  },
  {
    id: "reverse-linked-list",
    title: "Reverse Linked List",
    description: "Reverse a singly linked list and return the new head.",
    difficulty: "Easy",
    category: "Linked Lists",
    tags: ["linked-list", "pointers", "iteration"],
    companies: ["Amazon", "Microsoft", "Apple", "Google"],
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
    hints: [
      "You need to reverse the direction of all the pointers.",
      "Iterative approach: Use three pointers (previous, current, next).",
      "For each node: save next, point current to previous, move pointers forward.",
      "Recursive approach: Reverse the rest of the list first, then attach current node at the end."
    ]
  },
  {
    id: "climbing-stairs",
    title: "Climbing Stairs",
    description: "You can climb 1 or 2 steps at a time. Return the number of distinct ways to climb n stairs.",
    difficulty: "Easy",
    category: "Dynamic Programming",
    tags: ["dynamic-programming", "fibonacci", "recursion"],
    companies: ["Amazon", "Adobe"],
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
    hints: [
      "To reach step n, you must come from either step n-1 or step n-2.",
      "This means: ways(n) = ways(n-1) + ways(n-2). Recognize the pattern?",
      "It's the Fibonacci sequence! Base cases: ways(1) = 1, ways(2) = 2",
      "Use iteration with two variables instead of recursion to avoid recomputation."
    ]
  },
  {
    id: "power-of-two",
    title: "Power of Two",
    description: "Determine if a given integer is a power of two.",
    difficulty: "Easy",
    category: "Bit Manipulation",
    tags: ["bit-manipulation", "math"],
    companies: ["Google"],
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
    hints: [
      "Powers of 2 have only one bit set in binary: 1, 2, 4, 8, 16 = 1, 10, 100, 1000, 10000",
      "If n is a power of 2, n & (n-1) should equal 0.",
      "Also check that n is positive (n > 0).",
      "Alternative: repeatedly divide by 2 and check if remainder is always 0."
    ]
  },
  {
    id: "single-number",
    title: "Single Number",
    description: "Given an array where every element appears twice except one, find that single number.",
    difficulty: "Easy",
    category: "Bit Manipulation",
    tags: ["bit-manipulation", "arrays", "XOR"],
    companies: ["Amazon", "Google"],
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
    hints: [
      "Think about properties of XOR operation: a ^ a = 0, a ^ 0 = a",
      "XOR all elements together. Pairs will cancel out (become 0).",
      "The single number will remain because it only appears once.",
      "Solution: return nums.reduce((acc, num) => acc ^ num, 0)"
    ]
  },
  {
    id: "intersection-of-arrays",
    title: "Intersection of Two Arrays",
    description: "Given two arrays, return an array of their intersection (elements that appear in both).",
    difficulty: "Easy",
    category: "Arrays & Hashing",
    tags: ["arrays", "hash-set", "two-pointers"],
    companies: ["Facebook", "Amazon"],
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
    hints: [
      "Convert one array to a Set to remove duplicates and enable O(1) lookup.",
      "Iterate through the second array and check if each element exists in the Set.",
      "Use another Set to store intersection results (avoids duplicates in output).",
      "Finally convert the result Set back to an array."
    ]
  },
  {
    id: "move-zeroes",
    title: "Move Zeroes",
    description: "Given an array, move all zeroes to the end while maintaining the relative order of non-zero elements.",
    difficulty: "Easy",
    category: "Arrays & Two Pointers",
    tags: ["arrays", "two-pointers", "in-place"],
    companies: ["Facebook", "Bloomberg"],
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
    hints: [
      "Need to modify the array in-place while maintaining relative order.",
      "Use two pointers: one for reading, one for writing non-zero elements.",
      "Move all non-zero elements to the front, tracking position with slow pointer.",
      "After moving non-zeros, fill remaining positions with zeros."
    ]
  },
  {
    id: "valid-parentheses",
    title: "Valid Parentheses",
    description: "Given a string containing only '(', ')', '{', '}', '[', ']', determine if it is valid (brackets close in correct order).",
    difficulty: "Easy",
    category: "Stack",
    tags: ["stack", "strings", "parentheses"],
    companies: ["Amazon", "Microsoft", "Bloomberg", "Facebook"],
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
    hints: [
      "Stack is perfect for matching pairs: LIFO (Last In First Out) matches bracket pairing.",
      "Push opening brackets onto stack.",
      "When you see a closing bracket, check if it matches the top of stack.",
      "At the end, stack should be empty for valid input."
    ]
  },
  {
    id: "merge-sorted-lists",
    title: "Merge Two Sorted Lists",
    description: "Merge two sorted linked lists into one sorted linked list.",
    difficulty: "Easy",
    category: "Linked Lists",
    tags: ["linked-list", "merge", "two-pointers"],
    companies: ["Amazon", "Microsoft", "Adobe"],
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
    hints: [
      "Create a dummy node to simplify edge cases (empty lists).",
      "Use a pointer to build the merged list.",
      "Compare current nodes from both lists, attach the smaller one.",
      "After one list is exhausted, attach the remainder of the other list."
    ]
  },

  // MEDIUM QUESTIONS
  {
    id: "binary-search",
    title: "Binary Search",
    description: "Implement a binary search algorithm to find the index of a target value in a sorted array. Return -1 if not found.",
    difficulty: "Medium",
    category: "Binary Search",
    tags: ["binary-search", "arrays", "divide-and-conquer"],
    companies: ["Facebook", "Amazon", "Microsoft"],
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
    hints: [
      "Binary search only works on sorted arrays. This one is sorted!",
      "Use two pointers: left and right. Calculate mid = Math.floor((left + right) / 2)",
      "If target equals mid element, found it! If target < mid, search left half. If target > mid, search right half.",
      "Time complexity: O(log n) - we eliminate half the array each iteration."
    ]
  },
  {
    id: "longest-substring-no-repeat",
    title: "Longest Substring Without Repeating Characters",
    description: "Given a string, find the length of the longest substring without repeating characters.",
    difficulty: "Medium",
    category: "Sliding Window",
    tags: ["sliding-window", "hash-map", "strings"],
    companies: ["Amazon", "Google", "Facebook", "Bloomberg"],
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
    hints: [
      "Sliding window technique: maintain a window of unique characters.",
      "Use a Set or Map to track characters in the current window.",
      "When you encounter a duplicate, shrink the window from the left until the duplicate is removed.",
      "Track the maximum window size seen so far."
    ]
  },
  {
    id: "merge-intervals",
    title: "Merge Intervals",
    description: "Given an array of intervals where intervals[i] = [start, end], merge overlapping intervals and return the merged list.",
    difficulty: "Medium",
    category: "Arrays & Intervals",
    tags: ["arrays", "intervals", "sorting"],
    companies: ["Facebook", "Google", "Amazon", "Microsoft"],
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
    hints: [
      "First, sort the intervals by their start time.",
      "Then iterate through sorted intervals, comparing each with the last merged interval.",
      "If current interval overlaps with last merged (current.start <= last.end), merge them.",
      "Otherwise, add current interval as a new merged interval."
    ]
  },
  {
    id: "group-anagrams",
    title: "Group Anagrams",
    description: "Given an array of strings, group all anagrams together.",
    difficulty: "Medium",
    category: "Arrays & Hashing",
    tags: ["hash-map", "strings", "sorting"],
    companies: ["Amazon", "Facebook", "Uber"],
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
    hints: [
      "Anagrams have the same characters, just in different order.",
      "Sort each string to create a key: 'eat', 'tea', 'ate' all become 'aet'.",
      "Use a hash map where key is sorted string, value is array of anagrams.",
      "Alternative: Use character count array as key for better performance."
    ]
  },
  {
    id: "container-most-water",
    title: "Container With Most Water",
    description: "Given an array of heights representing vertical lines, find two lines that form a container with the most water.",
    difficulty: "Medium",
    category: "Two Pointers",
    tags: ["two-pointers", "arrays", "greedy"],
    companies: ["Amazon", "Facebook", "Bloomberg"],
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
    hints: [
      "Area is determined by: width × min(left height, right height).",
      "Start with two pointers at both ends (maximum width).",
      "Move the pointer with the smaller height inward (trying to find a taller line).",
      "Track maximum area seen. Time: O(n), Space: O(1)."
    ]
  },
  {
    id: "longest-palindromic-substring",
    title: "Longest Palindromic Substring",
    description: "Given a string, return the longest palindromic substring.",
    difficulty: "Medium",
    category: "String Manipulation",
    tags: ["strings", "dynamic-programming", "expand-center"],
    companies: ["Amazon", "Microsoft", "Adobe"],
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
    hints: [
      "A palindrome reads the same forwards and backwards.",
      "Expand around center approach: for each position, expand outward while characters match.",
      "Remember there are two types of palindromes: odd length (center is a character) and even length (center is between two characters).",
      "For each index, try both odd and even expansions. Track the longest found."
    ]
  },
  {
    id: "kth-largest-element",
    title: "Kth Largest Element in an Array",
    description: "Find the kth largest element in an unsorted array.",
    difficulty: "Medium",
    category: "Heap & Priority Queue",
    tags: ["heap", "quickselect", "sorting"],
    companies: ["Facebook", "Amazon", "LinkedIn"],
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
    hints: [
      "Simple solution: Sort the array and return nums[length - k]. What's the time complexity?",
      "Can you do better than O(n log n)? Think about partial sorting.",
      "Min-heap approach: Maintain a heap of size k. Time: O(n log k)",
      "Quickselect algorithm: Like quicksort, but only recurse on one partition. Average time: O(n)"
    ]
  },
  {
    id: "search-rotated-array",
    title: "Search in Rotated Sorted Array",
    description: "Search for a target value in a rotated sorted array and return its index, or -1 if not found.",
    difficulty: "Medium",
    category: "Binary Search",
    tags: ["binary-search", "arrays"],
    companies: ["Facebook", "Amazon", "LinkedIn", "Microsoft"],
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
    hints: [
      "A rotated sorted array is like [4,5,6,7,0,1,2] - it was sorted, then rotated at some pivot.",
      "Modified binary search: At each step, at least one half is properly sorted.",
      "Check if left half is sorted (nums[left] <= nums[mid]). If yes, check if target is in this range.",
      "Otherwise, target must be in the right half. Apply same logic recursively."
    ]
  },
  {
    id: "generate-parentheses",
    title: "Generate Parentheses",
    description: "Given n pairs of parentheses, generate all valid combinations.",
    difficulty: "Medium",
    category: "Backtracking",
    tags: ["backtracking", "recursion", "strings"],
    companies: ["Google", "Amazon", "Uber"],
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
    hints: [
      "Valid parentheses: every opening bracket has a matching closing bracket.",
      "Use backtracking: build string character by character, tracking open and close counts.",
      "Only add '(' if openCount < n. Only add ')' if closeCount < openCount.",
      "When openCount === closeCount === n, you've found a valid combination."
    ]
  },
  {
    id: "course-schedule",
    title: "Course Schedule",
    description: "Given a number of courses and prerequisites as pairs, determine if you can finish all courses.",
    difficulty: "Medium",
    category: "Graph & Topological Sort",
    tags: ["graph", "dfs", "topological-sort", "cycle-detection"],
    companies: ["Amazon", "Google", "Facebook"],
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
    hints: [
      "This is a graph problem. Each course is a node, prerequisites are directed edges.",
      "If there's a cycle in the graph, you can't finish all courses (circular dependency).",
      "Use DFS with three states: unvisited, visiting (in current path), visited.",
      "If you encounter a 'visiting' node during DFS, you've found a cycle. Return false."
    ]
  },
  {
    id: "add-two-numbers",
    title: "Add Two Numbers",
    description: "Add two numbers represented as linked lists (digits in reverse order) and return the sum as a linked list.",
    difficulty: "Medium",
    category: "Linked Lists",
    tags: ["linked-list", "math", "carry"],
    companies: ["Amazon", "Microsoft", "Adobe"],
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
    hints: [
      "The digits are stored in reverse order: 342 + 465 = 807 is represented as 2->4->3 + 5->6->4 = 7->0->8.",
      "Iterate through both lists simultaneously, adding corresponding digits.",
      "Keep track of carry (0 or 1) when sum >= 10.",
      "Don't forget to handle carry at the end and lists of different lengths."
    ]
  },
  {
    id: "minimum-path-sum",
    title: "Minimum Path Sum",
    description: "Given a m x n grid filled with non-negative numbers, find the minimum path sum from top-left to bottom-right.",
    difficulty: "Medium",
    category: "Dynamic Programming",
    tags: ["dynamic-programming", "grid", "path-finding"],
    companies: ["Google", "Amazon"],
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
    hints: [
      "You can only move right or down at each step.",
      "The minimum path to any cell is: current cell value + min(path from top, path from left).",
      "Use a 2D DP array where dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1]).",
      "Optimize space: You can modify the grid in-place or use a 1D array since you only need the previous row."
    ]
  },
  {
    id: "subarray-sum-k",
    title: "Subarray Sum Equals K",
    description: "Given an array of integers and an integer k, return the total number of continuous subarrays whose sum equals k.",
    difficulty: "Medium",
    category: "Arrays & Hashing",
    tags: ["arrays", "hash-map", "prefix-sum"],
    companies: ["Facebook", "Amazon", "Google"],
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
    hints: [
      "Brute force: Check all subarrays. Time: O(n²). Can we do better?",
      "Key insight: If cumSum[j] - cumSum[i] = k, then subarray from i+1 to j sums to k.",
      "Use a hash map to store cumulative sum frequencies as you iterate.",
      "At each position, check if (currentSum - k) exists in the map. That's your answer!"
    ]
  },
  {
    id: "set-matrix-zeroes",
    title: "Set Matrix Zeroes",
    description: "Given an m x n matrix, if an element is 0, set its entire row and column to 0 in-place.",
    difficulty: "Medium",
    category: "Matrix",
    tags: ["matrix", "in-place", "arrays"],
    companies: ["Microsoft", "Amazon", "Apple"],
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
    hints: [
      "First pass: Record which rows and columns need to be zeroed.",
      "Challenge: Do it with O(1) space. Where can you store the markers?",
      "Use the first row and first column as marker storage!",
      "Need a flag for whether first row/column themselves should be zeroed."
    ]
  },
  {
    id: "spiral-matrix",
    title: "Spiral Matrix",
    description: "Given an m x n matrix, return all elements in spiral order.",
    difficulty: "Medium",
    category: "Matrix",
    tags: ["matrix", "simulation", "arrays"],
    companies: ["Amazon", "Microsoft", "Google"],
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
    hints: [
      "Spiral order: go right → down → left → up, repeat while shrinking boundaries.",
      "Use four boundaries: top, bottom, left, right. Initialize to matrix edges.",
      "After each direction, update the corresponding boundary (e.g., after going right, increment top).",
      "Continue while top <= bottom and left <= right."
    ]
  },
  {
    id: "combination-sum",
    title: "Combination Sum",
    description: "Given an array of distinct integers and a target, return all unique combinations where the numbers sum to the target.",
    difficulty: "Medium",
    category: "Backtracking",
    tags: ["backtracking", "recursion", "arrays"],
    companies: ["Amazon", "Facebook", "Microsoft"],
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
    hints: [
      "This is a classic backtracking problem where you can reuse elements multiple times.",
      "Sort the array first. For each number, you can either include it (and continue with the same number) or skip it.",
      "Use recursion with parameters: current index, current combination, remaining target. Base cases: target == 0 (success), target < 0 (fail).",
      "Backtrack by trying each candidate from the current index onwards. Add to combination, recurse with reduced target, then remove from combination (backtrack)."
    ]
  },
  {
    id: "jump-game",
    title: "Jump Game",
    description: "Given an array of non-negative integers representing max jump lengths, determine if you can reach the last index.",
    difficulty: "Medium",
    category: "Greedy",
    tags: ["greedy", "arrays", "dynamic-programming"],
    companies: ["Amazon", "Microsoft", "Google"],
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
    hints: [
      "Greedy approach: Track the maximum index you can reach as you iterate through the array.",
      "Initialize maxReach = 0. For each position i, check if i <= maxReach (reachable). If yes, update maxReach = Math.max(maxReach, i + nums[i]).",
      "If you ever reach a position where i > maxReach, you can't proceed further. Return false.",
      "If maxReach >= last index at any point, return true. Time: O(n), Space: O(1)."
    ]
  },
  {
    id: "unique-paths",
    title: "Unique Paths",
    description: "A robot moves in a m x n grid from top-left to bottom-right (only right or down). How many unique paths are there?",
    difficulty: "Medium",
    category: "Dynamic Programming",
    tags: ["dynamic-programming", "math", "combinatorics", "grid"],
    companies: ["Google", "Facebook", "Bloomberg"],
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
    hints: [
      "This is a classic DP problem. Each cell can be reached from the cell above or the cell to the left.",
      "Create a 2D DP table dp[m][n]. dp[i][j] = number of ways to reach cell (i, j). Base case: dp[0][j] = 1 and dp[i][0] = 1 (only one way along edges).",
      "Recurrence: dp[i][j] = dp[i-1][j] + dp[i][j-1]. Fill the table row by row or column by column.",
      "Optimize space to O(n) by using a 1D array. Alternative: Combinatorial formula C(m+n-2, m-1) since you need exactly m-1 down moves and n-1 right moves."
    ]
  },
  {
    id: "sort-colors",
    title: "Sort Colors",
    description: "Given an array with 0s, 1s, and 2s, sort them in-place (Dutch National Flag problem).",
    difficulty: "Medium",
    category: "Two Pointers",
    tags: ["two-pointers", "arrays", "sorting"],
    companies: ["Microsoft", "Amazon", "Apple"],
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
    hints: [
      "The Dutch National Flag algorithm uses three pointers to partition the array in one pass: O(n) time, O(1) space.",
      "Use three pointers: low (next position for 0), mid (current position), high (next position for 2). Initialize: low=0, mid=0, high=n-1.",
      "While mid <= high: if nums[mid] == 0, swap with low, increment both low and mid. If nums[mid] == 1, just increment mid. If nums[mid] == 2, swap with high, decrement high (don't increment mid yet).",
      "Why not increment mid after swapping with high? Because the swapped element hasn't been examined yet. After swapping with low, we know it's a 1, so we can move forward."
    ]
  },
  {
    id: "permutations",
    title: "Permutations",
    description: "Given an array of distinct integers, return all possible permutations.",
    difficulty: "Medium",
    category: "Backtracking",
    tags: ["backtracking", "recursion", "arrays"],
    companies: ["Amazon", "Microsoft", "LinkedIn"],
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
    hints: [
      "Use backtracking by swapping elements. For each position, try every remaining element.",
      "Recursive approach: For index i, swap nums[i] with each element from i to end, recurse for i+1, then swap back (backtrack).",
      "Base case: When you reach the end of the array (i == nums.length), add a copy of the current permutation to results.",
      "Alternative: Use a 'used' array to track which elements are in the current permutation. Build permutation element by element."
    ]
  },
  {
    id: "rotate-array",
    title: "Rotate Array",
    description: "Rotate an array to the right by k steps.",
    difficulty: "Medium",
    category: "Arrays",
    tags: ["arrays", "two-pointers", "math"],
    companies: ["Microsoft", "Amazon", "Apple"],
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
    hints: [
      "The trick is to use array reversal three times. This gives O(n) time and O(1) space.",
      "First, handle edge case: k = k % n (if k > n, it wraps around). Then: reverse entire array.",
      "Next, reverse the first k elements (they're now in the wrong order among themselves).",
      "Finally, reverse the remaining n-k elements. Example: [1,2,3,4,5], k=2 → [5,4,3,2,1] → [4,5,3,2,1] → [4,5,1,2,3]."
    ]
  },
  {
    id: "top-k-frequent",
    title: "Top K Frequent Elements",
    description: "Given an array of integers, return the k most frequent elements.",
    difficulty: "Medium",
    category: "Hash Table",
    tags: ["hash-table", "heap", "bucket-sort", "sorting"],
    companies: ["Amazon", "Facebook", "Bloomberg"],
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
    hints: [
      "First, count frequencies using a hash map: num → frequency. Then you need to find the k most frequent.",
      "Approach 1: Sort by frequency. Time: O(n log n). Not optimal but simple.",
      "Approach 2: Use a min-heap of size k. For each element, if heap size < k, add it. Otherwise, if current frequency > heap top, remove top and add current. Time: O(n log k).",
      "Approach 3 (optimal): Bucket sort. Create buckets where index = frequency. Iterate from highest frequency bucket down, collecting elements until you have k. Time: O(n), Space: O(n)."
    ]
  },
  {
    id: "lru-cache",
    title: "LRU Cache",
    description: "Design a Least Recently Used (LRU) cache with get and put operations in O(1) time complexity.",
    difficulty: "Medium",
    category: "Design",
    tags: ["design", "hash-table", "linked-list", "doubly-linked-list"],
    companies: ["Amazon", "Microsoft", "Google", "Facebook"],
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
    hints: [
      "You need O(1) for both get and put. This requires: hash map (key → node) + doubly linked list (to track recency order).",
      "Doubly linked list: head = most recent, tail = least recent. When you access a key, move its node to the head. When capacity is full, remove the tail.",
      "HashMap stores key → node reference. Each node has: key, value, prev, next pointers. Maintain dummy head and tail nodes to simplify edge cases.",
      "get(key): If key exists, move node to head and return value. Otherwise return -1. put(key, value): If key exists, update value and move to head. If new key and at capacity, remove tail, then add new node at head."
    ]
  },

  // HARD QUESTIONS
  {
    id: "median-two-sorted-arrays",
    title: "Median of Two Sorted Arrays",
    description: "Given two sorted arrays, find the median of the combined sorted array.",
    difficulty: "Hard",
    category: "Binary Search",
    tags: ["binary-search", "arrays", "divide-and-conquer"],
    companies: ["Google", "Amazon", "Microsoft", "Facebook"],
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
    hints: [
      "O(log(m+n)) complexity requires binary search. The key insight: median divides arrays into two equal halves where all left elements ≤ all right elements.",
      "Perform binary search on the smaller array. For partition at index i in nums1 and j in nums2, ensure: nums1[i-1] ≤ nums2[j] AND nums2[j-1] ≤ nums1[i].",
      "Calculate j = (m + n + 1) / 2 - i to maintain equal halves. Use -∞ and +∞ for edge cases when i=0 or i=m.",
      "If nums1[i-1] > nums2[j], move i left (too many large elements on left). If nums2[j-1] > nums1[i], move i right. When valid partition found, median = max(left elements) if odd length, or average of max(left) and min(right) if even."
    ]
  },
  {
    id: "trapping-rain-water",
    title: "Trapping Rain Water",
    description: "Given an array of heights representing bars, calculate how much water can be trapped between them after raining.",
    difficulty: "Hard",
    category: "Two Pointers",
    tags: ["two-pointers", "arrays", "dynamic-programming", "stack"],
    companies: ["Amazon", "Google", "Facebook", "Microsoft"],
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
    hints: [
      "Water trapped at position i = min(maxLeft[i], maxRight[i]) - height[i]. The challenge is computing this efficiently.",
      "Approach 1: Precompute two arrays: maxLeft[i] = max height from 0 to i, maxRight[i] = max height from i to end. Then iterate and sum trapped water. Time: O(n), Space: O(n).",
      "Approach 2 (optimal): Two pointers from both ends with left_max and right_max variables. Move the pointer with smaller max height inward.",
      "Two-pointer logic: If height[left] < height[right], water depends on left_max. If height[left] >= left_max, update left_max, else add (left_max - height[left]) to result. Similar for right. Time: O(n), Space: O(1)."
    ]
  },
  {
    id: "word-ladder",
    title: "Word Ladder",
    description: "Given a start word, end word, and a word list, find the shortest transformation sequence length from start to end by changing one letter at a time.",
    difficulty: "Hard",
    category: "Graph",
    tags: ["graph", "bfs", "breadth-first-search", "hash-table"],
    companies: ["Amazon", "Facebook", "Google", "LinkedIn"],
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
    hints: [
      "This is a shortest path problem in an unweighted graph. BFS guarantees finding the shortest path. Each word is a node, edges connect words differing by one letter.",
      "Convert wordList to a Set for O(1) lookup. BFS: Start with beginWord, for each word, try changing each character to a-z, check if result is in Set.",
      "Use a queue with [word, level] pairs. Mark visited words to avoid cycles. When you reach endWord, return current level + 1.",
      "Optimization: Bidirectional BFS. Start BFS from both beginWord and endWord simultaneously, stopping when they meet. Reduces search space significantly for large word lists."
    ]
  },
  {
    id: "regex-matching",
    title: "Regular Expression Matching",
    description: "Implement regular expression matching with support for '.' (any character) and '*' (zero or more of the previous character).",
    difficulty: "Hard",
    category: "Dynamic Programming",
    tags: ["dynamic-programming", "string", "recursion"],
    companies: ["Google", "Facebook", "Amazon", "Uber"],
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
    hints: [
      "Use 2D DP table dp[i][j] = whether s[0..i-1] matches p[0..j-1]. Base case: dp[0][0] = true (empty matches empty).",
      "For patterns like 'a*', they can match zero characters, so dp[0][j] can be true if p[j-1] is '*' and dp[0][j-2] is true.",
      "Recurrence: If p[j-1] == s[i-1] or p[j-1] == '.', then dp[i][j] = dp[i-1][j-1]. If p[j-1] == '*', two cases: (1) zero occurrence: dp[i][j-2], (2) one or more: dp[i-1][j] if s[i-1] matches p[j-2].",
      "Final formula: dp[i][j] = dp[i][j-2] (zero occurrences) OR (dp[i-1][j] AND (s[i-1] == p[j-2] OR p[j-2] == '.')) for '*'. Build table bottom-up, answer is dp[m][n]."
    ]
  },
  {
    id: "sudoku-solver",
    title: "Sudoku Solver",
    description: "Write a function to solve a 9x9 Sudoku puzzle by filling the empty cells (represented by '.').",
    difficulty: "Hard",
    category: "Backtracking",
    tags: ["backtracking", "recursion", "matrix"],
    companies: ["Amazon", "Microsoft", "Google", "Uber"],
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
    hints: [
      "Classic backtracking: Find empty cell ('.'), try digits 1-9, check if valid (not in row, column, or 3x3 box), recurse. If no solution, backtrack.",
      "Write helper function isValid(board, row, col, num) to check if placing num at [row][col] is valid. Check the row, column, and 3x3 sub-box.",
      "For 3x3 box check: startRow = 3 * Math.floor(row / 3), startCol = 3 * Math.floor(col / 3). Check 9 cells in that box.",
      "Main function: Iterate through board, find '.', try 1-9, if valid place it and recurse. If recursion returns true, solution found. If all digits fail, set back to '.' and return false. Modify board in-place."
    ]
  },
  {
    id: "longest-valid-parentheses",
    title: "Longest Valid Parentheses",
    description: "Given a string containing only '(' and ')', find the length of the longest valid parentheses substring.",
    difficulty: "Hard",
    category: "Stack",
    tags: ["stack", "string", "dynamic-programming"],
    companies: ["Amazon", "Google", "Facebook"],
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
    hints: [
      "Multiple approaches exist. Stack approach is intuitive: track indices of unmatched parentheses.",
      "Stack method: Push -1 initially. For '(', push index. For ')', pop stack. If stack empty after pop, push current index (new base). Otherwise, maxLen = max(maxLen, i - stack.top()).",
      "DP approach: dp[i] = length of longest valid substring ending at i. If s[i] = ')', check s[i-1]: if '(', dp[i] = dp[i-2] + 2. If ')', check if s[i - dp[i-1] - 1] = '(', then dp[i] = dp[i-1] + 2 + dp[i - dp[i-1] - 2].",
      "Two-pass approach (simplest): Scan left→right counting left and right parens. When left == right, update max. When right > left, reset. Repeat right→left. Handles all edge cases with O(n) time, O(1) space."
    ]
  },
  {
    id: "n-queens",
    title: "N-Queens",
    description: "Solve the N-Queens puzzle by placing n queens on an n x n chessboard such that no two queens attack each other.",
    difficulty: "Hard",
    category: "Backtracking",
    tags: ["backtracking", "recursion", "arrays"],
    companies: ["Amazon", "Google", "Microsoft", "Uber"],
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
    hints: [
      "Place queens row by row using backtracking. For each row, try placing queen in each column, check if safe, recurse to next row.",
      "Track three attack sets: columns (Set), diagonals (row - col), anti-diagonals (row + col). A position is safe if not in any set.",
      "Backtracking structure: function solve(row): if row == n, found solution. For col in 0..n-1: if safe(row, col), place queen, add to sets, recurse, remove from sets (backtrack).",
      "Build board representation when row == n: Create n×n array of '.', set queens at saved positions to 'Q', convert each row to string, add to results."
    ]
  },
  {
    id: "first-missing-positive",
    title: "First Missing Positive",
    description: "Given an unsorted integer array, find the smallest missing positive integer.",
    difficulty: "Hard",
    category: "Arrays",
    tags: ["arrays", "hash-table", "cyclic-sort"],
    companies: ["Amazon", "Microsoft", "Google", "Facebook"],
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
    hints: [
      "The answer is in range [1, n+1]. Key insight: Use array indices as hash keys. Place each number k at index k-1 if 1 ≤ k ≤ n.",
      "Step 1: Iterate through array. For each nums[i], if 1 ≤ nums[i] ≤ n and nums[i] != nums[nums[i] - 1], swap nums[i] with nums[nums[i] - 1]. Repeat until no valid swap possible.",
      "Step 2: After placing numbers, iterate through array. First index i where nums[i] != i+1 means i+1 is missing. If all match, return n+1.",
      "Example: [3, 4, -1, 1] → [1, -1, 3, 4] after swaps. Index 1 has -1 (not 2), so answer is 2. Time: O(n), Space: O(1)."
    ]
  },
  {
    id: "wildcard-matching",
    title: "Wildcard Matching",
    description: "Implement wildcard pattern matching with '?' (any single character) and '*' (any sequence of characters).",
    difficulty: "Hard",
    category: "Dynamic Programming",
    tags: ["dynamic-programming", "string", "greedy", "recursion"],
    companies: ["Google", "Facebook", "Amazon"],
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
    hints: [
      "DP approach: dp[i][j] = whether s[0..i-1] matches p[0..j-1]. Base: dp[0][0] = true. Handle leading '*' in pattern.",
      "Recurrence: If p[j-1] == s[i-1] or p[j-1] == '?', dp[i][j] = dp[i-1][j-1]. If p[j-1] == '*', dp[i][j] = dp[i][j-1] (match zero) OR dp[i-1][j] (match one or more).",
      "Two-pointer approach (more intuitive): Use sIdx for s, pIdx for p. Track last '*' position and matched position for backtracking.",
      "Greedy two-pointer: Match chars/? directly. When '*', save position and try matching rest. If mismatch, backtrack to last '*', try matching one more char. If can't backtrack and chars don't match, return false."
    ]
  },
  {
    id: "maximal-rectangle",
    title: "Maximal Rectangle",
    description: "Given a 2D binary matrix filled with 0s and 1s, find the largest rectangle containing only 1s and return its area.",
    difficulty: "Hard",
    category: "Stack",
    tags: ["stack", "arrays", "matrix", "dynamic-programming", "monotonic-stack"],
    companies: ["Amazon", "Google", "Facebook", "Microsoft"],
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
    hints: [
      "Reduce to 'Largest Rectangle in Histogram' problem. For each row, treat it as the base of a histogram where heights[j] = consecutive 1s above (including current cell).",
      "Maintain heights array of length n (number of columns). For each row: if matrix[i][j] == '1', heights[j]++, else heights[j] = 0.",
      "For each row's histogram, find largest rectangle using stack-based algorithm: Use monotonic increasing stack. For each bar, pop taller bars and calculate area.",
      "Stack algorithm: For each height, while stack not empty and heights[stack.top()] > current height, pop and calculate area = heights[popped] * (i - stack.top() - 1). Push current index. After loop, pop remaining and calculate areas."
    ]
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