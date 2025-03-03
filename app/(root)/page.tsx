"use client"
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
  Code,
} from "lucide-react";
import { professions, tech } from "@/constants";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import CodeHighlighter from "@/components/CodeHighlighter";
import Link from "next/link";

const HomePage = () => {
  const samplecode = `function outer() {
    let count = 0;
    return function inner() {
      count++;
      return count;
    };
  }`;

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen antialiased">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 py-24 text-white">
        <div className="absolute inset-0 bg-[url('/grid-pattern.png')] opacity-10" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight leading-tight">
            Ace Your Interviews with Confidence
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-gray-100">
            Master technical and behavioral interviews with real-world examples, expert guidance, and daily coding challenges.
          </p>
          <div className="space-x-4 ">
            <Button asChild className="bg-white text-indigo-600 hover:bg-indigo-50 px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300">
               <Link href='/interview'>Get Started Free <ChevronRight className="ml-2" /></Link> 
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-800 dark:text-white">
          Why Choose Us?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: <Star className="w-10 h-10 text-indigo-500" />,
              title: "Categorized Questions",
              description: "Explore questions by category and role.",
            },
            {
              icon: <Heart className="w-10 h-10 text-indigo-500" />,
              title: "Difficulty Levels",
              description: "Practice at your skill level.",
            },
            {
              icon: <Check className="w-10 h-10 text-indigo-500" />,
              title: "Real-World Examples",
              description: "Learn with practical examples.",
            },
            {
              icon: <Code className="w-10 h-10 text-indigo-500" />,
              title: "Daily Challenges",
              description: "Code directly on our platform.",
            },
          ].map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white dark:bg-gray-800 p-6 rounded-xl"
            >
              <div className="flex justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <CardTitle className="text-xl font-semibold mb-3 text-gray-800 dark:text-white text-center">
                {feature.title}
              </CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-300 text-center">
                {feature.description}
              </CardDescription>
            </Card>
          ))}
        </div>
      </section>

      {/* Companies Section */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">
            Trusted by Top Companies
          </h2>
          <Carousel className="w-full">
            <CarouselContent>
              {[
                { logo: "/amazon-logo.png", alt: "Amazon" },
                { logo: "/apple-logo.png", alt: "Apple" },
                { logo: "/paypal-logo.png", alt: "PayPal" },
                { logo: "/uber-logo.png", alt: "Uber" },
                { logo: "/google-logo.png", alt: "Google" },
                { logo: "/microsoft-logo.png", alt: "Microsoft" },
                { logo: "/netflix-logo.png", alt: "Netflix" },
                { logo: "/facebook-logo.png", alt: "Facebook" },
              ].map((company, index) => (
                <CarouselItem key={index} className="md:basis-1/4 lg:basis-1/6">
                  <div className="flex justify-center items-center p-6">
                    <Image
                      src={company.logo}
                      alt={company.alt}
                      width={120}
                      height={60}
                      className="object-contain grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </section>

      {/* Language-Specific Section */}
      <section className="py-20 bg-gray-100 dark:bg-gray-800">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">
            Master Your Tech Stack
          </h2>
          <Carousel className="w-full">
            <CarouselContent>
              {tech.map((tech, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/4">
                  <Card className="group hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-700 rounded-xl p-6">
                    <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Image src={tech.icon} alt={tech.title} width={60} height={60} />
                    </div>
                    <CardTitle className="text-xl font-semibold text-center mb-3 text-gray-800 dark:text-white">
                      {tech.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-300 text-center mb-4">
                      {tech.description}
                    </CardDescription>
                    <div className="flex justify-center gap-6">
                      <div className="flex items-center">
                        <Heart className="w-5 h-5 text-red-500" />
                        <span className="ml-2 text-sm">{tech.likes}</span>
                      </div>
                      <div className="flex items-center">
                        <Code className="w-5 h-5 text-indigo-500" />
                        <span className="ml-2 text-sm">{tech.questions} Qs</span>
                      </div>
                    </div>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </section>

      {/* Role-Based Section */}
      <section className="py-20">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">
            Ace Role-Based Interviews
          </h2>
          <Carousel className="w-full">
            <CarouselContent>
              {professions.map((tech, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/4">
                  <Card className="group hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-700 rounded-xl p-6">
                    <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Image src={tech.icon} alt={tech.title} width={60} height={60} />
                    </div>
                    <CardTitle className="text-xl font-semibold text-center mb-3 text-gray-800 dark:text-white">
                      {tech.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-300 text-center mb-4">
                      {tech.description}
                    </CardDescription>
                    <div className="flex justify-center gap-6">
                      <div className="flex items-center">
                        <Heart className="w-5 h-5 text-red-500" />
                        <span className="ml-2 text-sm">{tech.likes}</span>
                      </div>
                      <div className="flex items-center">
                        <Code className="w-5 h-5 text-indigo-500" />
                        <span className="ml-2 text-sm">{tech.questions} Qs</span>
                      </div>
                    </div>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </section>

      {/* Code Challenge Section */}
      <section className="py-20 bg-gray-100 dark:bg-gray-800">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">
            Daily Coding Challenges
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="/code-challenge-demo.png"
                alt="Code Challenge Demo"
                width={500}
                height={300}
                className="rounded-xl shadow-2xl hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
                Code Right Here
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Solve challenges, run code, and get instant feedback—all in one place. Perfect for interview prep.
              </p>
              <Button className="w-fit bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-full text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                Try a Challenge <ChevronRight className="ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Question Section */}
      <section className="py-20">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">
            Sample Interview Question
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 bg-white dark:bg-gray-800 rounded-xl p-6">
              <CardTitle className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
                Q: Explain JavaScript Closures
              </CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-300 mb-4">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">JavaScript</span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">Technical</span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-pink-100 text-pink-800">Medium</span>
                </div>
                <strong>Answer:</strong> Closures are functions that retain access to their lexical scope, ideal for encapsulation.
              </CardDescription>
              <CardContent>
                <CodeHighlighter code={samplecode} language="javascript" />
              </CardContent>
            </Card>
            <div className="flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
                Join Our Community
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Share your interview experiences and help others succeed.
              </p>
              <Button className="w-fit bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-full text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                Share a Question <ChevronRight className="ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-100 dark:bg-gray-800">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">
            What Our Users Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "John Doe", role: "Frontend Dev", quote: "Landed my dream job!", rating: 5 },
              { name: "Jane Smith", role: "Fullstack Dev", quote: "Practical and structured.", rating: 5 },
              { name: "Alex Johnson", role: "Backend Dev", quote: "Mock interviews are a game-changer.", rating: 5 },
            ].map((testimonial, index) => (
              <Card
                key={index}
                className="shadow-lg hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-700 rounded-xl p-6"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-300 font-bold text-xl">
                    {testimonial.name[0]}
                  </div>
                  <div className="ml-4">
                    <CardTitle className="text-lghol text-gray-800 dark:text-white">{testimonial.name}</CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-300">{testimonial.role}</CardDescription>
                  </div>
                </div>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">"{testimonial.quote}"</p>
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 py-24 text-white">
        <div className="absolute inset-0 bg-[url('/grid-pattern.png')] opacity-10" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
            Start Preparing Today!
          </h2>
          <p className="text-xl mb-10 max-w-2xl mx-auto text-gray-100">
            Join thousands of developers who aced their interviews with us.
          </p>
          <div className="space-x-4">
            
          
            <button  className=" border px-8 py-2 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-indigo-50 hover:text-black">
              
              Explore Questions</button>
            
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;


// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardHeader,
//   CardTitle,
//   CardDescription,
//   CardContent,
// } from "@/components/ui/card";
// import {
//   ChevronRight,
//   Heart,
//   Star,
//   Check,
//   Database,
//   Code,
//   Cpu,
//   Layout,
// } from "lucide-react";
// import { professions, tech } from "@/constants";
// import Image from "next/image";
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
// } from "@/components/ui/carousel";
// import CodeHighlighter from "@/components/CodeHighlighter";

// const HomePage = () => {
//   const samplecode = `function outer() {
//     let count = 0;
//     return function inner() {
//       count++;
//       return count;
//     };
//   }`;

//   return (
//     <div className="bg-white dark:bg-gray-900">
//       {/* Hero Section */}
//       <section className="bg-gradient-to-r from-blue-500 to-purple-600 py-20 text-white">
//         <div className="container mx-auto px-6 text-center">
//           <h1 className="text-5xl font-bold mb-4">
//             Ace Your Interviews with Confidence
//           </h1>
//           <p className="text-xl mb-8">
//             Master technical and behavioral interview questions with real-world
//             examples, expert guidance, and daily coding challenges.
//           </p>
//           <div className="space-x-4">
//             <Button className="bg-white text-blue-600 hover:bg-gray-100">
//               Get Started! It is free <ChevronRight className="ml-2" />
//             </Button>
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="py-16 max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
//         <div className="container mx-auto px-6">
//           <h2 className="text-3xl font-bold text-center mb-12">
//             Join the Community and Grow Together
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {[
//               {
//                 icon: <Star className="w-8 h-8 mb-4 text-blue-600" />,
//                 title: "Categorized Questions",
//                 description:
//                   "Explore questions by category (HTML, Java, JavaScript, CSS, etc.) and role (Frontend, Backend, Cybersecurity).",
//               },
//               {
//                 icon: <Heart className="w-8 h-8 mb-4 text-blue-600" />,
//                 title: "Difficulty Levels",
//                 description:
//                   "Practice questions tailored to your skill level (Easy, Medium, Hard).",
//               },
//               {
//                 icon: <Check className="w-8 h-8 mb-4 text-blue-600" />,
//                 title: "Real-World Examples",
//                 description:
//                   "Learn with practical code examples, best answers, and explanations.",
//               },
//               {
//                 icon: <Code className="w-8 h-8 mb-4 text-blue-600" />,
//                 title: "Daily Coding Challenges",
//                 description:
//                   "Practice coding and run your code directly on our platform.",
//               },
//             ].map((feature, index) => (
//               <Card
//                 key={index}
//                 className="hover:shadow-lg transition-shadow text-center p-6"
//               >
//                 <div className="flex justify-center">{feature.icon}</div>
//                 <CardTitle className="text-xl font-semibold mb-2">
//                   {feature.title}
//                 </CardTitle>
//                 <CardDescription>{feature.description}</CardDescription>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Companies Section */}
//       <section className="bg-gray-50 dark:bg-gray-800 py-16">
//         <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
//           <h2 className="text-3xl font-bold text-center mb-12">
//             Real Interview Questions from Top Companies
//           </h2>
//           <p className="text-lg text-center text-gray-600 mb-8">
//             Join the community and explore interview questions shared by
//             professionals working at top companies like Amazon, Apple, PayPal,
//             Uber, and more.
//           </p>
//           <Carousel className="w-full">
//             <CarouselContent>
//               {[
//                 { logo: "/amazon-logo.png", alt: "Amazon Logo" },
//                 { logo: "/apple-logo.png", alt: "Apple Logo" },
//                 { logo: "/paypal-logo.png", alt: "PayPal Logo" },
//                 { logo: "/uber-logo.png", alt: "Uber Logo" },
//                 { logo: "/google-logo.png", alt: "Google Logo" },
//                 { logo: "/microsoft-logo.png", alt: "Microsoft Logo" },
//                 { logo: "/netflix-logo.png", alt: "Netflix Logo" },
//                 { logo: "/facebook-logo.png", alt: "Facebook Logo" },
//               ].map((company, index) => (
//                 <CarouselItem key={index} className="md:basis-1/4 lg:basis-1/6">
//                   <div className="flex justify-center items-center p-4">
//                     <Image
//                       src={company.logo}
//                       alt={company.alt}
//                       width={120}
//                       height={60}
//                       className="object-contain grayscale hover:grayscale-0 transition-all duration-300"
//                     />
//                   </div>
//                 </CarouselItem>
//               ))}
//             </CarouselContent>
//           </Carousel>
//         </div>
//       </section>

//       {/* Language-Specific Interviews Section */}
//       <section className="bg-gray-50 dark:bg-gray-800 py-16">
//         <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
//           <h2 className="text-3xl font-bold text-center mb-12">
//             Master Language-Specific Interviews
//           </h2>
//           <Carousel className="w-full">
//             <CarouselContent>
//               {tech.map((tech, index) => (
//                 <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/4">
//                   <Card className="hover:shadow-lg transition-shadow text-center p-6 flex flex-col items-center">
//                     <div className="flex justify-center border w-fit p-3 rounded-md mb-3">
//                       <Image
//                         src={tech.icon}
//                         alt="tech_icon"
//                         width={50}
//                         height={50}
//                         className="text-red-500"
//                       />
//                     </div>
//                     <CardTitle className="text-xl font-semibold mb-2">
//                       {tech.title}
//                     </CardTitle>
//                     <CardDescription className="text-sm mb-4">
//                       {tech.description}
//                     </CardDescription>
//                     <div className="flex justify-center space-x-4">
//                       <div className="flex items-center">
//                         <Heart className="w-5 h-5 text-red-500" />
//                         <span className="ml-2 text-sm">{tech.likes}</span>
//                       </div>
//                       <div className="flex items-center">
//                         <Code className="w-5 h-5 text-blue-600" />
//                         <span className="ml-2 text-sm">
//                           {tech.questions} Questions
//                         </span>
//                       </div>
//                     </div>
//                   </Card>
//                 </CarouselItem>
//               ))}
//             </CarouselContent>
//           </Carousel>
//         </div>
//       </section>

//       {/* Role-Based Interviews Section */}
//       <section className="py-16">
//         <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
//           <h2 className="text-3xl font-bold text-center mb-12">
//             Ace Role-Based Interviews
//           </h2>
//           <Carousel className="w-full">
//             <CarouselContent>
//               {professions.map((tech, index) => (
//                 <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/4">
//                   <Card className="hover:shadow-lg transition-shadow text-center p-6 flex flex-col items-center">
//                     <div className="flex justify-center border w-fit p-3 rounded-md mb-3">
//                       <Image
//                         src={tech.icon}
//                         alt="tech_icon"
//                         width={50}
//                         height={50}
//                         className="text-red-500"
//                       />
//                     </div>
//                     <CardTitle className="text-xl font-semibold mb-2">
//                       {tech.title}
//                     </CardTitle>
//                     <CardDescription className="text-sm mb-4">
//                       {tech.description}
//                     </CardDescription>
//                     <div className="flex justify-center space-x-4">
//                       <div className="flex items-center">
//                         <Heart className="w-5 h-5 text-red-500" />
//                         <span className="ml-2 text-sm">{tech.likes}</span>
//                       </div>
//                       <div className="flex items-center">
//                         <Code className="w-5 h-5 text-blue-600" />
//                         <span className="ml-2 text-sm">
//                           {tech.questions} Questions
//                         </span>
//                       </div>
//                     </div>
//                   </Card>
//                 </CarouselItem>
//               ))}
//             </CarouselContent>
//           </Carousel>
//         </div>
//       </section>

//       {/* Code Challenge Section */}
//       <section className="py-16 mx-auto px-4 md:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800">
//         <div className="container mx-auto px-6">
//           <h2 className="text-3xl font-bold text-center mb-12">
//             Daily Coding Challenges
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             <div className="flex justify-center">
//               <Image
//                 src="/code-challenge-demo.png"
//                 alt="Code Challenge Demo"
//                 width={500}
//                 height={300}
//                 className="rounded-lg shadow-lg"
//               />
//             </div>
//             <div className="flex flex-col justify-center">
//               <h3 className="text-2xl font-bold mb-4">
//                 Practice Coding Directly on Our Platform
//               </h3>
//               <p className="text-gray-700 mb-6">
//                 Solve daily coding challenges, run your code, and get instant
//                 feedback without switching tools. Perfect for sharpening your
//                 skills and preparing for technical interviews.
//               </p>
//               <Button className="w-fit bg-blue-600 hover:bg-blue-700">
//                 Try a Challenge <ChevronRight className="ml-2" />
//               </Button>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Sample Interview Question Section */}
//       <section className="py-16">
//         <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
//           <h2 className="text-3xl font-bold text-center mb-6">
//             Sample Interview Question
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             <Card className="hover:shadow-lg transition-shadow p-6">
//               <CardTitle className="text-xl font-semibold mb-4">
//                 Question: Explain the concept of closures in JavaScript.
//               </CardTitle>
//               <CardDescription className="text-gray-700 mb-4">
//                 <div className="flex items-center gap-2 mb-4">
//                   <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-100">
//                     JavaScript
//                   </span>
//                   <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
//                     Technical
//                   </span>
//                   <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-100">
//                     Medium
//                   </span>
//                 </div>
//                 <strong>Best Answer:</strong> Closures are functions that retain
//                 access to their lexical scope even when executed outside that
//                 scope. They are useful for data encapsulation and creating
//                 private variables.
//               </CardDescription>
//               <CardContent>
//                 <CodeHighlighter code={samplecode} language="javascript" />
//               </CardContent>
//             </Card>
//             <div className="flex flex-col justify-center">
//               <h3 className="text-2xl font-bold mb-4">
//                 Contribute to the Community
//               </h3>
//               <p className="text-gray-700 mb-6">
//                 Share real interview questions from your experience and help
//                 others in their job search. Together, we can build a stronger
//                 community of job seekers.
//               </p>
//               <Button className="w-fit bg-blue-600 hover:bg-blue-700">
//                 Share Your Question <ChevronRight className="ml-2" />
//               </Button>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Testimonials Section */}
//       <section className="py-16 bg-gray-50 dark:bg-gray-800">
//         <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
//           <h2 className="text-3xl font-bold text-center mb-12">
//             What Our Users Say
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {[
//               {
//                 name: "John Doe",
//                 role: "Frontend Developer",
//                 quote: "This platform helped me land my dream job!",
//                 rating: 5,
//               },
//               {
//                 name: "Jane Smith",
//                 role: "Fullstack Developer",
//                 quote: "The questions are well-structured and practical.",
//                 rating: 5,
//               },
//               {
//                 name: "Alex Johnson",
//                 role: "Backend Developer",
//                 quote: "The mock interviews are a game-changer.",
//                 rating: 5,
//               },
//             ].map((testimonial, index) => (
//               <Card
//                 key={index}
//                 className="hover:shadow-lg transition-shadow p-6"
//               >
//                 <div className="flex items-center mb-4">
//                   <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
//                     <span className="text-xl font-bold">
//                       {testimonial.name[0]}
//                     </span>
//                   </div>
//                   <div className="ml-4">
//                     <CardTitle className="text-lg">
//                       {testimonial.name}
//                     </CardTitle>
//                     <CardDescription>{testimonial.role}</CardDescription>
//                   </div>
//                 </div>
//                 <CardContent>
//                   <p className="text-gray-700 mb-4">{testimonial.quote}</p>
//                   <div className="flex items-center">
//                     {[...Array(testimonial.rating)].map((_, i) => (
//                       <Star
//                         key={i}
//                         className="w-5 h-5 text-yellow-500 fill-yellow-500"
//                       />
//                     ))}
//                   </div>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Call-to-Action Section */}
//       <section className="bg-gradient-to-r from-blue-500 to-purple-600 py-20 text-white">
//         <div className="container mx-auto px-6 text-center">
//           <h2 className="text-4xl font-bold mb-4">Start Preparing Today!</h2>
//           <p className="text-xl mb-8">
//             Join thousands of developers who aced their interviews with us.
//           </p>
//           <div className="space-x-4">
//             <Button className="bg-white text-blue-600 hover:bg-gray-100">
//               Sign Up Now <ChevronRight className="ml-2" />
//             </Button>
//             <Button
//               variant="outline"
//               className="text-white border-white hover:bg-white/10"
//             >
//               Explore Questions
//             </Button>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default HomePage;

