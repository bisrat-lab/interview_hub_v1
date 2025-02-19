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
    title: "HTML",
    questions: 120,
    likes: 150,
    description: "Master HTML interview questions with real-world examples.",
  },
  {
    icon: '/icons/tech/css.svg',
    title: "CSS",
    questions: 95,
    likes: 130,
    description: "Practice CSS interview questions tailored to your skill level.",
  },
  {
    icon: '/icons/tech/javascript.svg',
    title: "JavaScript",
    questions: 200,
    likes: 300,
    description: "Learn JavaScript concepts with practical examples.",
  },
  {
    icon: '/icons/tech/react.svg',
    title: "React",
    questions: 180,
    likes: 250,
    description: "Ace React interviews with hands-on practice questions.",
  },
  {
    icon: '/icons/tech/java.svg',
    title: "Java",
    questions: 180,
    likes: 250,
    description: "Ace Java interviews with hands-on practice questions.",
  },
  {
    icon: '/icons/tech/nextjs.svg',
    title: "Next.js",
    questions: 180,
    likes: 250,
    description: "Ace Next.Js interviews with hands-on practice questions.",
  },
  {
    icon: '/icons/tech/node.svg',
    title: "Next.js",
    questions: 180,
    likes: 250,
    description: "Ace Next.Js interviews with hands-on practice questions.",
  },
]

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
  ];