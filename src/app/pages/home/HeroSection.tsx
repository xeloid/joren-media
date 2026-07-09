import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "../../components/shared/SectionLabel";
import { img_new } from "../../lib/images";
import { buildHeroImageUrl } from "../../lib/heroImage";
import { useSiteSettings } from "../../hooks/useSanityCollections";

// Local fallback — renders instantly from /public, no network wait
const FALLBACK_SRC = img_new("hero", "ScubaDiver", 2400, 1400).src;

export function HeroSection() {
  const { settings } = useSiteSettings();
  const [sanityLoaded, setSanityLoaded] = useState(false);

  // Build the URL with the SAME helper the preload <link> uses (vite.config.ts)
  // so the browser reuses the already-preloaded image instead of re-downloading.
  const heroRef = settings?.heroImage?.asset?._ref;
  const sanitySrc = heroRef ? buildHeroImageUrl(heroRef, 2400, 1400) : null;

  const heroAlt = settings?.heroAlt ?? "Cathedral light through ocean water";

  return (
    <section className="hero">
      {/* Background */}
      <div className="hero__bg">
        {/* Layer 1: local fallback — always visible instantly */}
        <img
          src={FALLBACK_SRC}
          alt={heroAlt}
          className="hero__bg-img"
          style={{ position: "absolute", inset: 0 }}
        />

        {/* Layer 2: Sanity image — fades in over the fallback once loaded */}
        {sanitySrc && (
          <img
            src={sanitySrc}
            alt={heroAlt}
            className="hero__bg-img"
            style={{
              position: "absolute",
              inset: 0,
              opacity: sanityLoaded ? 1 : 0,
              transition: "opacity 0.4s ease-in-out",
            }}
            onLoad={() => setSanityLoaded(true)}
          />
        )}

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
          <p className="hero__body">
            {settings?.heroTagline ??
              "Where silence becomes image — capturing the hidden world beneath the surface, one breath at a time."}
          </p>
          <div className="hero__actions">
            <Link to="/collections" className="btn-primary inline-flex items-center gap-3">
              Explore Work <ArrowRight size={13} />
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
