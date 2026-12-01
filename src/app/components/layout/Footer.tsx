import { Link } from "react-router";
import { InstagramIcon } from "../shared/InstagramIcon";

const FOOTER_LINKS = [
  ["/", "Home"],
  ["/collections", "Collections"],
  ["/contact", "Contact"],
  ["/story", "My Story"],
] as const;

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__grid">
        {/* Brand */}
        <div>
          <div className="footer__brand">JO REN MEDIA</div>
          <p className="footer__tagline">
            Available for commercial, editorial, and private commissions worldwide.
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
            <a
              href="https://www.instagram.com/jo.renn/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__contact-link footer__contact-link--icon"
            >
              <InstagramIcon size={13} /> @jo.renn
            </a>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} Jo Ren Media. All rights reserved.</span>
        <span className="footer__bottom-label">Over &amp; Underwater Photography</span>
      </div>
    </footer>
  );
}
