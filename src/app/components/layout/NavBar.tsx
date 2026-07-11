import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "../shared/ThemeToggle";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/collections", label: "Collections" },
  { to: "/contact", label: "Contact" },
  { to: "/story", label: "My Story" },
];

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [nearBottom, setNearBottom] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => {
      setScrolled(window.scrollY > 50);
      // Hide ocean button after scrolling past the hero/top section (~1 viewport height)
      setNearBottom(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav className={`nav-bar ${scrolled ? "nav-bar--scrolled" : ""}`}>
      <div className="nav-bar__inner">
        <Link to="/" className="nav-bar__logo">
          {/*<img
            src="/images/logos/JoRenMedia_Logo.png" 
            alt="Jo Ren Media" 
            className="nav-bar__logo-img"
          />*/}
          <span>JO REN MEDIA</span>
        </Link>

        {/* Desktop links */}
        <div className="nav-bar__desktop-links">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `nav-link ${isActive ? "nav-link--active" : ""}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          {!nearBottom && <ThemeToggle />}
        </div>

        {/* Mobile: theme toggle + hamburger */}
        <div className="flex items-center gap-3 md:hidden">
          {!nearBottom && <ThemeToggle />}
          <button
            className="nav-bar__mobile-toggle"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="nav-bar__drawer">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `nav-link nav-link--mobile ${isActive ? "nav-link--active" : ""}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}
