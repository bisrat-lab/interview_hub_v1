"use client";

import { SignIn, SignUp } from "@clerk/nextjs";
import { useAuthAppearance } from "./useAuthAppearance";

export function AuthSignIn() {
  const appearance = useAuthAppearance();
  return (
    <SignIn
      routing="path"
      path="/sign-in"
      signUpUrl="/sign-up"
      fallbackRedirectUrl="/interview"
      appearance={appearance}
    />
  );
}

export function AuthSignUp() {
  const appearance = useAuthAppearance();
  return (
    <SignUp
      routing="path"
      path="/sign-up"
      signInUrl="/sign-in"
      fallbackRedirectUrl="/interview"
      signInFallbackRedirectUrl="/interview"
      appearance={appearance}
    />
  );
}
