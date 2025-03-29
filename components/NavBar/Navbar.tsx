"use client";
import React, { useState } from "react";
import Link from "next/link";

import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import { ThemeToggle } from "../ThemeToggle";
import { Button } from "../ui/button";
import { Vault } from "lucide-react";

interface NavbarProps {
  role?: string; // Role passed from the server
}

const Navbar = ({ role }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isInterviewDropdownOpen, setIsInterviewDropdownOpen] = useState(false);

  // Toggle mobile menu
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleInterviewDropdown = () => {
    setIsInterviewDropdownOpen(!isInterviewDropdownOpen);
  };

  const closeDropdown = () => {
    setIsInterviewDropdownOpen(false);
  };

  return (
    <nav className="shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          {/* <div className="flex items-center">
            <Link href="/">
              <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-500 to-purple-600 dark:from-blue-300 dark:to-purple-400 bg-clip-text text-transparent">
                Interview Hunter
              </h1>
            </Link>
          </div> */}
          <div className="flex items-center space-x-3">
            <Link href="/">
              <div className="flex items-center group ">
                {/* Logo Icon - Styled Vault */}
                <div className="relative mr-3">
                  <div className="w-12 h-12 flex items-center justify-center mt1\">
                    <Vault
                      className="w-10 h-10 text-blue-600 dark:text-blue-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-all duration-300 ease-in-out transform group-hover:scale-110 group-hover:rotate-12"
                      strokeWidth={2.5}
                    />
                    {/* <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-90 group-hover:scale-105"></div> */}
                  </div>
                </div>

                {/* Logo Text */}
                <div className="flex flex-col">
                  <h1 className="text-2xl font-semibold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 group-hover:from-purple-600 group-hover:to-blue-600 transition-all duration-300 ease-in-out">
                    De
                    <span className="font-extrabold text-3xl tracking-tight">
                      V
                    </span>
                    lt
                  </h1>
                  <span className=" hidden lg:block text-[11px] font-medium text-gray-600 dark:text-gray-300 tracking-widest uppercase -mt-2 group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors duration-300">
                    Developer Interview Vault
                  </span>
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Role-Based Menu Items */}
            {role === "admin" && (
              <>
                <Link
                  href="/admin"
                  className="px-3 py-2 font-semibold relative group text-sm"
                >
                  Admin
                  <span className="absolute left-0 bottom-0 h-0.5 bg-primary w-0 transition-all duration-300 group-hover:w-full"></span>
                </Link>
                <Link
                  href="/hub"
                  className="px-3 py-2 font-semibold relative group text-sm"
                >
                  My Hub
                  <span className="absolute left-0 bottom-0 h-0.5 bg-primary w-0 transition-all duration-300 group-hover:w-full"></span>
                </Link>
                <div className="relative">
                  <button
                    onClick={toggleInterviewDropdown}
                    className="px-3 py-2 focus:outline-none flex items-center font-semibold text-sm"
                  >
                    Interview Prep
                    <svg
                      className={`ml-2 h-4 w-4 transition-transform ${
                        isInterviewDropdownOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  {isInterviewDropdownOpen && (
                    <div className="absolute mt-2 w-64 bg-white dark:bg-gray-800 shadow-lg rounded-lg z-50">
                      <Link
                        href="/interview/by-profession"
                        onClick={closeDropdown}
                        className="block px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <p className="font-semibold text-sm mb-1">Role-Based</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Questions tailored for specific roles like Frontend,
                          Backend, and Full-Stack Developers.
                        </p>
                      </Link>
                      <hr />
                      <Link
                        href="/interview/language-specific"
                        onClick={closeDropdown}
                        className="block px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <p className="font-semibold text-sm mb-1">
                          Language-Specific{" "}
                        </p>
                        <p className="text-xs  text-gray-500 dark:text-gray-400">
                          Questions focused on programming languages like
                          JavaScript, Python, and more.
                        </p>
                      </Link>
                    </div>
                  )}
                </div>
                {/* <Link href="/interview" className="px-3 py-2">
                  Interview
                </Link> */}
                <Link
                  href="/code-challenge"
                  className="px-3 py-2 font-semibold relative group text-sm"
                >
                  Code Challenge
                  <span className="absolute left-0 bottom-0 h-0.5 bg-primary w-0 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </>
            )}

            {role === "user" && (
              <>
                <Link
                  href="/hub"
                  className="px-3 py-2 font-semibold relative group text-sm"
                >
                  My Hub
                  <span className="absolute left-0 bottom-0 h-0.5 bg-primary w-0 transition-all duration-300 group-hover:w-full"></span>
                </Link>
                <div className="relative">
                  <button
                    onClick={toggleInterviewDropdown}
                    className="px-3 py-2 focus:outline-none flex items-center  text-sm font-semibold "
                  >
                    Interview Prep
                    <svg
                      className={`ml-2 h-4 w-4 transition-transform ${
                        isInterviewDropdownOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  {isInterviewDropdownOpen && (
                    <div className="absolute mt-2 w-64 bg-white dark:bg-gray-800 shadow-lg rounded-lg z-50">
                      <Link
                        href="/interview/by-profession"
                        onClick={closeDropdown}
                        className="block px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <p className="font-semibold text-sm">Role-Based</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Questions tailored for specific roles like Frontend,
                          Backend, and Full-Stack Developers.
                        </p>
                      </Link>
                      <Link
                        href="/interview/language-specific"
                        onClick={closeDropdown}
                        className="block px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <p className="font-semibold text-sm">
                          Language-Specific{" "}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Questions focused on programming languages like
                          JavaScript, Python, and more.
                        </p>
                      </Link>
                    </div>
                  )}
                </div>
                <Link
                  href="/code-challenge"
                  className="px-3 py-2 text-sm font-semibold"
                >
                  Code Challenge
                </Link>
                <Link
                  href="/favorites"
                  className="px-3 py-2 text-sm font-semibold"
                >
                  My Favorites
                </Link>
              </>
            )}
            <Link
              href="/blog"
              className="px-3 py-2 font-semibold relative group text-sm"
            >
              Blog
              <span className="absolute left-0 bottom-0 h-0.5 bg-primary w-0 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <ThemeToggle />
            {/* User Button or Sign In */}
            <SignedIn>
              <UserButton />
            </SignedIn>
            <SignedOut>
              <SignInButton>
                <Button>Sign In</Button>
              </SignInButton>
            </SignedOut>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex gap-3 items-center md:hidden">
            <ThemeToggle />
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md focus:outline-none"
              onClick={toggleMenu}
            >
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16m-7 6h7"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {/* Role-Based Mobile Menu Items */}
            {role === "admin" && (
              <>
                <Link
                  href="/admin"
                  className="block px-3 py-2 text-sm"
                  onClick={toggleMenu}
                >
                  Admin
                </Link>
                <Link
                  href="/interview/by-profession"
                  className="block px-3 py-2 text-sm"
                  onClick={toggleMenu}
                >
                  Role-Based Questions
                </Link>
                <Link
                  href="/interview/language-specific"
                  className="block px-3 py-2 text-sm"
                  onClick={toggleMenu}
                >
                  Language-Specific Questions
                </Link>
                <Link
                  href="/code-challenge"
                  className="block px-3 py-2 text-sm"
                  onClick={toggleMenu}
                >
                  Code Challenge
                </Link>
                <Link
                  href="/hub"
                  className="block px-3 py-2 text-sm"
                  onClick={toggleMenu}
                >
                  My Hub
                </Link>
              </>
            )}

            {role === "user" && (
              <>
                <Link
                  href="/interview/by-profession"
                  className="block px-3 py-2 text-sm"
                  onClick={toggleMenu}
                >
                  Role-Based Questions
                </Link>
                <Link
                  href="/interview/language-specific"
                  className="block px-3 py-2 text-sm"
                  onClick={toggleMenu}
                >
                  Language-Specific Questions
                </Link>
                <Link
                  href="/code-challenge"
                  className="block px-3 py-2 text-sm"
                  onClick={toggleMenu}
                >
                  Code Challenge
                </Link>
                <Link
                  href="/hub"
                  className="block px-3 py-2 text-sm"
                  onClick={toggleMenu}
                >
                  My Hub
                </Link>
              </>
            )}
            <Link
              href="/blog"
              className="block px-3 py-2 text-sm"
              onClick={toggleMenu}
            >
              Blog
            </Link>
            {/* User Button or Sign In */}
            <SignedIn>
              <div className="px-3 py-2">
                <UserButton afterSignOutUrl="/" />
              </div>
            </SignedIn>
            <SignedOut>
              <SignInButton>
                <Button className="w-full">Sign In</Button>
              </SignInButton>
            </SignedOut>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
