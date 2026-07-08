import { Link } from "react-router";
import { Instagram } from "lucide-react";

const FOOTER_LINKS = [
  ["/", "Home"],
  ["/collections", "Collections"],
  // ["/store", "Store"],
  ["/contact", "Contact"],
  ["/story", "My Story"],
] as const;

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__grid">
        {/* Brand */}
        <div>
          <div className="footer__brand">JOREN MEDIA</div>
          <p className="footer__tagline">
            Capturing the silence and splendour beneath the surface. Available
            for commercial, editorial, and private commissions worldwide.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <div className="footer__section-label">Navigate</div>
          <div className="footer__nav-links">
            {FOOTER_LINKS.map(([to, label]) => (
              <Link key={to} to={to} className="footer__nav-link">
                {label}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <div className="footer__section-label">Get in Touch</div>
          <div className="footer__contact-links">
            <a href="mailto:hello@jorenmedia.com" className="footer__contact-link">
              hello@jorenmedia.com
            </a>
            <a
              href="https://instagram.com/jorenmedia"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__contact-link footer__contact-link--icon"
            >
              {/* <Instagram size={13} /> @jorenmedia */}
            </a>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <span>© 2026 Joren Media. All rights reserved.</span>
        <span className="footer__bottom-label">Underwater Photography</span>
      </div>
    </footer>
  );
}
