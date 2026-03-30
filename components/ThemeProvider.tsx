"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light";
interface Ctx { theme: Theme; toggleTheme: () => void; isDark: boolean; }

const ThemeCtx = createContext<Ctx>({ theme: "light", toggleTheme: () => {}, isDark: false });
export const useTheme = () => useContext(ThemeCtx);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("theme") as Theme | null;
    const initial = stored === "dark" ? "dark" : "light";
    setTheme(initial);
    applyTheme(initial);
  }, []);

  const applyTheme = (t: Theme) => {
    const root = document.documentElement;
    if (t === "dark") { root.classList.add("dark"); }
    else              { root.classList.remove("dark"); }
  };

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
    localStorage.setItem("theme", next);
  };

  if (!mounted) return (
    <ThemeCtx.Provider value={{ theme: "light", toggleTheme: () => {}, isDark: false }}>
      <div style={{ visibility: "hidden" }}>{children}</div>
    </ThemeCtx.Provider>
  );

  return (
    <ThemeCtx.Provider value={{ theme, toggleTheme, isDark: theme === "dark" }}>
      {children}
    </ThemeCtx.Provider>
  );
}
