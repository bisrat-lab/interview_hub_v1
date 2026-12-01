"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

/**
 * Clerk appearance matched to the landing page palette.
 *
 * Clerk derives shades from `variables`, so they must be concrete colors
 * (not CSS variables) — we swap the set when the resolved theme changes.
 * Light: teal-700 on white (5.5:1). Dark: teal-300 on navy.
 */
const shared = {
  borderRadius: "0.75rem",
  fontFamily: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
  fontSize: "0.9375rem",
};

const light = {
  ...shared,
  colorPrimary: "#0f766e",
  colorTextOnPrimaryBackground: "#ffffff",
  colorText: "#0f172a",
  colorTextSecondary: "#64748b",
  colorBackground: "#ffffff",
  colorInputBackground: "#ffffff",
  colorInputText: "#0f172a",
  colorNeutral: "#0f172a",
  colorDanger: "#dc2626",
  colorSuccess: "#047857",
};

const dark = {
  ...shared,
  colorPrimary: "#5eead4",
  colorTextOnPrimaryBackground: "#0B172A",
  colorText: "#f8fafc",
  colorTextSecondary: "#94a3b8",
  colorBackground: "#0f172a",
  colorInputBackground: "#111F36",
  colorInputText: "#f8fafc",
  colorNeutral: "#ffffff",
  colorDanger: "#f87171",
  colorSuccess: "#6ee7b7",
};

const elements = {
  rootBox: "w-full",
  cardBox: "w-full max-w-none shadow-none border-0 rounded-none bg-transparent",
  card: "w-full shadow-none border-0 bg-transparent p-0 gap-6",
  header: "hidden",
  socialButtonsBlockButton:
    "min-h-[44px] rounded-xl border border-border bg-background transition-colors duration-200 hover:bg-muted hover:border-teal-600/40",
  socialButtonsBlockButtonText: "font-semibold text-foreground",
  dividerLine: "bg-border",
  dividerText: "font-code text-[11px] uppercase tracking-[0.16em] text-muted-foreground",
  formFieldLabel: "text-sm font-medium text-foreground",
  formFieldInput:
    "min-h-[44px] rounded-xl transition-shadow duration-200 focus:ring-2 focus:ring-teal-500/30",
  formButtonPrimary:
    "min-h-[44px] rounded-full text-sm font-semibold normal-case shadow-[0_8px_24px_-8px_rgba(15,118,110,0.55)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 active:scale-[0.98]",
  footer: "bg-none bg-transparent [&>div]:bg-transparent",
  footerAction: "justify-center",
  footerActionText: "text-muted-foreground",
  footerActionLink: "font-semibold text-teal-700 hover:text-teal-800 dark:text-teal-300 dark:hover:text-teal-200",
  identityPreviewEditButton: "text-teal-700 dark:text-teal-300",
  formResendCodeLink: "text-teal-700 dark:text-teal-300",
  otpCodeFieldInput: "rounded-xl",
};

export function useAuthAppearance() {
  const { resolvedTheme } = useTheme();
  // Avoid a light→dark flash mismatch before next-themes resolves on the client.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";
  return { variables: isDark ? dark : light, elements };
}
