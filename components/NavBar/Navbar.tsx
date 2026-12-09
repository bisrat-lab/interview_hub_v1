"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import { ThemeToggle } from "../ThemeToggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  ArrowRight,
  BookOpenText,
  Briefcase,
  ChevronDown,
  Code2,
  FileText,
  History,
  LayoutGrid,
  Menu,
  MessageSquare,
  Terminal,
  X,
} from "lucide-react";
import CreditBalance from "../billing/CreditBalance";
import { cn } from "@/lib/utils";

interface NavbarProps {
  role?: string; // Role passed from the server
}

type NavItem = {
  href: string;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  tag?: "Free";
};

const PRACTICE_ITEMS: NavItem[] = [
  {
    href: "/interview/language-specific",
    label: "Language-Specific Questions",
    description: "JavaScript, React, Next.js, Node.js and more.",
    icon: BookOpenText,
    tag: "Free",
  },
  {
    href: "/interview/by-profession",
    label: "Role-Based Questions",
    description: "Question sets for Frontend and other roles.",
    icon: Briefcase,
    tag: "Free",
  },
  {
    href: "/code-challenge",
    label: "Coding Challenges",
    description: "Solve problems and run them against test cases.",
    icon: Terminal,
    tag: "Free",
  },
];

const AI_ITEMS: NavItem[] = [
  {
    href: "/ai/interview",
    label: "AI Interview Simulation",
    description: "Mock interviews with follow-ups and feedback.",
    icon: MessageSquare,
    badge: "New",
  },
  {
    href: "/ai/job-prep",
    label: "AI Job Prep Planner",
    description: "A study plan built from any job description.",
    icon: FileText,
  },
];

const HISTORY_ITEM: NavItem = {
  href: "/ai/interview/history",
  label: "Interview History",
  description: "Your past AI sessions and reports.",
  icon: History,
};

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const linkBase =
  "relative inline-flex h-10 items-center gap-1 rounded-full px-3.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500";

function Logo() {
  return (
    <Link
      href="/"
      aria-label="DevVlt home"
      className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-teal-300 shadow-sm transition-transform duration-300 group-hover:-rotate-6 dark:bg-teal-300 dark:text-navy">
        <Code2 className="h-5 w-5" strokeWidth={2.5} aria-hidden />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[1.3rem] font-extrabold tracking-tight text-foreground" style={{ fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif" }}>
          Dev<span className="text-teal-700 dark:text-teal-300">Vlt</span>
        </span>
        <span className="font-code mt-1 hidden text-[9px] font-medium uppercase tracking-[0.18em] text-muted-foreground xl:block">
          Developer Interview Vault
        </span>
      </span>
    </Link>
  );
}

