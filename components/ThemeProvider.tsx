"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"   // 👈 system theme by default
      enableSystem            // 👈 follow OS by default
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
