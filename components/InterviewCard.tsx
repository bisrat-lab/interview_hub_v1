"use client";
import React, { useState } from "react";
import { Input } from "@/components/ui/input"; // Shadcn UI Input
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"; // Shadcn UI Card
import { Button } from "@/components/ui/button"; // Shadcn UI Button
import Image from "next/image";
import Link from "next/link";
import {
  BackpackIcon,
  Code,
  Eye,
  FileQuestion,
  Flame,
  Heart,
  Star,
} from "lucide-react";
import { formatViews } from "@/utils/formatViews";
const tech = [
  {
    icon: "/icons/tech/html.svg",
    category: "HTML",
    title: "HTML",
    questions: 120,
    likes: 150,
    description:
      "Crush your HTML interviews! Practice 120+ questions with detailed answers and real-world code examples to master web development fundamentals.",
  },
  {
    icon: "/icons/tech/css.svg",
    category: "CSS",
    title: "CSS",
    questions: 95,
    likes: 130,
    description:
      "Ace your CSS interviews! Explore 95+ questions with solutions and practical code snippets to level up your styling skills.",
  },
  {
    icon: "/icons/tech/javascript.svg",
    category: "Javascript",
    title: "JavaScript",
    questions: 200,
    likes: 300,
    description:
      "Dominate JavaScript interviews! Solve 200+ questions with expert answers and code examples to sharpen your coding skills.",
  },
  {
    icon: "/icons/tech/react.svg",
    category: "React",
    title: "React",
    questions: 180,
    likes: 250,
    description:
      "Excel in React interviews! Practice 180+ questions with detailed explanations and hands-on code examples to build dynamic UIs.",
  },
  {
    icon: "/icons/tech/java.svg",
    category: "Java",
    title: "Java",
    questions: 180,
    likes: 250,
    description:
      "Master Java interviews! Tackle 180+ questions with clear answers and practical code samples to showcase your programming expertise.",
  },
  {
    icon: "/icons/tech/nextjs.svg",
    category: "Next",
    title: "Next.js",
    questions: 180,
    likes: 250,
    description:
      "Stand out in Next.js interviews! Solve 180+ questions with in-depth answers and real-world code examples to build fast, scalable apps.",
  },
  {
    icon: "/icons/tech/node.svg",
    category: "Node",
    title: "Node.js",
    questions: 180,
    likes: 250,
    description:
      "Conquer Node.js interviews! Practice 180+ questions with detailed solutions and code snippets to ace backend development.",
  },
  {
    icon: "/icons/tech/python.svg",
    category: "Python",
    title: "Python",
    questions: 105,
    likes: "2.5k",
    description:
      "Excel in Python interviews! Solve 105+ questions with expert answers and practical code examples to showcase your coding prowess.",
  },
  {
    icon: "/icons/tech/angular.svg",
    category: "Angular",
    title: "Angular",
    questions: 105,
    likes: "3.5k",
    description:
      "Ace Angular interviews! Practice 105+ questions with detailed explanations and real-world code examples to build robust applications.",
  },
  {
    icon: "/icons/tech/git.svg",
    category: "Git",
    title: "Git",
    questions: 60,
    likes: "1.5k",
    description:
      "Master Git interviews! Solve 60+ questions with clear answers and practical examples to demonstrate your version control expertise.",
  },
  {
    icon: "/icons/tech/sql.svg",
    category: "SQL",
    title: "SQL",
    questions: 60,
    likes: "1.5k",
    description:
      "Ace SQL interviews! Solve 60+ questions with detailed answers and real-world examples to master database querying and management.",
  },
];

const InterviewCard = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [views, setViews] = useState<{ [key: string]: number }>({
    HTML: 1000,
    CSS: 800,
    JavaScript: 1500,
    React: 1200,
    Java: 900,
    Next: 1100,
    Node: 950,
    Python: 1300,
    Angular: 1400,
    Git: 700,
    SQL: 1300,
  });

  const isPopular = (views: number, likes: number) =>
    views > 1000 || likes > 2000;
  const isTrending = (views: number, likes: number) =>
    views > 500 && views <= 1000;

  // Filter data based on search query
  const filteredData = tech.filter((item) =>
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      {/* Search Bar */}
      <div className="mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Button asChild className="w-full sm:w-auto">
          <Link href={"/interview"} className="flex items-center gap-2">
            {/* Replace with your back icon component */}
            <BackpackIcon className="w-5 h-5" />
            <span>Category</span>
          </Link>
        </Button>

        <Input
          type="text"
          placeholder="Search categories..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full sm:w-64 lg:w-80 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Grid Layout for Categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredData.map((tech: any, i) => (
          <Card
            key={i}
            className="hover:shadow-lg transition-shadow text-center p-6 flex flex-col items-center relative dark:bg-slate-900"
          >
            {/* Popular or Trending Badge */}
            {(isPopular(views[tech.category], tech.likes) ||
              isTrending(views[tech.category], tech.likes)) && (
              <div className="absolute top-2 right-2">
                {isPopular(views[tech.category], tech.likes) && (
                  <span className="bg-yellow-500 text-white text-xs font-semibold px-2 py-1 rounded-full flex items-center">
                    <Star className="w-3 h-3 mr-1" /> Popular
                  </span>
                )}
                {isTrending(views[tech.category], tech.likes) && (
                  <span className="bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full flex items-center">
                    <Flame className="w-3 h-3 mr-1" /> Trending
                  </span>
                )}
              </div>
            )}
            <div className="absolute top-2 left-2 gap-1 flex items-center font-thin ">
              <Eye className="h-4 w-4" />
              <span className="text-xs">
                {" "}
                {formatViews(views[tech.category] || 0)}
              </span>
            </div>
            <div className="flex justify-center border w-fit p-3 rounded-md mb-3">
              <Image
                src={tech.icon}
                alt="tech_icon"
                width={50}
                height={50}
                className=" hover:scale-125 duration-200 hover:rotate-12 "
              />
            </div>
            <CardTitle className="text-xl font-semibold mb-2">
              {tech.title}
            </CardTitle>
            <CardDescription className="text-sm  mb-4">
              {tech.description}
            </CardDescription>
            <CardContent>
              <div className="flex justify-center space-x-4">
                <div className="flex items-center">
                  <Heart className="w-5 h-5 text-red-500" />
                  <span className="ml-2 text-sm">{tech.likes}</span>
                </div>
                <div className="flex items-center">
                  <Code className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex items-center">
                  <FileQuestion className="w-5 h-5 text-green-700" />
                  <span className="text-sm">{tech.questions} </span>
                </div>
              </div>
            </CardContent>
            <Button className="w-full" asChild>
              <Link href={`/interview/language-specific/${tech.category}`}>
                Start Practicing
              </Link>
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default InterviewCard;
