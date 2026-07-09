import { createContext, useContext, useEffect, useState } from "react";

export type Theme = "ocean" /*| "light" | "deep"*/;

interface ThemeContextValue {
  theme: Theme;
  setTheme: (t: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "ocean",
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    return (localStorage.getItem("joren-theme") as Theme) ?? "ocean";
  });

  const setTheme = (t: Theme) => {
    setThemeState(t);
    localStorage.setItem("joren-theme", t);
  };

  useEffect(() => {
    const root = document.documentElement;
    //root.classList.remove("theme-ocean", "theme-light", "theme-deep");
    //root.classList.add(`theme-${theme}`);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
