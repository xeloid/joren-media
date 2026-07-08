import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "../../components/shared/SectionLabel";
import { img_new } from "../../lib/images";

export function HeroSection() {
  return (
    <section className="hero">
      {/* Background */}
      <div className="hero__bg">
        <img
          /*src={img("1682686580849-3e7f67df4015", 2400, 1400)}*/
          src={img_new("hero", "Scuba Diver", 2400, 1400).src}
          alt="Cathedral light through ocean water"
          className="hero__bg-img"
        />
        <div /*className="hero__bg-gradient-v" />
        <div className="hero__bg-gradient-h" *//>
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
            Where silence becomes image — capturing the hidden world beneath the
            surface, one breath at a time.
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
