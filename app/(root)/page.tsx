import React from "react";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import {
  Card,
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
  Briefcase,
  Terminal,
  Code2,
  User,
} from "lucide-react";
import { professions, tech } from "@/constants";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Link from "next/link";
import InterviewTypeCard from "@/components/InterviewTypeCard";

export const metadata: Metadata = {
  title: "DevVlt: Ultimate Interview Prep for Developers",
  description:
    "Master coding challenges & role-specific interview questions. Start free with DevVlt today!",
  keywords:
    "interview prep, coding challenges, developer jobs, tech interviews",
  openGraph: {
    title: "DevVlt: Your Ultimate Interview Prep Hub",
    description:
      "Ace tech interviews with tailored questions and coding practice. Join now!",
    url: "https://devvlt.com/",
    type: "website",
    images: [
      {
        url: "https://devvlt.com/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "DevVlt Landing Page",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DevVlt: Ultimate Interview Prep",
    description:
      "Prep for tech interviews with DevVlt’s coding & question vault!",
    images: "https://devvlt.com/images/og-default.jpg",
  },
  robots: "index, follow",
};

const HomePage = () => {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen antialiased">
      {/* Hero Section */}
      <section className="relative w-full flex flex-col items-center justify-center text-center px-4 pt-32 pb-20 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 opacity-90 z-0" />
        <div className="absolute inset-0 bg-[url('/grid-pattern.png')] opacity-10 animate-pulse z-10" />
        <div className="absolute w-[800px] h-[800px] bg-gradient-to-r from-orange-400 via-purple-500 to-indigo-600 rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 blur-[150px] opacity-50 animate-spin-slow z-0" />

        {/* Content */}
        <div className="relative z-20 max-w-4xl mx-auto">
          <p className="text-white text-lg md:text-xl font-medium mb-4 animate-fade-in uppercase tracking-tight">
            Discover Your Path to Success
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 tracking-tight leading-tight animate-fade-in-up">
            Your Ultimate Interview Prep Hub
          </h1>
          <p className="text-gray-100 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up delay-200">
            Master role-specific questions, Language--specific questions, and
            coding challenges with detailed answers and real-world examples.
            Start today! 🚀
          </p>
          <Button
            asChild
            className="bg-white text-indigo-600 hover:bg-indigo-50 px-8 py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 animate-fade-in-up delay-400 "
          >
            <Link href="/interview">
              Get Started Free <ChevronRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      {/* <section className="py-20 max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
  <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-800 dark:text-white">
    Unlock Your Interview Superpowers
  </h2>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
    {[
      {
        href: "/interview/by-profession",
        icon: <User className="w-10 h-10 text-indigo-500" />,
        title: "Role-Based Questions",
        description:
          "Practice tailored questions for software engineers, data analysts, product managers, and more.",
      },
      {
        href: "/interview/language-specific",
        icon: <Code2 className="w-10 h-10 text-indigo-500" />,
        title: "Language-Specific",
        description:
          "Sharpen your skills with interview questions in JavaScript, Python, Java, C++, and other languages.",
      },
      {
        href: "/code-challenge",
        icon: <Terminal className="w-10 h-10 text-indigo-500" />,
        title: "Code Challenges",
        description:
          "Solve coding tasks of all levels—improve logic, speed, and problem-solving skills.",
      },
      {
        href: "/interview",
        icon: <Briefcase className="w-10 h-10 text-indigo-500" />,
        title: "Real Interviews",
        description:
          "Access real interview questions from top tech companies to prepare with confidence.",
      },
    ].map((feature, index) => (
      <a
        key={index}
        href={feature.href}
        className="group block rounded-2xl p-6 bg-white dark:bg-gray-800 shadow-sm 
                  hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
      >
        <div className="flex justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
          {feature.icon}
        </div>
        <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white text-center">
          {feature.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
          {feature.description}
        </p>
        <div className="mt-4 text-center">
          <span className="inline-block text-sm font-medium text-indigo-600 dark:text-indigo-400 group-hover:underline">
            Learn More →
          </span>
        </div>
      </a>
    ))}
  </div>


</section> */}

      <section className="py-20 max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-800 dark:text-white">
          Unlock Your Interview Superpowers
        </h2>
        <InterviewTypeCard />
      </section>

      {/* Language-Specific Section */}

      <section className="py-20 bg-gray-100 dark:bg-gray-800">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">
            Master Your Tech Stack
          </h2>

          <Carousel className="w-full">
            <CarouselContent>
              {tech.map((tech, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/4">
                  <Link
                    href={`/interview/language-specific/${tech.category}`}
                    className="block group"
                  >
                    <Card className="hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-700 rounded-xl p-6 h-full">
                      <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                        <Image
                          src={tech.icon}
                          alt={tech.title}
                          width={60}
                          height={60}
                        />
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
                          <span className="ml-2 text-sm">
                            {tech.questions} Qs
                          </span>
                        </div>
                      </div>
                    </Card>
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>

{/* Role-Based Section */}
<section className="py-20">
  <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">
      Ace Role-Based Interviews
    </h2>
    <Carousel className="w-full">
      <CarouselContent>
        {professions.map((tech, index) => (
          <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/4">
            <Link
              href={`/interview/by-profession/${tech.category}`} // add href in your professions array, e.g. { title: "Frontend Developer", href: "/interview/frontend", ... }
              className="block group"
            >
              <Card className="hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-700 rounded-xl p-6 h-full">
                <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Image
                    src={tech.icon}
                    alt={tech.title}
                    width={60}
                    height={60}
                  />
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
                    <span className="ml-2 text-sm">
                      {tech.questions} Qs
                    </span>
                  </div>
                </div>
              </Card>
            </Link>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  </div>
</section>



      {/* Code Challenge Section */}
      <section className="py-20 bg-gray-100 dark:bg-gray-800">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="/images/company/coding.png"
                alt="Code Challenge Demo"
                width={500}
                height={300}
                className="rounded-xl shadow-2xl hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex flex-col justify-center">
              <h3 className="text-xl md:text-2xl font-bold mb-4 text-gray-800 dark:text-white">
                Master{" "}
                <span className="text-purple-600">Coding Challenges</span>, Ace
                Your Interviews!
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 text-sm md:text-base">
                Solve real-world coding problems asked by top companies,
                tailored to all skill levels—easy, medium, and hard. Code
                directly on our platform and practice the most common interview
                questions. Sharpen your skills, build confidence, and get ready
                to land your dream job! 🚀
              </p>
              <Button
                asChild
                className="w-fit bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-full text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Link href="/code-challenge">
                  Try a Challenge <ChevronRight className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Question Section */}
      <section className="py-20">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 bg-white dark:bg-gray-800 rounded-xl p-6 order-2">
              <CardTitle className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
                Q: Explain JavaScript Closures
              </CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-300 mb-4">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                    JavaScript
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Technical
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-pink-100 text-pink-800">
                    Medium
                  </span>
                </div>
                <strong>Answer:</strong> Closures are functions that retain
                access to their lexical scope, ideal for encapsulation.
              </CardDescription>
              <CardContent>
                <Image
                  src="/images/code.png"
                  alt="code"
                  width={600}
                  height={500}
                  className="object-cover"
                />
              </CardContent>
            </Card>
            <div className="flex flex-col justify-center">
              <h3 className="text-xl md:text-2xl font-bold mb-4 text-gray-800 dark:text-white">
                Your Ultimate <span className="text-purple-600">Interview</span>{" "}
                Prep Hub!
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 text-sm md:text-base">
                Explore most common interview questions tailored by
                role—Front-end, Full-stack, DevOps, and more—and
                language-specific challenges like JavaScript, Java, Python,
                HTML, and CSS. Each question comes with detailed answers,
                difficulty levels, and code snippets, and is categorized by
                type: Technical, Coding, Behavioral, and more.
              </p>
              <div className="md:flex space-y-3 md:space-y-0   gap-4">
                <Button
                  asChild
                  className="w-fit bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-full text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Link href="/interview">
                    Explore Questions <ChevronRight className="ml-2" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="w-fit px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Link href="/interview/by-profession/new">
                    Share a Question <ChevronRight className="ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-100 dark:bg-gray-800">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">
            What Our Users Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Aditi 	Kamal",
                role: "Frontend Dev",
                quote:
                  "This got me so pumped for my interview—I nailed it and got the offer!",
                rating: 5,
              },
              {
                name: "Amanuel Zegeye",
                role: "Fullstack Dev",
                quote:
                  "Everything’s laid out so clearly, it’s like having a cheat sheet for success.",
                rating: 5,
              },
              {
                name: "Tizita Seifu ",
                role: "Backend Dev",
                quote:
                  "Practicing here made me feel unstoppable—totally aced my tech rounds!",
                rating: 5,
              },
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
                    <CardTitle className="text-lg text-gray-800 dark:text-white">
                      {testimonial.name}
                    </CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-300">
                      {testimonial.role}
                    </CardDescription>
                  </div>
                </div>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-yellow-400"
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Companies Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 text-gray-800 dark:text-white">
            Where Our Community Thrives
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto text-base md:text-lg">
            Our platform has helped thousands of developers land roles at
            top-tier companies worldwide. Explore real interview questions from
            industry leaders and join a community that’s shaping the future of
            tech.
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-6">
            {[
              { logo: "/images/company/amazon.svg", alt: "Amazon" },
              { logo: "/images/company/apple.svg", alt: "Apple" },
              { logo: "/images/company/paypal.svg", alt: "PayPal" },
              { logo: "/images/company/uber.svg", alt: "Uber" },
              { logo: "/images/company/google.svg", alt: "Google" },
              { logo: "/images/company/microsoft.svg", alt: "Microsoft" },
              { logo: "/images/company/netflix.svg", alt: "Netflix" },
              { logo: "/images/company/facebook.svg", alt: "Meta" },
              { logo: "/images/company/tesla.svg", alt: "Tesla" },
              { logo: "/images/company/linkedin.svg", alt: "LinkedIn" },
              { logo: "/icons/social/twitter.png", alt: "Twitter" },
            ].map((company, index) => (
              <div key={index} className="flex justify-center items-center p-4">
                <Image
                  src={company.logo}
                  alt={company.alt}
                  width={40}
                  height={40}
                  className="object-contain grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
                />
              </div>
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
            <Button
              asChild
              className="border px-8 py-2 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-indigo-50 hover:text-black"
            >
              <Link href="/interview">Explore Questions</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
