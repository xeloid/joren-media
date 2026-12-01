import { useRef } from "react";
import { useNavigate } from "react-router";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { SectionLabel } from "../../components/shared/SectionLabel";
import { ImageWithFallback } from "../../components/shared/ImageWithFallback";
import { useSanityCollections } from "../../hooks/useSanityCollections";

export function CollectionsCarouselSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const collections = useSanityCollections();

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    // Scroll by one card width (25% of the track width)
    const cardWidth = scrollRef.current.offsetWidth / 4;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -cardWidth : cardWidth,
      behavior: "smooth",
    });
  };

  return (
    <section className="carousel-section">
      <div className="carousel-section__header">
        <div>
          <SectionLabel>Portfolio</SectionLabel>
          <h2 className="carousel-section__heading">Collections</h2>
        </div>
        <div className="carousel-section__controls">
          <button
            onClick={() => scroll("left")}
            className="icon-btn"
            aria-label="Scroll left"
          >
            <ChevronLeft size={15} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="icon-btn"
            aria-label="Scroll right"
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      <div ref={scrollRef} className="carousel-section__track">
        {collections.map((col) => (
          <button
            key={col.slug}
            onClick={() => navigate(`/collections/${col.slug}`)}
            className="carousel-card group"
          >
            <div className="carousel-card__frame">
              <ImageWithFallback
                src={col.cover}
                alt={col.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="carousel-card__overlay" />
              <div className="carousel-card__info">
                <p className="carousel-card__count">{col.photos.length} Images</p>
                <h3 className="carousel-card__title">{col.title}</h3>
                <div className="carousel-card__cta">
                  View <ArrowRight size={10} />
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
