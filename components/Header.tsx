import Link from "next/link";

export function Header() {
  return (
    <header className="site-header">
      <div className="header-inner container">
        <Link className="brand" href="/" aria-label="Diana Beauty & Academy home">
          <span className="brand-name">
            Diana Beauty <span>&amp; Academy</span>
          </span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/about">Our story</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <Link className="button button-small header-cta" href="/contact">
          Book a visit <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </header>
  );
}
