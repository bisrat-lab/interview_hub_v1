import type { Metadata, Viewport } from "next";
import { DM_Sans, Geist, Geist_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ClerkProvider } from "@clerk/nextjs";
import Analytics from "@/components/Analytics";
import { SITE_URL, absoluteUrl, DEFAULT_OG_IMAGE } from "@/lib/seo/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Design-system fonts, self-hosted and preloaded by next/font (previously a
// render-blocking Google Fonts @import in globals.css). Same families and
// weights; next/font also adds size-adjusted fallbacks to limit layout shift.
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

// Metadata export (without viewport)
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AI Interview Prep & Coding Practice | DevVlt",
    template: "%s | DevVlt",
  },
  description: "Master tech interviews with AI-powered prep, 10K+ real questions, coding challenges, and expert solutions. Practice now and land your dream job.",
  keywords: "AI interview prep, coding challenges, tech interview questions, developer interview, technical interviews, leetcode practice, coding practice, algorithm problems, system design",
  authors: [{ name: "DevVlt Team", url: SITE_URL }],
  creator: "DevVlt",
  publisher: "DevVlt",
  // No site-wide robots meta: indexing is the default, pages that must not be
  // indexed set it themselves, and an inherited value conflicted with the
  // automatic `noindex` on 404 responses (two robots metas).
  // No site-wide canonical: an inherited canonical made every page without its
  // own (blog posts, contact, legal) declare the homepage as canonical. Each
  // indexable page sets `alternates.canonical` itself.
  alternates: {
    types: {
      "application/rss+xml": absoluteUrl("/rss.xml"),
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon.png', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png' },
    ],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    siteName: "DevVlt",
    title: "AI Interview Prep & Coding Practice",
    description: "Master tech interviews with AI-powered prep, 10K+ questions, and coding challenges. Practice now and land your dream job.",
    type: "website",
    // og:url is set per page (an inherited value pointed every page at "/").
    locale: "en_US",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "DevVlt - AI Interview Prep Platform",
      },
    ],
  },
  twitter: {
    site: "@DevVlt",
    creator: "@DevVlt",
    card: "summary_large_image",
    title: "AI Interview Prep & Coding Practice",
    description: "Master tech interviews with 10K+ questions, AI-powered prep, and coding challenges. Start practicing today!",
    images: DEFAULT_OG_IMAGE,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
    other: {
      "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || "",
    },
  },
  category: "technology",
};

// Separate Viewport export
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      afterSignInUrl={process.env.NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL || "/interview"}
      afterSignUpUrl={process.env.NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL || "/interview"}
    >
      <html lang="en" suppressHydrationWarning>
        <Analytics />
        <body
          className={`${geistSans.variable} ${geistMono.variable} ${dmSans.variable} ${plexSans.variable} antialiased`}
        >
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <div>
              <main>{children}</main>
              {/* <ChatWidget/> (import from @/components/ChatWidget to re-enable) */}
            </div>
          </ThemeProvider>
        </body>

      </html>
    </ClerkProvider>
  );
}
