import { useState, useEffect } from "react";

interface DepthGaugeProps {
  /** Maximum depth label shown at the bottom of the gauge (metres) */
  maxDepth?: number;
}

/** Depth gauge on the left edge: the marker goes from 0 m to maxDepth as the page scrolls. */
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
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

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

  // Inset (%) so ticks and marker don't touch the ends of the rail
  const PAD = 3;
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
