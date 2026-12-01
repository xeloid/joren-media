import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "../../components/shared/SectionLabel";
import { heroImage } from "../../lib/images";
import { useSiteSettings } from "../../hooks/useSanityCollections";

const FALLBACK_SRC = heroImage("ScubaDiver");

export function HeroSection() {
  const settings = useSiteSettings();
  const heroSrc = settings?.heroImageUrl ?? FALLBACK_SRC;
  const heroAlt = settings?.heroAlt ?? "Scuba diver underwater";

  return (
    <section className="hero">
      <div className="hero__bg">
        <img
          src={heroSrc}
          alt={heroAlt}
          className="hero__bg-img"
        />
        <div className="hero__bg-gradient-v" />
        <div className="hero__bg-gradient-h" />
      </div>

      <div className="hero__content">
        <div className="hero__text">
          <SectionLabel>Over &amp; Underwater Photography</SectionLabel>
          <h1 className="hero__heading">
            JoRen
            <br />
            Media
          </h1>
          {settings?.heroTagline && <p className="hero__body">{settings.heroTagline}</p>}
          <div className="hero__actions">
            <Link to="/collections" className="btn-primary inline-flex items-center gap-3">
              Explore My Work <ArrowRight size={13} />
            </Link>
            <Link to="/contact" className="btn-text">
              Commission a Shoot
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="hero__scroll-cue">
        <div className="hero__scroll-line" />
        <span className="hero__scroll-label">Scroll</span>
      </div>
    </section>
  );
}
