import { useEffect, useState } from "react";
import { navLinks, site } from "../data/content";
import { useActiveSection } from "../hooks/useActiveSection";

export function Nav() {
  const [open, setOpen] = useState(false);
  const activeHref = useActiveSection();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="nav">
      <div className="container nav__inner">
        <a className="nav__brand" href="#top" onClick={close}>
          {site.name}
        </a>

        <nav aria-label="Primary">
          <ul className="nav__links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={activeHref === link.href ? "page" : undefined}
                  className={activeHref === link.href ? "is-active" : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="nav__cv" href={site.cvPath} download>
          {site.cvLabel}
        </a>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
        </button>
      </div>

      <div id="mobile-nav" className={`nav__drawer${open ? " is-open" : ""}`}>
        <ul>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={close}
                aria-current={activeHref === link.href ? "page" : undefined}
                className={activeHref === link.href ? "is-active" : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a className="nav__drawer-cv" href={site.cvPath} download onClick={close}>
          {site.cvLabel}
        </a>
      </div>
    </header>
  );
}
