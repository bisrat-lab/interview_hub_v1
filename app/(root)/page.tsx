import React from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

import {
  ChevronRight,
  Heart,
  Star,
  Check,
  Database,
  Code,
  Cpu,
  Layout,
} from "lucide-react";
import { tech } from "@/constants";
import Image from "next/image";

const HomePage = () => {
  return (
    <div className="bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-purple-600 py-20 text-white">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">
            Ace Your Interviews with Confidence
          </h1>
          <p className="text-xl mb-8">
            Master technical and behavioral interview questions with real-world
            examples and expert guidance.
          </p>
          <div className="space-x-4">
            <Button className="">
              Get Started! It is free <ChevronRight className="ml-2" />
            </Button>
          </div>
        </div>
      </section>

     
      <div className="">
         {/* Features Section */}
        <section className="py-16 max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-12">
              Why Choose Us?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: <Star className="w-8 h-8 mb-4 text-blue-600" />,
                  title: "Categorized Questions",
                  description:
                    "Explore questions by category (JavaScript, React, Node.js, etc.).",
                },
                {
                  icon: <Heart className="w-8 h-8 mb-4 text-blue-600" />,
                  title: "Difficulty Levels",
                  description:
                    "Practice questions tailored to your skill level (Easy, Medium, Hard).",
                },
                {
                  icon: <Check className="w-8 h-8 mb-4 text-blue-600" />,
                  title: "Real-World Examples",
                  description:
                    "Learn with practical code examples and explanations.",
                },
                {
                  icon: <ChevronRight className="w-8 h-8 mb-4 text-blue-600" />,
                  title: "Mock Interviews",
                  description:
                    "Simulate real interviews with timed practice sessions.",
                },
              ].map((feature, index) => (
                <Card
                  key={index}
                  className="hover:shadow-lg transition-shadow text-center p-6"
                >
                  <div className="flex justify-center">{feature.icon}</div>
                  <CardTitle className="text-xl font-semibold mb-2">
                    {feature.title}
                  </CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </Card>
              ))}
            </div>
          </div>
        </section>

         {/* Tech Section */}
        <section className="bg-gray-50 dark:bg-gray-800 py-16">
          <div className="container  max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">
              Explore Tech Interviews
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {tech.map((tech, index) => (
                <Card
                  key={index}
                  className="hover:shadow-lg transition-shadow text-center p-6 flex flex-col items-center"
                >
                  <div className="flex justify-center border w-fit p-3 rounded-md mb-3">
                    <Image
                      src={tech.icon}
                      alt="tech_icon"
                      width={50}
                      height={50}
                      className=" text-red-500 "
                    />
                  </div>
                  <CardTitle className="text-xl font-semibold mb-2">
                    {tech.title}
                  </CardTitle>
                  <CardDescription className="text-sm  mb-4">
                    {tech.description}
                  </CardDescription>
                  <div className="flex justify-center space-x-4">
                    <div className="flex items-center">
                      <Heart className="w-5 h-5 text-red-500" />
                      <span className="ml-2 text-sm">{tech.likes}</span>
                    </div>
                    <div className="flex items-center">
                      <Code className="w-5 h-5 text-blue-600" />
                      <span className="ml-2 text-sm">
                        {tech.questions} Questions
                      </span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Questions Section */}
        <section className=" py-16">
          <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">
              Featured Questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  question:
                    "What is the difference between `let`, `const`, and `var` in JavaScript?",
                  category: "JavaScript",
                  level: "Easy",
                  preview:
                    "`let` and `const` are block-scoped, while `var` is function-scoped.",
                },
                {
                  question: "Explain the concept of closures in JavaScript.",
                  category: "JavaScript",
                  level: "Medium",
                  preview:
                    "A closure is a function that retains access to its lexical scope.",
                },
                {
                  question: "What is the Virtual DOM in React?",
                  category: "React",
                  level: "Medium",
                  preview:
                    "The Virtual DOM is a lightweight copy of the actual DOM.",
                },
              ].map((question, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-xl">
                      {question.question}
                    </CardTitle>
                    <CardDescription className="text-sm text-gray-600">
                      {question.category} • {question.level}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 mb-4">{question.preview}</p>
                    <Button variant="outline" className="w-full">
                      View Full Question
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16  bg-gray-50 dark:bg-gray-800">
          <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">
              What Our Users Say
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  name: "John Doe",
                  role: "Frontend Developer",
                  quote: "This platform helped me land my dream job!",
                  rating: 5,
                },
                {
                  name: "Jane Smith",
                  role: "Fullstack Developer",
                  quote: "The questions are well-structured and practical.",
                  rating: 5,
                },
                {
                  name: "Alex Johnson",
                  role: "Backend Developer",
                  quote: "The mock interviews are a game-changer.",
                  rating: 5,
                },
              ].map((testimonial, index) => (
                <Card
                  key={index}
                  className="hover:shadow-lg transition-shadow p-6"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                      <span className="text-xl font-bold">
                        {testimonial.name[0]}
                      </span>
                    </div>
                    <div className="ml-4">
                      <CardTitle className="text-lg">
                        {testimonial.name}
                      </CardTitle>
                      <CardDescription>{testimonial.role}</CardDescription>
                    </div>
                  </div>
                  <CardContent>
                    <p className="text-gray-700 mb-4">{testimonial.quote}</p>
                    <div className="flex items-center">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 text-yellow-500 fill-yellow-500"
                        />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </div>
      {/* Call-to-Action Section */}
      <section className="bg-gradient-to-r from-blue-500 to-purple-600 py-20 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4">Start Preparing Today!</h2>
          <p className="text-xl mb-8">
            Join thousands of developers who aced their interviews with us.
          </p>
          <div className="space-x-4">
            <Button className="bg-white text-blue-600 hover:bg-gray-100">
              Sign Up Now <ChevronRight className="ml-2" />
            </Button>
            <Button
              variant="outline"
              className="text-white border-white hover:bg-white/10"
            >
              Explore Questions
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
