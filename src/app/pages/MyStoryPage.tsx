import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "../components/shared/SectionLabel";
import {ImageWithFallback} from "@/app/components/figma/ImageWithFallback.tsx";
import {img_new} from "@/app/lib/images.ts";

export function MyStoryPage() {
  // Sealife bubble images
  const bubbles = [
    { src: img_new("Sealife", "P1010025", 300, 300).src, size: "medium", position: "top-left" },
    { src: img_new("Sealife", "WoebegoneBoat-5", 200, 200).src, size: "large", position: "top-right" },
    { src: img_new("Sealife", "WoebegoneBoat-8", 150, 150).src, size: "large", position: "middle-left" },
    { src: img_new("Sealife", "P1010353-4", 180, 180).src, size: "medium", position: "middle-right" },
    { src: img_new("Sealife", "P1010103", 120, 120).src, size: "small", position: "bottom-left" },
    { src: img_new("Sealife", "WoebegoneBoat-3", 160, 160).src, size: "medium", position: "bottom-right" },
  ];

  return (
    <div className="story-page">
      {/* Floating bubble images */}
      <div className="story-bubbles">
        {bubbles.map((bubble, index) => (
          <div key={index} className={`story-bubble story-bubble--${bubble.size} story-bubble--${bubble.position}`}>
            <ImageWithFallback
              src={bubble.src}
              alt=""
              className="story-bubble__img"
            />
          </div>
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
