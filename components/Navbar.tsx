"use client";
import Link from "next/link";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { ThemeToggle } from "./ThemeToggle";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  useAuth,
  UserButton,
} from "@clerk/nextjs";

const Navbar = () => {
  const { isSignedIn } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false); // State for mobile menu

  // Toggle mobile menu
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  return (
    <nav className="shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/">
              <h1 className=" text-2xl font-bold">
                Interview <span className=" text-primary">Hunter</span>
              </h1>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            <Link href="/about" className=" px-3 py-2">
              About
            </Link>
            <Link href="/contact" className=" px-3 py-2">
              Contact
            </Link>
            <Link href="/blog" className=" px-3 py-2">
              Blog
            </Link>

            {isSignedIn ? (
              <>
                <Link href="/interview" className=" px-3 py-2">
                  Interview
                </Link>
                <Link href="/interview" className=" px-3 py-2">
                  My Favorites
                </Link>
                <SignedIn>
                  <UserButton />
                </SignedIn>
              </>
            ) : (
              <>
                <SignedOut>
                  <SignInButton>
                    <Button>Sign In</Button>
                  </SignInButton>
                </SignedOut>
              </>
            )}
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

      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              href="/about"
              className="block  px-3 py-2"
              onClick={toggleMenu}
            >
              About
            </Link>
            <Link
              href="/contact"
              className="block t px-3 py-2"
              onClick={toggleMenu}
            >
              Contact
            </Link>
            <Link
              href="/blog"
              className="block  px-3 py-2"
              onClick={toggleMenu}
            >
              Blog
            </Link>
            {true ? (
              <>
                <Link href="/interview" className="block t px-3 py-2">
                  Interview
                </Link>
                <div className="px-3 py-2"></div>
              </>
            ) : (
              <>
                <Link href="/sign-in" className="block  px-3 py-2">
                  Sign In
                </Link>
                <Link href="/sign-up" className="block e px-4 py-2 rounded-md ">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
