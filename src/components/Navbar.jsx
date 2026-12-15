import { useEffect, useState } from "react";
import { site } from "../config/site.js";
import { useActiveSection } from "../hooks/useActiveSection.js";

function Availability({ className = "" }) {
  return (
    <p className={`availability ${className}`}>
      <span className="availability__dot" aria-hidden="true" />
      {site.availability}
    </p>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(site.nav.map((item) => item.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu with Escape and lock page scroll while it is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav${scrolled ? " nav--scrolled" : ""}${open ? " nav--open" : ""}`}>
      <div className="container nav__inner">
        <a href="#home" className="nav__brand" onClick={close}>
          {site.name.toUpperCase()}
        </a>

        <nav className="nav__links" aria-label="Primary">
          <ul>
            {site.nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={active === item.id ? "is-active" : undefined}
                  aria-current={active === item.id ? "true" : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Availability className="nav__availability" />

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="nav__toggle-bars" aria-hidden="true" />
        </button>
      </div>

      <div id="mobile-menu" className="nav__panel" hidden={!open}>
        <div className="container">
          <ul>
            {site.nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} onClick={close}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <Availability className="nav__panel-availability" />
        </div>
      </div>
    </header>
  );
}
