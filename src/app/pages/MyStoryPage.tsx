import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "../components/shared/SectionLabel";

export function MyStoryPage() {
  return (
    <div className="story-page">
      <div className="story-page__inner">
        <div className="story-page__accent-top" />
        <SectionLabel>Coming Soon</SectionLabel>
        <h1 className="story-page__heading">My Story</h1>
        <p className="story-page__body">
          A personal account of twenty years beneath the surface and the moments
          that shaped a life devoted to capturing movement and life. Coming soon.
        </p>
        <Link to="/contact" className="story-page__link">
          Get in Touch <ArrowRight size={11} />
        </Link>
        <div className="story-page__accent-bottom" />
      </div>
    </div>
  );
}
