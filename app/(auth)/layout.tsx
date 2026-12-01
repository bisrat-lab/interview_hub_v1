import React from "react";

/** Each auth page renders its own full-screen split layout via AuthShell. */
const AuthLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return <>{children}</>;
};

export default AuthLayout;
