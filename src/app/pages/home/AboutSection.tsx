import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "../../components/shared/SectionLabel";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { img_new } from "../../lib/images";

export function AboutSection() {
  return (
    <section className="about">
      <div className="about__grid">
        {/* Image */}
        <div className="about__image-wrap">
          <div className="about__image-frame">
            <ImageWithFallback
              /*src={img("1574249292777-391006cfa6c6", 900, 1200)}*/
              src={img_new("hero", "JoWithSeal", 2400, 1400).src}
              alt="Joren diving in the deep ocean"
              className="w-full h-full object-cover"
            />
            <div className="about__image-overlay" />
          </div>
          <div className="about__accent-line" />
        </div>

        {/* Text */}
        <div>
          <SectionLabel>About</SectionLabel>
          <h2 className="about__heading">
            A Life Below
            <br />
            the Surface
          </h2>
          <div className="about__body">
            <p>
              Based in Jervis Bay, my whole life revolved around the sea — no
              matter where I would go I would always return to the ocean. I am
              now dedicated to documenting life's most extraordinary moments,
              from within the ocean to the shores and the skies.
            </p>
            <p>
              My work has appeared in Woebegone and Sydney Weekender campaigns.
              A certified diver and underwater cinematographer, I combine a deep
              understanding of the ocean with an instinct for the decisive
              moment.
            </p>
            <p>
              Available for editorial assignments, conservation campaigns, resort
              photography, and private commissions Australia-wide.
            </p>
          </div>
          <Link to="/story" className="btn-text-underline inline-flex items-center gap-2 mt-9">
            Read My Story <ArrowRight size={11} />
          </Link>
        </div>
      </div>
    </section>
  );
}
