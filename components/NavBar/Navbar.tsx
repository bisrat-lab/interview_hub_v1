"use client";
import React, { useState } from "react";
import Link from "next/link";

import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import { ThemeToggle } from "../ThemeToggle";
import { Button } from "../ui/button";

interface NavbarProps {
  role?: string; // Role passed from the server
}

const Navbar = ({ role }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
              <h1 className="text-2xl font-bold">
                Interview <span className="text-primary">Hunter</span>
              </h1>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            <Link href="/about" className="px-3 py-2">
              About
            </Link>
            <Link href="/contact" className="px-3 py-2">
              Contact
            </Link>
            <Link href="/blog" className="px-3 py-2">
              Blog
            </Link>

            {/* Role-Based Menu Items */}
            {role === "admin" && (
              <>
                <Link href="/admin" className="px-3 py-2">
                  Admin
                </Link>
                <Link href="/favorites" className="px-3 py-2">
                  My Favorites
                </Link>
              </>
            )}

            {role === "user" && (
              <>
                <Link href="/interview" className="px-3 py-2">
                  Interview
                </Link>
                <Link href="/favorites" className="px-3 py-2">
                  My Favorites
                </Link>
              </>
            )}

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
            <Link
              href="/about"
              className="block px-3 py-2"
              onClick={toggleMenu}
            >
              About
            </Link>
            <Link
              href="/contact"
              className="block px-3 py-2"
              onClick={toggleMenu}
            >
              Contact
            </Link>
            <Link href="/blog" className="block px-3 py-2" onClick={toggleMenu}>
              Blog
            </Link>

            {/* Role-Based Mobile Menu Items */}
            {role === "admin" && (
              <>
                <Link
                  href="/admin"
                  className="block px-3 py-2"
                  onClick={toggleMenu}
                >
                  Admin
                </Link>
                <Link
                  href="/favorites"
                  className="block px-3 py-2"
                  onClick={toggleMenu}
                >
                  My Favorites
                </Link>
              </>
            )}

            {role === "user" && (
              <>
                <Link
                  href="/interview"
                  className="block px-3 py-2"
                  onClick={toggleMenu}
                >
                  Interview
                </Link>
                <Link
                  href="/favorites"
                  className="block px-3 py-2"
                  onClick={toggleMenu}
                >
                  My Favorites
                </Link>
              </>
            )}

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
