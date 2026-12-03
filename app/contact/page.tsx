import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Get in touch",
  description:
    "Ask about 3-, 6-, and 9-month beauty courses and RTB-accredited certificates at Diana Beauty & Academy in Kigali.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-intro contact-intro">
        <div className="container">
          <p className="eyebrow">Get in touch</p>
          <h1>
            We&apos;d love to
            <br />
            <span>hear from you.</span>
          </h1>
          <p>
            Ask us about our 3-, 6-, and 9-month beauty courses and RTB-accredited
            certificate, or tell us what you&apos;re planning. We&apos;ll take it
            from there.
          </p>
        </div>
      </section>
      <section className="contact-section section-padding">
        <div className="container contact-grid">
          <div className="contact-details">
            <p className="eyebrow">Come by or say hello</p>
            <h2>Let&apos;s make a plan.</h2>
            <p>
              Questions about a booking or the next academy class? Send a note
              and we&apos;ll get back to you on WhatsApp.
            </p>
            <div className="contact-detail">
              <span className="detail-label">Find the studio</span>
              <a
                href="https://maps.google.com/?q=Kimironko+near+Simba+Kigali"
                target="_blank"
                rel="noreferrer"
              >
                Kimironko, near Simba
                <br />
                Kigali, Rwanda <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="contact-detail">
              <span className="detail-label">Give us a ring</span>
              <a href="tel:+250783108070">+250 783 108 070</a>
            </div>
            <div className="contact-detail">
              <span className="detail-label">Follow along</span>
              <a
                href="https://www.instagram.com/diana_beauty_and_academy/"
                target="_blank"
                rel="noreferrer"
              >
                @diana_beauty_and_academy <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
