import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ClerkProvider } from "@clerk/nextjs";
import ChatWidget from "@/components/ChatWidget";
import Analytics from "@/components/Analytics";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Metadata export (without viewport)
export const metadata: Metadata = {
  metadataBase: new URL("https://devvlt.com"),
  title: {
    default: "AI Interview Prep & Coding Practice | DevVlt",
    template: "%s | DevVlt",
  },
  description: "Master tech interviews with AI-powered prep, 10K+ real questions, coding challenges, and expert solutions. Practice now and land your dream job.",
  keywords: "AI interview prep, coding challenges, tech interview questions, developer interview, technical interviews, leetcode practice, coding practice, algorithm problems, system design",
  authors: [{ name: "DevVlt Team", url: "https://devvlt.com" }],
  creator: "DevVlt",
  publisher: "DevVlt",
  robots: "index, follow",
  alternates: {
    canonical: "https://devvlt.com",
    types: {
      "application/rss+xml": "https://devvlt.com/rss.xml",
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
    url: "https://devvlt.com",
    locale: "en_US",
    images: [
      {
        url: "https://devvlt.com/images/og-default.jpg",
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
    images: "https://devvlt.com/images/og-default.jpg",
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
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <div>
              <main>{children}</main>
              {/* <ChatWidget/> */}
            </div>
          </ThemeProvider>
        </body>

      </html>
    </ClerkProvider>
  );
}
