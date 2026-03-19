// /components/Footer.tsx
import React from "react";
import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-10 relative overflow-hidden">
      {/* Subtle Background Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-800 via-transparent to-transparent opacity-50"></div>

      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div>
              <div className="flex flex-col">
                <h1 className="text-2xl font-semibold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600 group-hover:from-purple-600 group-hover:to-blue-600 transition-all duration-300 ease-in-out">
                  De
                  <span className="font-extrabold text-3xl tracking-tight">
                    V
                  </span>
                  lt
                </h1>
                <span className="text-[11px] font-medium text-gray-300 tracking-widest uppercase -mt-1 group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors duration-300">
                  Developer Interview Vault
                </span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
                Elevate your tech career with expertly curated interview
                questions and coding challenges.
              </p>
            </div>
            <div>
              <div className="flex space-x-4">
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
                    className="group relative"
                  >
                    <Image
                      src={src}
                      alt={alt}
                      width={24}
                      height={24}
                      className="opacity-75 group-hover:opacity-100 transition-opacity duration-200"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-100">Explore</h4>
            <ul className="space-y-3">
              {[
                { href: "/interview", label: "Interviews" },
                { href: "/code-challenge", label: "Code Challenge" },
                { href: "/pricing", label: "Pricing" },
                { href: "/blog", label: "Blog" },
                { href: "/hub", label: "My Hub" },
                { href: "/contact", label: "Contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-gray-300 hover:text-purple-600 text-sm transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-100">Categories</h4>
            <ul className="space-y-3">
              {[
                { href: "/interview/language-specific", label: "By Language" },
                { href: "/interview/by-profession", label: "By Profession" },
                { href: "/interview/language-specific/javascript", label: "JavaScript" },
                { href: "/interview/language-specific/python", label: "Python" },
                { href: "/interview/language-specific/react", label: "React" },
                { href: "/interview/by-profession/frontend", label: "Frontend" },
                { href: "/interview/by-profession/backend", label: "Backend" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-gray-300 hover:text-purple-600 text-sm transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Social Media */}
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-semibold text-gray-100 mb-4">
                Legal
              </h4>
              <ul className="space-y-3">
                {[
                  { href: "/privacy-policy", label: "Privacy Policy" },
                  { href: "/terms-conditions", label: "Terms & Conditions" },
                  { href: "/disclaimer", label: "Disclaimer" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-gray-300 hover:text-purple-600 text-sm transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {/* <div>
              <h4 className="text-lg font-semibold text-gray-100 mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                {[
                  { src: '/icons/social/twitter.png', href: 'https://twitter.com/interviewprep', alt: 'Twitter' },
                  { src: '/icons/social/linkedin.png', href: 'https://linkedin.com/company/interviewprep', alt: 'LinkedIn' },
                  { src: '/icons/social/instagram.png', href: 'https://instagram.com/interviewprep', alt: 'Instagram' },
                  { src: '/icons/social/telegram.png', href: 'https://t.me/interviewprep', alt: 'Telegram' },
                ].map(({ src, href, alt }) => (
                  <a
                    key={alt}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative"
                  >
                    <Image
                      src={src}
                      alt={alt}
                      width={24}
                      height={24}
                      className="opacity-75 group-hover:opacity-100 transition-opacity duration-200"
                    />
                  </a>
                ))}
              </div>
            </div> */}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-gray-800 text-center">
          <p className="text-gray-400 text-xs">
            © {new Date().getFullYear()} DevVlt. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
