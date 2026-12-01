import { useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "../components/shared/SectionLabel";
import { ImageWithFallback } from "../components/shared/ImageWithFallback";
import { collectionThumb, heroImage } from "../lib/images";

interface Bubble {
  src: string;
  size: "small" | "medium" | "large" | "xlarge";
  position: string;
}

const BUBBLES: Bubble[] = [
  { src: collectionThumb("Sealife", "P1010025"), size: "medium", position: "top-left" },
  { src: collectionThumb("Sealife", "Sealife_1"), size: "large", position: "top-right" },
  { src: collectionThumb("Sealife", "Sealife_2"), size: "large", position: "middle-left" },
  { src: collectionThumb("Sealife", "P1010353-4"), size: "medium", position: "middle-right" },
  { src: collectionThumb("Sealife", "P1010103"), size: "small", position: "bottom-left" },
  { src: collectionThumb("Sealife", "Sealife_4"), size: "medium", position: "bottom-right" },
  { src: heroImage("LilHanni"), size: "xlarge", position: "top-middle" },
];

/** A bubble that can be dragged with mouse or touch and springs back when released. */
function DraggableBubble({ bubble }: { bubble: Bubble }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const start = useRef({ x: 0, y: 0 });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY };
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setOffset({ x: e.clientX - start.current.x, y: e.clientY - start.current.y });
  };

  const release = () => {
    setDragging(false);
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      className={`story-bubble story-bubble--${bubble.size} story-bubble--${bubble.position} ${dragging ? "story-bubble--dragging" : ""}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={release}
      onPointerCancel={release}
      style={{
        cursor: dragging ? "grabbing" : "grab",
        touchAction: "none",
        transform: `translate(${offset.x}px, ${offset.y}px)`,
        transition: dragging ? "none" : "transform 5s cubic-bezier(0.34, 1.56, 0.64, 1)",
      }}
    >
      <ImageWithFallback src={bubble.src} alt="" className="story-bubble__img" draggable={false} />
    </div>
  );
}

export function MyStoryPage() {
  return (
    <div className="story-page">
      <div className="story-bubbles">
        {BUBBLES.map((bubble) => (
          <DraggableBubble key={bubble.position} bubble={bubble} />
        ))}
      </div>

      <div className="story-page__inner">
        <div className="story-page__accent-top" />
        <SectionLabel>More Coming Soon</SectionLabel>
        <h1 className="story-page__heading">My Story</h1>
        <p className="story-page__body">
          A personal account of my experiences beneath the surface
          that shaped a passion of documenting memories and wildlife that I see. Coming soon.
        </p>
        <Link to="/contact" className="story-page__link">
          Get in Touch <ArrowRight size={11} />
        </Link>
        <div className="story-page__accent-bottom" />
      </div>
    </div>
  );
}
