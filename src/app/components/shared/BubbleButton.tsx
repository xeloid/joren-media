import { useRef, useState } from "react";
import { collectionThumb } from "../../lib/images";

const SEALIFE_IMAGES = [
  "A7400799", "P1010025", "P1010103", "P1010251-2", "P1010353-4",
  "P1010404", "P1010411", "P9110829", "P9110860",
  "Sealife_1", "Sealife_2", "Sealife_3", "Sealife_4", "Sealife_5",
  "Sealife_6", "Sealife_7", "Sealife_8", "Sealife_9", "Sealife_10",
  "Sealife_11", "Sealife_12", "Sealife_13", "WoebegoneBoat-9",
];

const MAX_BUBBLES = 10;
const BUBBLE_LIFETIME_MS = 6000;

interface FloatingBubble {
  id: number;
  src: string;
  left: number;
}

export function BubbleButton() {
  const [bubbles, setBubbles] = useState<FloatingBubble[]>([]);
  const nextId = useRef(0);

  const spawn = () => {
    if (bubbles.length >= MAX_BUBBLES) return;
    const file = SEALIFE_IMAGES[Math.floor(Math.random() * SEALIFE_IMAGES.length)];
    const bubble: FloatingBubble = {
      id: nextId.current++,
      src: collectionThumb("Sealife", file),
      left: Math.random() * 80 + 10,
    };
    setBubbles((prev) => [...prev, bubble]);
    setTimeout(() => {
      setBubbles((prev) => prev.filter((b) => b.id !== bubble.id));
    }, BUBBLE_LIFETIME_MS);
  };

  return (
    <>
      <button onClick={spawn} className="bubble-button" aria-label="Release a sea-life bubble">
        <span className="bubble-button__icon">◉</span>
        <span className="bubble-button__label">Bubbles</span>
      </button>

      <div className="floating-bubbles-container">
        {bubbles.map((bubble) => (
          <div key={bubble.id} className="floating-bubble" style={{ left: `${bubble.left}%` }}>
            <img src={bubble.src} alt="" className="floating-bubble__img" />
          </div>
        ))}
      </div>
    </>
  );
}