function MenuDropdown({
  label,
  items,
  footer,
  active,
}: {
  label: string;
  items: NavItem[];
  footer?: { href: string; label: string };
  active: boolean;
}) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        className={cn(
          linkBase,
          "group data-[state=open]:bg-muted data-[state=open]:text-foreground",
          active ? "text-foreground" : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
        )}
      >
        {label}
        <ChevronDown
          aria-hidden
          className="h-3.5 w-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180"
        />
        {active && (
          <span aria-hidden className="absolute inset-x-3.5 -bottom-[13px] h-0.5 rounded-full bg-teal-600 dark:bg-teal-300" />
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={10}
        className="w-[340px] rounded-2xl border-border bg-popover p-2 shadow-[0_24px_60px_-20px_rgba(11,23,42,0.35)]"
      >
        {items.map((item) => (
          <DropdownMenuItem key={item.href} asChild className="cursor-pointer rounded-xl p-0 focus:bg-muted">
            <Link href={item.href} className="flex items-start gap-3 p-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-teal-700 dark:text-teal-300">
                <item.icon className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  {item.label}
                  {item.tag && (
                    <span className="font-code rounded-full bg-emerald-50 px-1.5 py-px text-[10px] font-semibold uppercase text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-300">
                      {item.tag}
                    </span>
                  )}
                  {item.badge && (
                    <span className="font-code rounded-full bg-teal-50 px-1.5 py-px text-[10px] font-semibold uppercase text-teal-800 dark:bg-teal-300/10 dark:text-teal-300">
                      {item.badge}
                    </span>
                  )}
                </span>
                <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </span>
              </span>
            </Link>
          </DropdownMenuItem>
        ))}
        {footer && (
          <>
            <DropdownMenuSeparator className="my-2 bg-border" />
            <DropdownMenuItem asChild className="cursor-pointer rounded-xl focus:bg-muted">
              <Link
                href={footer.href}
                className="flex items-center justify-between px-3 py-2 text-sm font-medium text-foreground"
              >
                {footer.label}
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const Navbar = ({ role }: NavbarProps) => {
  const pathname = usePathname() ?? "/";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isSignedInRole = role === "admin" || role === "user";

  // Cheap scroll check: only re-renders when crossing the threshold.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation and on Escape.
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  const aiItems = isSignedInRole ? [...AI_ITEMS, HISTORY_ITEM] : AI_ITEMS;

  const topLinks: { href: string; label: string }[] = [
    ...(role === "admin" ? [{ href: "/admin", label: "Admin" }] : []),
    ...(isSignedInRole ? [{ href: "/hub", label: "My Hub" }] : []),
    { href: "/blog", label: "Blog" },
    { href: "/pricing", label: "Pricing" },
  ];

  const practiceActive =
    PRACTICE_ITEMS.some((i) => isActive(pathname, i.href)) || pathname === "/interview";
  const aiActive = pathname.startsWith("/ai");

  return (
    <nav
      aria-label="Main"
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled || isMenuOpen
          ? "border-border/70 bg-background/85 shadow-[0_8px_30px_-20px_rgba(11,23,42,0.35)] backdrop-blur-xl supports-[backdrop-filter]:bg-background/70"
          : "border-transparent bg-background/0"
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        Skip to content
      </a>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Logo />

          {/* Desktop navigation */}
          <div className="hidden items-center gap-0.5 lg:flex">
            <MenuDropdown
              label="Practice"
              items={PRACTICE_ITEMS}
              active={practiceActive}
              footer={{ href: "/#free-tools", label: "Overview of free tools" }}
            />
            <MenuDropdown label="AI Tools" items={aiItems} active={aiActive} />
            {topLinks.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    linkBase,
                    active ? "text-foreground" : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                  )}
                >
                  {link.label}
                  {active && (
                    <span aria-hidden className="absolute inset-x-3.5 -bottom-[13px] h-0.5 rounded-full bg-teal-600 dark:bg-teal-300" />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <SignedIn>
              <CreditBalance />
            </SignedIn>
            <ThemeToggle />
            <SignedIn>
              <UserButton
                appearance={{
                  elements: {
                    avatarBox:
                      "w-9 h-9 rounded-full border-2 border-border hover:border-teal-500/60 transition-all duration-200",
                  },
                }}
              />
            </SignedIn>
            <SignedOut>
              <SignInButton>
                <button
                  type="button"
                  className="inline-flex h-10 cursor-pointer items-center rounded-full px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                >
                  Sign in
                </button>
              </SignInButton>
              <Link
                href="/sign-up"
                className="group inline-flex h-10 items-center gap-1.5 rounded-full bg-teal-700 px-5 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(15,118,110,0.6)] transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:bg-teal-300 dark:text-navy dark:hover:bg-teal-200"
              >
                Start free
                <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </SignedOut>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <SignedOut>
              <Link
                href="/sign-up"
                className="inline-flex h-10 items-center rounded-full bg-teal-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:bg-teal-300 dark:text-navy"
              >
                Start free
              </Link>
            </SignedOut>
            <SignedIn>
              <UserButton
                afterSignOutUrl="/"
                appearance={{
                  elements: {
                    avatarBox: "w-9 h-9 rounded-full border-2 border-border",
                  },
                }}
              />
            </SignedIn>
            <button
              type="button"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsMenuOpen((v) => !v)}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              {isMenuOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border/70 bg-background lg:hidden animate-in fade-in slide-in-from-top-2 duration-200"
        >
          <div className="mx-auto max-w-[1200px] space-y-6 px-4 pb-8 pt-5 sm:px-6">
            <MobileGroup title="Free practice" items={PRACTICE_ITEMS} pathname={pathname} />
            <MobileGroup title="AI tools" items={aiItems} pathname={pathname} />

            <div className="grid grid-cols-2 gap-2">
              {topLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(pathname, link.href) ? "page" : undefined}
                  className={cn(
                    "flex min-h-[48px] items-center rounded-xl border border-border px-4 text-sm font-medium transition-colors",
                    isActive(pathname, link.href)
                      ? "border-teal-600/40 bg-teal-50 text-foreground dark:bg-teal-300/10"
                      : "text-foreground hover:bg-muted"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/#free-tools"
                className="flex min-h-[48px] items-center gap-2 rounded-xl border border-border px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                <LayoutGrid className="h-4 w-4 text-muted-foreground" aria-hidden />
                Features
              </Link>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-border px-4 py-3">
              <span className="text-sm font-medium text-foreground">Theme</span>
              <ThemeToggle />
            </div>

            <SignedIn>
              <CreditBalance />
            </SignedIn>

            <SignedOut>
              <div className="grid gap-2">
                <Link
                  href="/sign-up"
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-teal-700 px-6 text-sm font-semibold text-white transition-colors hover:bg-teal-800 dark:bg-teal-300 dark:text-navy"
                >
                  Start free
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <SignInButton>
                  <button
                    type="button"
                    className="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full border border-border px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                  >
                    Sign in
                  </button>
                </SignInButton>
              </div>
            </SignedOut>
          </div>
        </div>
      )}
    </nav>
  );
};

function MobileGroup({
  title,
  items,
  pathname,
}: {
  title: string;
  items: NavItem[];
  pathname: string;
}) {
  return (
    <div>
      <p className="font-code mb-2 px-1 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
        {title}
      </p>
      <ul className="space-y-1">
        {items.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-[52px] items-center gap-3 rounded-xl px-3 py-2 transition-colors",
                  active ? "bg-teal-50 dark:bg-teal-300/10" : "hover:bg-muted"
                )}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-teal-700 dark:text-teal-300">
                  <item.icon className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    {item.label}
                    {item.badge && (
                      <span className="font-code rounded-full bg-teal-50 px-1.5 py-px text-[10px] font-semibold uppercase text-teal-800 dark:bg-teal-300/10 dark:text-teal-300">
                        {item.badge}
                      </span>
                    )}
                  </span>
                  <span className="block truncate text-xs text-muted-foreground">{item.description}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Navbar;
