import { useTheme, type Theme } from "../../lib/ThemeContext";
import { useState, useEffect } from "react";
import { img_new } from "../../lib/images";

const THEMES: { value: Theme; label: string; icon: string }[] = [
  { value: "ocean", label: "Ocean", icon: "◉" },
  //{ value: "light", label: "Light", icon: "○" },
  //{ value: "deep", label: "Deep", icon: "●" },
];

const SEALIFE_IMAGES = [
  "A7400799", "P1010025", "P1010103", "P1010251-2", "P1010353-4",
  "P1010404", "P1010411", "P9110768-2", "P9110829", "P9110860",
  "Sealife_1", "Sealife_2", "Sealife_3", "Sealife_4", "Sealife_5",
  "Sealife_6", "Sealife_7", "Sealife_8", "Sealife_9", "Sealife_10",
  "Sealife_11", "Sealife_12", "Sealife_13", "WoebegoneBoat-9",
];

interface FloatingBubble {
  id: number;
  src: string;
  left: number;
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [bubbles, setBubbles] = useState<FloatingBubble[]>([]);
  const [nextId, setNextId] = useState(0);

  const cycle = () => {
    const idx = THEMES.findIndex((t) => t.value === theme);
    const next = THEMES[(idx + 1) % THEMES.length];
    setTheme(next.value);
    
    // Spawn a bubble when clicking ocean theme
    if (next.value === "ocean" && bubbles.length < 10) {
      const randomImage = SEALIFE_IMAGES[Math.floor(Math.random() * SEALIFE_IMAGES.length)];
      const newBubble: FloatingBubble = {
        id: nextId,
        src: img_new("Sealife", randomImage, 150, 150).src,
        left: Math.random() * 80 + 10, // 10-90% from left
      };
      setBubbles(prev => [...prev, newBubble]);
      setNextId(prev => prev + 1);
      
      // Remove bubble after animation completes
      setTimeout(() => {
        setBubbles(prev => prev.filter(b => b.id !== newBubble.id));
      }, 6000);
    }
  };

  const current = THEMES.find((t) => t.value === theme)!;

  return (
    <>
      <button
        onClick={cycle}
        className="theme-toggle"
        aria-label={`Switch theme (current: ${current.label})`}
        title={`Theme: ${current.label} — click to cycle`}
      >
        <span className="theme-toggle__icon">{current.icon}</span>
        <span className="theme-toggle__label">{current.label}</span>
      </button>
      
      {/* Floating bubbles container */}
      <div className="floating-bubbles-container">
        {bubbles.map(bubble => (
          <div
            key={bubble.id}
            className="floating-bubble"
            style={{ left: `${bubble.left}%` }}
          >
            <img src={bubble.src} alt="" className="floating-bubble__img" />
          </div>
        ))}
      </div>
    </>
  );
}
