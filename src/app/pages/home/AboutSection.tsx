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
              src={img_new("hero", "JoWithSeal_Me", 2400, 1600).src}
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
            Hey, I'm Jo :)
          </h2>
          <div className="about__body">
            <p>
              <p> I'm a photographer & storyteller with a big love for documenting the moments that often go unnoticed.
                While the ocean is where I feel most at home, you'll find me pointing a camera at just about anything
                that
                tells a good story.</p>
              <br/>
              <p>Over the years, I've seen the impact a photograph can have. It can brighten someone's day, change a
                perspective, spark curiosity, preserve a memory they'll treasure forever, or shine a light on stories
                that
                deserve to be told - especially within the ocean, a major part of our world many people never get to
                see.
                This little corner of the internet is my portfolio (or, as I like to think of it, a gallery of some of
                my
                favourite memories). It's a collection of the adventures, wildlife encounters, people, and projects that
                have
                shaped my journey behind the camera.</p>
              <br/>
              <p> If my work resonates with you, I'd love to hear about your next project.
                I offer photography and videography both above and below the surface. From underwater adventures and
                meaningful moments to brand photography, merchandise, tourism campaigns, business social media content
                and
                visual storytelling that connects with your audience.</p>
              <br/>
              Feel free to get in touch, I’d be thrilled to help bring your story to life.
            </p>
          </div>
          <Link to="/story" className="btn-text-underline inline-flex items-center gap-2 mt-9">
            Read My Story <ArrowRight size={11}/>
          </Link>
        </div>
      </div>
    </section>
  );
}
