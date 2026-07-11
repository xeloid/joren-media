import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import React, { useState, useRef } from "react";
import { SectionLabel } from "../components/shared/SectionLabel";
import {ImageWithFallback} from "@/app/components/figma/ImageWithFallback.tsx";
import {img_new} from "@/app/lib/images.ts";

interface Bubble {
  src: string;
  size: string;
  position: string;
}

function DraggableBubble({ bubble }: { bubble: Bubble }) {
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const bubbleRef = useRef<HTMLDivElement>(null);
  const startPosRef = useRef({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    const rect = bubbleRef.current?.getBoundingClientRect();
    if (rect) {
      startPosRef.current = {
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      };
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) {
      const newX = e.clientX - startPosRef.current.x;
      const newY = e.clientY - startPosRef.current.y;
      setPosition({ x: newX, y: newY });
    }
  };

  const handleMouseUp = () => {
    if (isDragging) {
      setIsDragging(false);
      setPosition({ x: 0, y: 0 });
    }
  };

  React.useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging]);

  return (
    <div
      ref={bubbleRef}
      className={`story-bubble story-bubble--${bubble.size} story-bubble--${bubble.position} ${isDragging ? 'story-bubble--dragging' : ''}`}
      onMouseDown={handleMouseDown}
      style={{
        cursor: isDragging ? 'grabbing' : 'grab',
        transform: `translate(${position.x}px, ${position.y}px)`,
        transition: isDragging ? 'none' : 'transform 5s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}
    >
      <ImageWithFallback
        src={bubble.src}
        alt=""
        className="story-bubble__img"
      />
    </div>
  );
}

export function MyStoryPage() {
  // Sealife bubble images
  const bubbles = [
    { src: img_new("Sealife", "P1010025", 300, 300).src, size: "medium", position: "top-left" },
    { src: img_new("Sealife", "Sealife_1", 200, 200).src, size: "large", position: "top-right" },
    { src: img_new("Sealife", "Sealife_2", 150, 150).src, size: "large", position: "middle-left" },
    { src: img_new("Sealife", "P1010353-4", 180, 180).src, size: "medium", position: "middle-right" },
    { src: img_new("Sealife", "P1010103", 120, 120).src, size: "small", position: "bottom-left" },
    { src: img_new("Sealife", "Sealife_4", 160, 160).src, size: "medium", position: "bottom-right" },
    { src: img_new("hero", "LilHanni", 160, 160).src, size: "xlarge", position: "top-middle" },
  ];

  return (
    <div className="story-page">
      {/* Floating bubble images */}
      <div className="story-bubbles">
        {bubbles.map((bubble, index) => (
          <DraggableBubble key={index} bubble={bubble} />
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
