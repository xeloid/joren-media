import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "../../components/shared/SectionLabel";
import { ImageWithFallback } from "../../components/shared/ImageWithFallback";
import { FEATURED_SLUG } from "../../data";
import { useSanityCollections } from "../../hooks/useSanityCollections";

export function FeaturedCollectionSection() {
  const collections = useSanityCollections();
  const col = collections.find((c) => c.slug === FEATURED_SLUG) ?? collections[0];
  if (!col) return null;

  return (
    <section className="featured">
      <div className="featured__inner">
        {/* Header */}
        <div className="featured__header">
          <div>
            <SectionLabel>Featured Collection</SectionLabel>
            <h2 className="featured__heading">{col.title}</h2>
            <p className="featured__description">{col.description}</p>
          </div>
          <Link to={`/collections/${col.slug}`} className="btn-text hidden md:inline-flex items-center gap-2">
            See All <ArrowRight size={11} />
          </Link>
        </div>

        {/* Mosaic: one large, two stacked */}
        <div className="featured__mosaic">
          <div className="featured__mosaic-main group">
            <ImageWithFallback
              src={col.photos[0]}
              alt={`${col.title} - photo 1`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
          <div className="featured__mosaic-top group">
            <ImageWithFallback
              src={col.photos[1]}
              alt={`${col.title} - photo 2`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
          <div className="featured__mosaic-bottom group">
            <ImageWithFallback
              src={col.photos[2]}
              alt={`${col.title} - photo 3`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
        </div>

        {/* Second row: three equal */}
        <div className="featured__mosaic-row">
          {col.photos.slice(3, 6).map((src, i) => (
            <div key={src} className="featured__mosaic-cell group">
              <ImageWithFallback
                src={src}
                alt={`${col.title} - photo ${i + 4}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          ))}
        </div>

        <div className="featured__cta-wrap">
          <Link to={`/collections/${col.slug}`} className="btn-outline-accent inline-flex items-center gap-3">
            See Full Collection <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}
