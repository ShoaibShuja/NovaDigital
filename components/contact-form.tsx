"use client";

import type { FormEvent } from "react";
import { ArrowUpRight, Send } from "lucide-react";

const CONTACT_EMAIL = "novadigital.af@gmail.com";

export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const phone = String(data.get("phone") ?? "").trim() || "Not provided";
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`Project inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nProject details:\n${message}`,
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form__heading">
        <span>
          <Send size={15} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <div>
          <p>Direct transmission</p>
          <h2>Tell us what you&apos;re building.</h2>
        </div>
      </div>

      <div className="contact-form__grid">
        <label>
          <span>Name *</span>
          <input name="name" type="text" autoComplete="name" required placeholder="Your name" />
        </label>
        <label>
          <span>Email *</span>
          <input name="email" type="email" autoComplete="email" required placeholder="you@company.com" />
        </label>
        <label className="contact-form__wide">
          <span>Phone</span>
          <input name="phone" type="tel" autoComplete="tel" placeholder="+93 ..." />
        </label>
        <label className="contact-form__wide">
          <span>Project details *</span>
          <textarea
            name="message"
            required
            rows={6}
            placeholder="A short brief, timeline, goals, and anything else we should know."
          />
        </label>
      </div>

      <button className="button contact-form__submit" type="submit">
        Open email draft <ArrowUpRight size={17} strokeWidth={1.5} aria-hidden="true" />
      </button>
      <p className="contact-form__note">
        This opens your default email app. No form data is stored on this website.
      </p>
    </form>
  );
}
