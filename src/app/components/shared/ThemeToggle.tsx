import { useTheme, type Theme } from "../../lib/ThemeContext";

const THEMES: { value: Theme; label: string; icon: string }[] = [
  { value: "ocean", label: "Ocean", icon: "◉" },
  //{ value: "light", label: "Light", icon: "○" },
  //{ value: "deep", label: "Deep", icon: "●" },
];

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const cycle = () => {
    const idx = THEMES.findIndex((t) => t.value === theme);
    const next = THEMES[(idx + 1) % THEMES.length];
    setTheme(next.value);
  };

  const current = THEMES.find((t) => t.value === theme)!;

  return (
    <button
      onClick={cycle}
      className="theme-toggle"
      aria-label={`Switch theme (current: ${current.label})`}
      title={`Theme: ${current.label} — click to cycle`}
    >
      <span className="theme-toggle__icon">{current.icon}</span>
      <span className="theme-toggle__label">{current.label}</span>
    </button>
  );
}
