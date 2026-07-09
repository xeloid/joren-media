import { useState, useEffect } from "react";

interface DepthGaugeProps {
  /** Maximum depth label shown at the bottom of the gauge (metres) */
  maxDepth?: number;
}

/**
 * Signature element: a diver's depth gauge fixed to the left edge.
 * The glowing marker descends from 0 m (top of page) to maxDepth (bottom)
 * as the user scrolls. Hidden on mobile (< 900 px).
 *
 * Also sets --scroll-depth (0..1) on :root for the "deep" theme background
 * colour transition.
 */
export function DepthGauge({ maxDepth = 40 }: DepthGaugeProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const p =
        scrollable > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollable))
          : 0;
      setProgress(p);
      // Drive the deep-mode background colour transition via CSS custom property
      doc.style.setProperty("--scroll-depth", String(p));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll(); // initialise on mount

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const depth = (progress * maxDepth).toFixed(1);

  // 9 tick marks evenly spaced from 0 to maxDepth
  const ticks = Array.from({ length: 9 }, (_, i) =>
    Math.round((i * maxDepth) / 8)
  );

  // Inset percentage so ticks/marker never touch the very top or bottom edge.
  // Matches the padding-top/bottom: 12px on .gauge__rail (height ≈ 58vh ≈ ~580px
  // on a 1000px screen → 12/580 ≈ 2%). Using a fixed 3% gives comfortable room.
  const PAD = 3; // percent
  const range = 100 - PAD * 2;
  const pct = (ratio: number) => `${PAD + ratio * range}%`;

  return (
    <div className="gauge" aria-hidden="true">
      <div className="gauge__rail">
        {ticks.map((t) => (
          <span
            key={t}
            className="gauge__tick"
            style={{ top: pct(t / maxDepth) }}
          >
            {t}
          </span>
        ))}
        <span
          className="gauge__marker"
          style={{ top: pct(progress) }}
        >
          <span className="gauge__depth">{depth} m</span>
        </span>
      </div>
    </div>
  );
}
