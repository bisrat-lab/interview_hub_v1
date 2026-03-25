import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Code2, Sparkles, History, Brain, BookOpen, Trophy } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-background">
      {/* Background Effects */}
      <div className="absolute inset-0 code-pattern opacity-20" />
      <div className="absolute inset-0 noise-overlay" />
      <div className="absolute -top-40 left-1/4 w-96 h-96 gradient-primary rounded-full blur-3xl opacity-10" />
      <div className="absolute -bottom-40 right-1/4 w-96 h-96 gradient-secondary rounded-full blur-3xl opacity-10" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="group inline-block">
              <div className="flex items-center gap-3">
                {/* Logo Icon */}
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all duration-300">
                    <Code2 className="w-7 h-7 text-white" strokeWidth={2.5} />
                  </div>
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/30 to-accent/30 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300 -z-10" />
                </div>

                {/* Logo Text */}
                <div className="flex flex-col">
                  <h2 className="text-2xl font-bold tracking-tight">
                    <span className="gradient-text">De</span>
                    <span className="text-3xl font-extrabold gradient-text">V</span>
                    <span className="gradient-text">lt</span>
                  </h2>
                  <span className="text-[10px] font-semibold text-muted-foreground tracking-[0.2em] uppercase -mt-1.5">
                    Developer Interview Vault
                  </span>
                </div>
              </div>
            </Link>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
              Elevate your tech career with expertly curated interview questions, AI-powered prep tools, and real-time coding challenges. Master your next interview with confidence.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {[
                {
                  src: "/icons/social/twitter.png",
                  href: "https://twitter.com/",
                  alt: "Twitter",
                },
                {
                  src: "/icons/social/linkedin.png",
                  href: "https://linkedin.com/company/devvlt",
                  alt: "LinkedIn",
                },
                {
                  src: "/icons/social/instagram.png",
                  href: "https://instagram.com/interviewprep",
                  alt: "Instagram",
                },
                {
                  src: "/icons/social/telegram.png",
                  href: "https://t.me/devvlt",
                  alt: "Telegram",
                },
              ].map(({ src, href, alt }) => (
                <a
                  key={alt}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative w-10 h-10 rounded-xl glass border border-border hover:border-primary/50 flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                >
                  <Image
                    src={src}
                    alt={alt}
                    width={20}
                    height={20}
                    className="opacity-70 group-hover:opacity-100 transition-opacity duration-200"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* AI Features Section - NEW! */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-primary" />
              <h4 className="text-base font-bold text-foreground">AI Features</h4>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold bg-primary/20 text-primary border border-primary/30">
                NEW
              </span>
            </div>
            <ul className="space-y-3">
              {[
                { href: "/ai/job-prep", label: "AI Job Prep", icon: Brain },
                { href: "/ai/interview", label: "AI Interview Simulation", icon: Sparkles },
                { href: "/ai/interview/history", label: "Interview History", icon: History },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-all duration-200"
                  >
                    <item.icon className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-5 h-5 text-primary" />
              <h4 className="text-base font-bold text-foreground">Resources</h4>
            </div>
            <ul className="space-y-3">
              {[
                { href: "/interview/by-profession", label: "Role-Based Questions" },
                { href: "/interview/language-specific", label: "Language-Specific" },
                { href: "/code-challenge", label: "Code Challenge" },
                { href: "/blog", label: "Blog" },
                { href: "/hub", label: "My Hub" },
                { href: "/pricing", label: "Pricing" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="w-5 h-5 text-primary" />
              <h4 className="text-base font-bold text-foreground">Company</h4>
            </div>
            <ul className="space-y-3">
              {[
                { href: "/privacy-policy", label: "Privacy Policy" },
                { href: "/terms-conditions", label: "Terms & Conditions" },
                { href: "/disclaimer", label: "Disclaimer" },
                { href: "/contact", label: "Contact Us" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()}{" "}
              <span className="font-semibold gradient-text">DevVlt</span>. All rights reserved.
            </p>

            <div className="flex items-center gap-6 text-xs text-muted-foreground">
              <Link href="/privacy-policy" className="hover:text-primary transition-colors duration-200">
                Privacy
              </Link>
              <span className="w-1 h-1 rounded-full bg-border" />
              <Link href="/terms-conditions" className="hover:text-primary transition-colors duration-200">
                Terms
              </Link>
              <span className="w-1 h-1 rounded-full bg-border" />
              <Link href="/disclaimer" className="hover:text-primary transition-colors duration-200">
                Disclaimer
              </Link>
            </div>
          </div>

          {/* Made with love badge */}
          <div className="mt-6 text-center">
            <p className="text-xs text-muted-foreground flex items-center justify-center gap-2">
              Made with
              <span className="text-red-500 animate-pulse">❤️</span>
              for developers worldwide
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
