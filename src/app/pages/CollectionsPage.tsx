import { Link } from "react-router";
import { ArrowRight, ExternalLink } from "lucide-react";
import { SectionLabel } from "../components/shared/SectionLabel";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useSanityCollections } from "../hooks/useSanityCollections";

export function CollectionsPage() {
  const { collections } = useSanityCollections();

  return (
    <div className="page-container">
      <div className="page-inner">
        <div className="page-header">
          <SectionLabel>Work</SectionLabel>
          <h1 className="page-title">Collections</h1>
          <p className="page-subtitle">Moments captured into series that matter.</p>
        </div>

        <div className="collections-grid">
          {collections.map((col) => (
            <Link key={col.slug} to={`/collections/${col.slug}`} className="collection-card group">
              <div className="collection-card__frame">
                <ImageWithFallback
                  src={col.cover}
                  alt={col.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="collection-card__overlay" />
                <div className="collection-card__info">
                  <p className="collection-card__count">{col.photos.length} Images</p>
                  <h2 className="collection-card__title">{col.title}</h2>
                  <p className="collection-card__description">{col.description}</p>
                  <span className="collection-card__cta">
                    View Collection <ArrowRight size={10} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* PixieSet note */}
        <div className="pixieset-note">
          <p className="pixieset-note__label">Client Galleries</p>
          <p className="pixieset-note__body">
            Private client galleries are delivered via PixieSet. If you are a
            past client expecting delivery of your photos, check your email for
            your personalised gallery link.
          </p>
          <a
            href="https://pixieset.com"
            target="_blank"
            rel="noopener noreferrer"
            className="pixieset-note__link"
          >
            Access Client Gallery <ExternalLink size={11} />
          </a>
        </div>
      </div>
    </div>
  );
}
