import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our story",
  description:
    "Meet Diana Beauty & Academy in Kigali. Explore practical 3-, 6-, and 9-month beauty training courses with an RTB-accredited certificate.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <p className="eyebrow">Our story</p>
          <h1>
            A love for beauty.
            <br />
            <span>A real love for teaching it.</span>
          </h1>
          <p>
            Diana Beauty &amp; Academy is a friendly studio in Kimironko where
            great makeup and hands-on learning come together.
          </p>
        </div>
      </section>
      <section className="story section-padding">
        <div className="container story-grid">
          <div
            className="story-photo"
            role="img"
            aria-label="A makeup artist at work in a beauty studio"
          />
          <div className="story-copy">
            <p className="eyebrow">A note from the studio</p>
            <h2>We learn by practice.</h2>
            <p>
              We believe the best beauty work starts with listening. Every face
              is different, every occasion has its own feeling, and the best
              result is the one that still feels like you.
            </p>
            <p>
              That same thought shapes our academy. Instead of just watching
              from the side, students get stuck in — building skills through
              practice, patience and a little bit of play.
            </p>
            <p>
              Choose a 3-, 6-, or 9-month short course. Students who complete
              their training receive an RTB-accredited certificate.
            </p>
            <p>
              We&apos;re based in Kimironko, near Simba, and we&apos;d love to
              welcome you in, whether you&apos;re here for a special day or
              your very first lesson.
            </p>
            <Link className="button" href="/contact">
              Come say hello <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="values section-padding">
        <div className="container">
          <p className="eyebrow">What matters to us</p>
          <div className="values-grid">
            <article>
              <span>01</span>
              <h2>Keep it personal.</h2>
              <p>We start with you, not a trend or a one-size-fits-all look.</p>
            </article>
            <article>
              <span>02</span>
              <h2>Learn by doing.</h2>
              <p>Good skills come from getting hands-on and asking questions.</p>
            </article>
            <article>
              <span>03</span>
              <h2>Make room to grow.</h2>
              <p>Everyone starts somewhere. We make sure you feel welcome there.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="about-end section-padding">
        <div className="container about-end-inner">
          <h2>Have a look in mind, or a skill to learn?</h2>
          <Link className="button" href="/contact">
            We&apos;re listening <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
