"use client";

import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { ReactNode, useEffect, useMemo, useState } from "react";
import { getTheme } from "@/lib/mui-theme";
import { useTheme } from "next-themes";

export default function ThemeRegistry({ children }: { children: ReactNode }) {
  const cache = useMemo(() => createCache({ key: "mui", prepend: true }), []);
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Tránh Hydration Mismatch
  useEffect(() => {
    const timeout = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timeout);
  }, []);

  const theme = useMemo(() => {
    return getTheme(resolvedTheme === "dark" ? "dark" : "light");
  }, [resolvedTheme]);
  if (!mounted) {
    return <div style={{ visibility: "hidden" }}>{children}</div>;
  }

  return (
    <CacheProvider value={cache}>
      <ThemeProvider theme={theme}>
        <CssBaseline enableColorScheme />
        {children}
      </ThemeProvider>
    </CacheProvider>
  );
}
