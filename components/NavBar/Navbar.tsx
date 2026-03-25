"use client";
import React, { useState } from "react";
import Link from "next/link";

import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import { ThemeToggle } from "../ThemeToggle";
import { Button } from "../ui/button";
import { Code2, ChevronDown, Menu, X } from "lucide-react";
import CreditBalance from "../billing/CreditBalance";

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
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <Link href="/" className="group">
              <div className="flex items-center gap-3">
                {/* Logo Icon - Modern Code Icon */}
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shadow-md group-hover:shadow-xl group-hover:scale-105 transition-all duration-300">
                    <Code2 className="w-7 h-7 text-white" strokeWidth={2.5} />
                  </div>
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/30 to-accent/30 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300 -z-10" />
                </div>

                {/* Logo Text */}
                <div className="flex flex-col">
                  <h1 className="text-2xl font-bold tracking-tight">
                    <span className="gradient-text">De</span>
                    <span className="text-3xl font-extrabold gradient-text">V</span>
                    <span className="gradient-text">lt</span>
                  </h1>
                  <span className="hidden lg:block text-[10px] font-semibold text-muted-foreground tracking-[0.2em] uppercase -mt-1.5">
                    Developer Interview Vault
                  </span>
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {/* Role-Based Menu Items */}
            {role === "admin" && (
              <>
                <Link
                  href="/admin"
                  className="px-4 py-2 rounded-lg text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 transition-all duration-200 relative group"
                >
                  Admin
                </Link>
                <Link
                  href="/hub"
                  className="px-4 py-2 rounded-lg text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 transition-all duration-200"
                >
                  My Hub
                </Link>
                <div className="relative">
                  <button
                    onClick={toggleInterviewDropdown}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 transition-all duration-200 flex items-center gap-1 focus:outline-none"
                  >
                    Interview Prep
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isInterviewDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isInterviewDropdownOpen && (
                    <div className="absolute top-full mt-2 w-80 glass rounded-2xl border-2 border-border/50 shadow-2xl backdrop-blur-xl overflow-hidden z-50 animate-fade-in-up">
                      <Link
                        href="/interview/by-profession"
                        onClick={closeDropdown}
                        className="block px-5 py-4 hover:bg-primary/5 transition-all duration-200 group"
                      >
                        <p className="font-semibold text-sm mb-1 text-foreground group-hover:gradient-text transition-all">
                          Role-Based Questions
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          Questions tailored for specific roles like Frontend, Backend, and Full-Stack Developers.
                        </p>
                      </Link>
                      <div className="h-px bg-border/50" />
                      <Link
                        href="/interview/language-specific"
                        onClick={closeDropdown}
                        className="block px-5 py-4 hover:bg-primary/5 transition-all duration-200 group"
                      >
                        <p className="font-semibold text-sm mb-1 text-foreground group-hover:gradient-text transition-all">
                          Language-Specific Questions
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          Questions focused on programming languages like JavaScript, Python, and more.
                        </p>
                      </Link>
                      <div className="h-px bg-border/50" />
                      <Link
                        href="/ai/job-prep"
                        onClick={closeDropdown}
                        className="block px-5 py-4 hover:bg-primary/5 transition-all duration-200 group"
                      >
                        <p className="font-semibold text-sm mb-1 text-foreground group-hover:gradient-text transition-all">
                          AI Job Prep
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          Get personalized interview prep powered by AI for any job description.
                        </p>
                      </Link>
                      <div className="h-px bg-border/50" />
                      <Link
                        href="/ai/interview"
                        onClick={closeDropdown}
                        className="block px-5 py-4 hover:bg-primary/5 transition-all duration-200 group"
                      >
                        <p className="font-semibold text-sm mb-1 text-foreground group-hover:gradient-text transition-all flex items-center gap-2">
                          AI Interview Simulation
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary/20 text-primary border border-primary/30">
                            NEW
                          </span>
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          Practice with AI-powered mock interviews. Get real-time feedback and improve your skills.
                        </p>
                      </Link>
                      <div className="h-px bg-border/50" />
                      <Link
                        href="/ai/interview/history"
                        onClick={closeDropdown}
                        className="block px-5 py-4 hover:bg-primary/5 transition-all duration-200 group"
                      >
                        <p className="font-semibold text-sm mb-1 text-foreground group-hover:gradient-text transition-all">
                          Interview History
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          View your past AI interview sessions and performance reports.
                        </p>
                      </Link>
                    </div>
                  )}
                </div>
                <Link
                  href="/code-challenge"
                  className="px-4 py-2 rounded-lg text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 transition-all duration-200"
                >
                  Code Challenge
                </Link>
              </>
            )}

            {role === "user" && (
              <>
                <Link
                  href="/hub"
                  className="px-4 py-2 rounded-lg text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 transition-all duration-200"
                >
                  My Hub
                </Link>
                <div className="relative">
                  <button
                    onClick={toggleInterviewDropdown}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 transition-all duration-200 flex items-center gap-1 focus:outline-none"
                  >
                    Interview Prep
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isInterviewDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isInterviewDropdownOpen && (
                    <div className="absolute top-full mt-2 w-80 glass rounded-2xl border-2 border-border/50 shadow-2xl backdrop-blur-xl overflow-hidden z-50 animate-fade-in-up">
                      <Link
                        href="/interview/by-profession"
                        onClick={closeDropdown}
                        className="block px-5 py-4 hover:bg-primary/5 transition-all duration-200 group"
                      >
                        <p className="font-semibold text-sm mb-1 text-foreground group-hover:gradient-text transition-all">
                          Role-Based Questions
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          Questions tailored for specific roles like Frontend, Backend, and Full-Stack Developers.
                        </p>
                      </Link>
                      <div className="h-px bg-border/50" />
                      <Link
                        href="/interview/language-specific"
                        onClick={closeDropdown}
                        className="block px-5 py-4 hover:bg-primary/5 transition-all duration-200 group"
                      >
                        <p className="font-semibold text-sm mb-1 text-foreground group-hover:gradient-text transition-all">
                          Language-Specific Questions
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          Questions focused on programming languages like JavaScript, Python, and more.
                        </p>
                      </Link>
                      <div className="h-px bg-border/50" />
                      <Link
                        href="/ai/job-prep"
                        onClick={closeDropdown}
                        className="block px-5 py-4 hover:bg-primary/5 transition-all duration-200 group"
                      >
                        <p className="font-semibold text-sm mb-1 text-foreground group-hover:gradient-text transition-all">
                          AI Job Prep
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          Get personalized interview prep powered by AI for any job description.
                        </p>
                      </Link>
                      <div className="h-px bg-border/50" />
                      <Link
                        href="/ai/interview"
                        onClick={closeDropdown}
                        className="block px-5 py-4 hover:bg-primary/5 transition-all duration-200 group"
                      >
                        <p className="font-semibold text-sm mb-1 text-foreground group-hover:gradient-text transition-all flex items-center gap-2">
                          AI Interview Simulation
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary/20 text-primary border border-primary/30">
                            NEW
                          </span>
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          Practice with AI-powered mock interviews. Get real-time feedback and improve your skills.
                        </p>
                      </Link>
                      <div className="h-px bg-border/50" />
                      <Link
                        href="/ai/interview/history"
                        onClick={closeDropdown}
                        className="block px-5 py-4 hover:bg-primary/5 transition-all duration-200 group"
                      >
                        <p className="font-semibold text-sm mb-1 text-foreground group-hover:gradient-text transition-all">
                          Interview History
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          View your past AI interview sessions and performance reports.
                        </p>
                      </Link>
                    </div>
                  )}
                </div>
                <Link
                  href="/code-challenge"
                  className="px-4 py-2 rounded-lg text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 transition-all duration-200"
                >
                  Code Challenge
                </Link>
                {/* <Link
                  href="/favorites"
                  className="px-4 py-2 rounded-lg text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 transition-all duration-200"
                >
                  My Favorites
                </Link> */}
              </>
            )}
            <Link
              href="/blog"
              className="px-4 py-2 rounded-lg text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 transition-all duration-200"
            >
              Blog
            </Link>
            <Link
              href="/pricing"
              className="px-4 py-2 rounded-lg text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 transition-all duration-200"
            >
              Pricing
            </Link>

            {/* Divider */}
            <div className="w-px h-6 bg-border/50 mx-2" />

            {/* Credit Balance (for signed-in users) */}
            <SignedIn>
              <CreditBalance />
            </SignedIn>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* User Button or Sign In */}
            <SignedIn>
              <div className="ml-2">
                <UserButton
                  appearance={{
                    elements: {
                      avatarBox: "w-9 h-9 rounded-lg border-2 border-border hover:border-primary/50 transition-all duration-200"
                    }
                  }}
                />
              </div>
            </SignedIn>
            <SignedOut>
              <SignInButton>
                <Button
                  size="sm"
                  className="ml-2 gradient-primary text-white rounded-full px-6 font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  Sign In
                </Button>
              </SignInButton>
            </SignedOut>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex gap-2 items-center md:hidden">
            <ThemeToggle />
            <button
              type="button"
              className="p-2 rounded-lg text-foreground hover:bg-primary/5 hover:text-primary transition-all duration-200 focus:outline-none"
              onClick={toggleMenu}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur-xl animate-fade-in-up">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {/* Role-Based Mobile Menu Items */}
            {role === "admin" && (
              <>
                <Link
                  href="/admin"
                  className="block px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-200"
                  onClick={toggleMenu}
                >
                  Admin
                </Link>
                <Link
                  href="/hub"
                  className="block px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-200"
                  onClick={toggleMenu}
                >
                  My Hub
                </Link>
                <div className="px-2 py-2">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                    Interview Prep
                  </p>
                  <Link
                    href="/interview/by-profession"
                    className="block px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-200 mb-1"
                    onClick={toggleMenu}
                  >
                    Role-Based Questions
                  </Link>
                  <Link
                    href="/interview/language-specific"
                    className="block px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-200 mb-1"
                    onClick={toggleMenu}
                  >
                    Language-Specific Questions
                  </Link>
                  <Link
                    href="/ai/job-prep"
                    className="block px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-200 mb-1"
                    onClick={toggleMenu}
                  >
                    AI Job Prep
                  </Link>
                  <Link
                    href="/ai/interview"
                    className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-200 mb-1"
                    onClick={toggleMenu}
                  >
                    AI Interview Simulation
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary/20 text-primary border border-primary/30">
                      NEW
                    </span>
                  </Link>
                  <Link
                    href="/ai/interview/history"
                    className="block px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-200"
                    onClick={toggleMenu}
                  >
                    Interview History
                  </Link>
                </div>
                <Link
                  href="/code-challenge"
                  className="block px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-200"
                  onClick={toggleMenu}
                >
                  Code Challenge
                </Link>
              </>
            )}

            {role === "user" && (
              <>
                <Link
                  href="/hub"
                  className="block px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-200"
                  onClick={toggleMenu}
                >
                  My Hub
                </Link>
                <div className="px-2 py-2">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                    Interview Prep
                  </p>
                  <Link
                    href="/interview/by-profession"
                    className="block px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-200 mb-1"
                    onClick={toggleMenu}
                  >
                    Role-Based Questions
                  </Link>
                  <Link
                    href="/interview/language-specific"
                    className="block px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-200 mb-1"
                    onClick={toggleMenu}
                  >
                    Language-Specific Questions
                  </Link>
                  <Link
                    href="/ai/job-prep"
                    className="block px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-200 mb-1"
                    onClick={toggleMenu}
                  >
                    AI Job Prep
                  </Link>
                  <Link
                    href="/ai/interview"
                    className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-200 mb-1"
                    onClick={toggleMenu}
                  >
                    AI Interview Simulation
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary/20 text-primary border border-primary/30">
                      NEW
                    </span>
                  </Link>
                  <Link
                    href="/ai/interview/history"
                    className="block px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-200"
                    onClick={toggleMenu}
                  >
                    Interview History
                  </Link>
                </div>
                <Link
                  href="/code-challenge"
                  className="block px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-200"
                  onClick={toggleMenu}
                >
                  Code Challenge
                </Link>
                {/* <Link
                  href="/favorites"
                  className="block px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-200"
                  onClick={toggleMenu}
                >
                  My Favorites
                </Link> */}
              </>
            )}
            <Link
              href="/blog"
              className="block px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-200"
              onClick={toggleMenu}
            >
              Blog
            </Link>
            <Link
              href="/pricing"
              className="block px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-200"
              onClick={toggleMenu}
            >
              Pricing
            </Link>

            {/* Divider */}
            <div className="h-px bg-border/50 my-4" />

            {/* Credit Balance for Mobile (Signed In) */}
            <SignedIn>
              <div className="px-4 py-3">
                <CreditBalance />
              </div>
            </SignedIn>

            {/* User Button or Sign In */}
            <SignedIn>
              <div className="px-4 py-3">
                <UserButton
                  afterSignOutUrl="/"
                  appearance={{
                    elements: {
                      avatarBox: "w-10 h-10 rounded-lg border-2 border-border hover:border-primary/50 transition-all duration-200"
                    }
                  }}
                />
              </div>
            </SignedIn>
            <SignedOut>
              <div className="px-2">
                <SignInButton>
                  <Button className="w-full gradient-primary text-white rounded-full px-6 py-3 font-semibold shadow-md hover:shadow-lg transition-all duration-300">
                    Sign In
                  </Button>
                </SignInButton>
              </div>
            </SignedOut>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
