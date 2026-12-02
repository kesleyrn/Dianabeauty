"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    window.addEventListener("resize", closeMenu);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("resize", closeMenu);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <header className={menuOpen ? "site-header menu-open" : "site-header"}>
      <div className="header-inner container">
        <Link className="brand" href="/" aria-label="Diana Beauty & Academy home">
          <span className="brand-name">
            Diana Beauty <span>&amp; Academy</span>
          </span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav id="main-navigation" className="main-nav" aria-label="Main navigation">
          <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/about" onClick={() => setMenuOpen(false)}>Our story</Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
          <Link className="mobile-nav-cta" href="/contact" onClick={() => setMenuOpen(false)}>
            Book a visit <span aria-hidden="true">↗</span>
          </Link>
        </nav>
        <Link className="button button-small header-cta" href="/contact">
          Book a visit <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </header>
  );
}
