"use client";

import { ThemeProvider as NextThemeProvider } from "next-themes";
import ThemeRegistry from "./ThemeRegistry";
import { ReactNode } from "react";

export default function AppProviders({ children }: { children: ReactNode }) {
  return (
    <NextThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <ThemeRegistry>{children}</ThemeRegistry>
    </NextThemeProvider>
  );
}
