import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-intro">
            <Link className="footer-brand" href="/">
              Diana Beauty <span>&amp; Academy</span>
            </Link>
            <p>
              Good makeup should still feel like you. Good teaching should leave
              you confident enough to do it yourself.
            </p>
            <span className="footer-note">
              3, 6 &amp; 9-month courses · RTB-accredited certificate
            </span>
          </div>
          <div className="footer-column">
            <h2>Explore</h2>
            <Link href="/">Home</Link>
            <Link href="/about">Our story</Link>
            <Link href="/contact">Get in touch</Link>
          </div>
          <div className="footer-column">
            <h2>Find us</h2>
            <p>Kimironko, near Simba</p>
            <p>Kigali, Rwanda</p>
            <a href="tel:+250783108070">+250 783 108 070</a>
          </div>
          <div className="footer-column">
            <h2>Say hello</h2>
            <a
              href="https://www.instagram.com/diana_beauty_and_academy/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram <span aria-hidden="true">↗</span>
            </a>
            <a href="https://wa.me/250783108070" target="_blank" rel="noreferrer">
              WhatsApp <span aria-hidden="true">↗</span>
            </a>
            <Link href="/contact">Ask about classes</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Diana Beauty &amp; Academy</span>
          <span>Made with care in Kigali</span>
        </div>
      </div>
    </footer>
  );
}
