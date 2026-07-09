import { createContext, useContext, useEffect, useState } from "react";

export type Theme = "ocean" | "light" | "deep";

interface ThemeContextValue {
  theme: Theme;
  setTheme: (t: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "ocean",
  setTheme: () => {},
});

// True only in the browser. During the SSG build this is false, so we never
// touch localStorage/document while rendering on the server.
const isBrowser = typeof window !== "undefined";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (!isBrowser) return "ocean";
    return (localStorage.getItem("joren-theme") as Theme) ?? "ocean";
  });

  const setTheme = (t: Theme) => {
    setThemeState(t);
    if (isBrowser) localStorage.setItem("joren-theme", t);
  };

  useEffect(() => {
    if (!isBrowser) return;
    const root = document.documentElement;
    root.classList.remove("theme-ocean", "theme-light", "theme-deep");
    root.classList.add(`theme-${theme}`);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
