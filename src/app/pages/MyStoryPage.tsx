import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "../components/shared/SectionLabel";
import {ImageWithFallback} from "@/app/components/figma/ImageWithFallback.tsx";
import {img_new} from "@/app/lib/images.ts";

export function MyStoryPage() {
  // Sealife bubble images
  const bubbles = [
    { src: img_new("Sealife", "P1010025", 300, 300).src, size: "large", position: "top-left" },
    { src: img_new("Sealife", "WoebegoneBoat-5", 200, 200).src, size: "large", position: "top-right" },
    { src: img_new("Sealife", "WoebegoneBoat-8", 150, 150).src, size: "medium", position: "middle-left" },
    { src: img_new("Sealife", "WoebegoneBoat-3", 180, 180).src, size: "medium", position: "middle-right" },
    { src: img_new("Sealife", "P1010103", 120, 120).src, size: "small", position: "bottom-left" },
    { src: img_new("Sealife", "P1010353-4", 160, 160).src, size: "small", position: "bottom-right" },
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


          <p>Hello there! I’m Jo :)</p>
          <br/>
          <p> I'm a photographer & storyteller with a big love for documenting the moments that often go unnoticed.
            While the ocean is where I feel most at home, you'll find me pointing a camera at just about anything that
            tells a good story.</p>
          <br/>
          <p>Over the years, I've seen the impact a photograph can have. It can brighten someone's day, change a
            perspective, spark curiosity, preserve a memory they'll treasure forever, or shine a light on stories that
            deserve to be told - especially within the ocean, a major part of our world many people never get to see.
            This little corner of the internet is my portfolio (or, as I like to think of it, a gallery of some of my
            favourite memories). It's a collection of the adventures, wildlife encounters, people, and projects that
            have
            shaped my journey behind the camera.</p>
          <br/>
          <p> If my work resonates with you, I'd love to hear about your next project.
            I offer photography and videography both above and below the surface. From underwater adventures and
            meaningful moments to brand photography, merchandise, tourism campaigns, business social media content and
            visual storytelling that connects with your audience.</p>
          <br/>
          Feel free to get in touch, I’d be thrilled to help bring your story to life.
        </p>
        <Link to="/contact" className="story-page__link">
          Get in Touch <ArrowRight size={11} />
        </Link>
        <div className="story-page__accent-bottom" />
      </div>
    </div>
  );
}
