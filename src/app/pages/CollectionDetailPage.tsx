import { Link, useParams } from "react-router";
import { ChevronLeft } from "lucide-react";
import { SectionLabel } from "../components/shared/SectionLabel";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useSanityCollection } from "../hooks/useSanityCollections";

export function CollectionDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { collection: col, loading } = useSanityCollection(slug ?? "");

  if (!col && !loading) {
    return (
      <div className="not-found">Collection not found.</div>
    );
  }

  if (!col) return null;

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
                alt={`${col.title} - photograph ${i + 1}`}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          ))}
        </div>

        <div className="collection-detail__actions">
          {col.pixiesetUrl && (
            <a
              href={col.pixiesetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-3"
            >
              View Client Gallery
            </a>
          )}
          <Link to="/contact" className="btn-outline-accent inline-flex items-center gap-3">
            Commission a Shoot
          </Link>
        </div>
      </div>
    </div>
  );
}
