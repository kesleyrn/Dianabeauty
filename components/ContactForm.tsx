"use client";

import type { FormEvent } from "react";

export function ContactForm() {
  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const topic = String(formData.get("topic") ?? "");
    const message = String(formData.get("message") ?? "").trim();
    const text = `Hello Diana Beauty And Academy, I am ${name}. Topic: ${topic}.${message ? ` ${message}` : ""}`;

    window.open(
      `https://wa.me/250783108070?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form className="contact-form" onSubmit={sendMessage}>
      <label htmlFor="name">Your name</label>
      <input id="name" name="name" autoComplete="name" required />
      <label htmlFor="topic">What can we help with?</label>
      <select id="topic" name="topic" defaultValue="Makeup booking">
        <option>Makeup booking</option>
        <option>3-month training course</option>
        <option>6-month training course</option>
        <option>9-month training course</option>
        <option>Something else</option>
      </select>
      <label htmlFor="message">A little more about it</label>
      <textarea
        id="message"
        name="message"
        rows={5}
        placeholder="Your date, the course you are interested in, or any questions..."
      />
      <button className="button form-submit" type="submit">
        Send us a WhatsApp <span aria-hidden="true">↗</span>
      </button>
      <p className="form-note">Your message opens in WhatsApp, ready to send.</p>
    </form>
  );
}
