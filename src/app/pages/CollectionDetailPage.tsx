import { Link, useParams } from "react-router";
import { ChevronLeft, ShoppingBag } from "lucide-react";
import { SectionLabel } from "../components/shared/SectionLabel";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { COLLECTIONS } from "../data";

export function CollectionDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const col = COLLECTIONS.find((c) => c.slug === slug);

  if (!col) {
    return (
      <div className="not-found">Collection not found.</div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-inner">
        <Link to="/collections" className="back-link">
          <ChevronLeft size={11} /> All Collections
        </Link>

        <div className="page-header">
          <SectionLabel>Collection</SectionLabel>
          <h1 className="page-title">{col.title}</h1>
          <p className="page-subtitle">{col.description}</p>
        </div>

        {/* Masonry gallery */}
        <div className="masonry-gallery">
          {col.photos.map((src, i) => (
            <div key={i} className="masonry-gallery__item group">
              <ImageWithFallback
                src={src}
                alt={`${col.title} — photograph ${i + 1}`}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          ))}
        </div>

        <div className="collection-detail__actions">
          {/* TO DO: Update the link to a request link to the collection's pixieset store*/}
          {/* <Link to="https://pixieset.com" className="btn-primary inline-flex items-center gap-3">
            <ShoppingBag size={13} /> Shop Prints
          </Link>  */}
          <Link to="/contact" className="btn-outline-accent inline-flex items-center gap-3">
            Commission a Shoot
          </Link>
        </div>
      </div>
    </div>
  );
}
