import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Code2 } from "lucide-react";

const GROUPS: { title: string; links: { href: string; label: string; tag?: string }[] }[] = [
  {
    title: "Free Practice",
    links: [
      { href: "/interview/language-specific", label: "Language-Specific Questions" },
      { href: "/interview/by-profession", label: "Role-Based Questions" },
      { href: "/code-challenge", label: "Coding Challenges" },
      { href: "/interview", label: "All Interview Prep" },
    ],
  },
  {
    title: "AI Tools",
    links: [
      { href: "/ai/interview", label: "AI Interview Simulation", tag: "New" },
      { href: "/ai/job-prep", label: "AI Job Prep Planner" },
      { href: "/ai/interview/history", label: "Interview History" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/blog", label: "Blog" },
      { href: "/pricing", label: "Pricing" },
      { href: "/hub", label: "My Hub" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/contact", label: "Contact" },
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/terms-conditions", label: "Terms & Conditions" },
      { href: "/disclaimer", label: "Disclaimer" },
    ],
  },
];

// Existing social profiles (unchanged URLs).
const SOCIALS = [
  { src: "/icons/social/twitter.png", href: "https://twitter.com/", alt: "Twitter" },
  { src: "/icons/social/linkedin.png", href: "https://linkedin.com/company/devvlt", alt: "LinkedIn" },
  { src: "/icons/social/instagram.png", href: "https://instagram.com/interviewprep", alt: "Instagram" },
  { src: "/icons/social/telegram.png", href: "https://t.me/devvlt", alt: "Telegram" },
];

const Footer = () => {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="space-y-6 lg:col-span-4">
            <Link
              href="/"
              aria-label="DevVlt home"
              className="group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-teal-300 transition-transform duration-300 group-hover:-rotate-6 dark:bg-teal-300 dark:text-navy">
                <Code2 className="h-5 w-5" strokeWidth={2.5} aria-hidden />
              </span>
              <span
                className="text-[1.3rem] font-extrabold tracking-tight text-foreground"
                style={{ fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif" }}
              >
                Dev<span className="text-teal-700 dark:text-teal-300">Vlt</span>
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              The developer interview vault. Free interview questions and coding practice, with
              AI-powered mock interviews when you&apos;re ready to go further.
            </p>

            <Link
              href="/interview"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-800 dark:text-teal-300 dark:hover:text-teal-200"
            >
              Start practicing for free
              <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <ul className="flex items-center gap-2" aria-label="DevVlt on social media">
              {SOCIALS.map(({ src, href, alt }) => (
                <li key={alt}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`DevVlt on ${alt} (opens in a new tab)`}
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-border transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-teal-600/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                  >
                    <Image
                      src={src}
                      alt=""
                      width={18}
                      height={18}
                      className="opacity-70 transition-opacity duration-200 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Link groups */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {GROUPS.map((group) => (
              <div key={group.title}>
                <h2 className="font-code text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                  {group.title}
                </h2>
                <ul className="mt-4 space-y-1">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-[36px] items-center gap-2 text-sm text-foreground/80 transition-colors duration-200 hover:text-teal-700 dark:hover:text-teal-300"
                      >
                        {link.label}
                        {link.tag && (
                          <span className="font-code rounded-full bg-teal-50 px-1.5 py-px text-[10px] font-semibold uppercase text-teal-800 dark:bg-teal-300/10 dark:text-teal-300">
                            {link.tag}
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} DevVlt. All rights reserved.
          </p>
          <p>Made for developers, everywhere.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
