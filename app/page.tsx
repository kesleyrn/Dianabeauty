import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Bridal beauty",
    description:
      "A look that feels like you, lasts through the happy tears, and photographs beautifully.",
  },
  {
    number: "02",
    title: "Events & celebrations",
    description:
      "Soft glam or a little more drama for graduations, engagements, parties and all your reasons to celebrate.",
  },
  {
    number: "03",
    title: "Photoshoot makeup",
    description:
      "Thoughtful, camera-ready makeup for portraits, fashion shoots and the moments you want to keep.",
  },
  {
    number: "04",
    title: "Learn the craft",
    description:
      "One-to-one lessons and practical courses for curious beginners and future working artists.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">A beauty studio &amp; academy in Kigali</p>
          <h1>
            Come as you are.
            <br />
            <span>Leave feeling like you.</span>
          </h1>
          <p className="hero-description">
            Makeup for the days worth remembering, and practical lessons for
            those ready to create their own.
          </p>
          <div className="hero-actions">
            <Link className="button" href="/contact">
              Let&apos;s talk <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link light-link" href="/about">
              Get to know us <span aria-hidden="true">→</span>
            </Link>
          </div>
          <p className="hero-location">
            <span aria-hidden="true">⌖</span> Kimironko, near Simba
          </p>
        </div>
        <div
          className="hero-photo"
          role="img"
          aria-label="A close-up beauty portrait with softly styled makeup"
        >
          <div className="photo-caption">
            <span>Beauty, with a personal touch</span>
            <span aria-hidden="true">✳</span>
          </div>
        </div>
        <div className="hero-stamp" aria-hidden="true">
          <span>Beauty made</span>
          <strong>personal</strong>
          <span>Kimironko · Kigali</span>
        </div>
      </section>

      <section className="welcome section-padding">
        <div className="container welcome-grid">
          <p className="eyebrow">A little about us</p>
          <div>
            <h2>
              Beauty is personal.
              <br />
              <span>We think it should feel that way.</span>
            </h2>
            <div className="welcome-bottom">
              <p>
                At Diana Beauty &amp; Academy, we take time to listen before we
                pick up a brush. Whether you&apos;re in our chair or learning
                beside us, you&apos;ll find a warm welcome and room to make
                something your own.
              </p>
              <Link className="text-link" href="/about">
                A bit more about us <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="services section-padding">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">What brings you in?</p>
              <h2>A good place to start.</h2>
            </div>
            <p>
              Getting ready for something special? Or ready to learn something
              new? There&apos;s a seat for you here.
            </p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <span className="service-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link
                  className="card-link"
                  href="/contact"
                  aria-label={`Ask us about ${service.title.toLowerCase()}`}
                >
                  <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="academy">
        <div className="academy-photo" role="img" aria-label="Makeup brushes ready for a lesson" />
        <div className="academy-copy">
          <p className="eyebrow">For the ones who want to learn</p>
          <h2>Less watching.<br />More doing.</h2>
          <p>
            Our academy is built around practice. Get comfortable with your
            tools, work on real techniques, and grow your confidence one look
            at a time.
          </p>
          <Link className="text-link light-link" href="/about">
            See what we believe in <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="gallery section-padding">
        <div className="container">
          <div className="section-heading gallery-heading">
            <div>
              <p className="eyebrow">A glimpse of the good stuff</p>
              <h2>From the studio.</h2>
            </div>
            <a
              className="text-link"
              href="https://www.instagram.com/diana_beauty_and_academy/"
              target="_blank"
              rel="noreferrer"
            >
              Find us on Instagram <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="gallery-grid">
            <div
              className="gallery-photo gallery-photo-one"
              role="img"
              aria-label="A close-up portrait of a woman wearing natural makeup"
            />
            <div
              className="gallery-photo gallery-photo-two"
              role="img"
              aria-label="A collection of makeup brushes and cosmetics"
            />
            <div
              className="gallery-photo gallery-photo-three"
              role="img"
              aria-label="A beauty portrait with a soft, glowing finish"
            />
          </div>
        </div>
      </section>

      <section className="closing section-padding">
        <div className="container closing-inner">
          <p className="eyebrow">We&apos;re right here in Kimironko</p>
          <h2>Tell us what you have in mind.</h2>
          <p>Bookings, class dates, a quick question — we&apos;re happy to chat.</p>
          <Link className="button" href="/contact">
            Get in touch <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
