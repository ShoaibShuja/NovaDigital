import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  AtSign,
  Camera,
  Mail,
  MessageCircle,
  UsersRound,
} from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { BrandLogo, SectionLabel } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact | Nova Digital",
  description: "Start a project with Nova Digital or connect with us online.",
};

const SOCIALS = [
  {
    name: "WhatsApp",
    handle: "+93 785 666 449",
    href: "https://wa.me/93785666449",
    icon: MessageCircle,
  },
  {
    name: "Facebook",
    handle: "Nova Digital",
    href: "https://www.facebook.com/profile.php?id=61590528898934",
    icon: UsersRound,
  },
  {
    name: "Instagram",
    handle: "@novadigital.af",
    href: "https://www.instagram.com/novadigital.af/",
    icon: Camera,
  },
  {
    name: "Threads",
    handle: "@novadigital.af",
    href: "https://www.threads.com/@novadigital.af?hl=en",
    icon: AtSign,
  },
] as const;

export default function ContactPage() {
  return (
    <main className="contact-page" id="page-content">
      <div className="noise" aria-hidden="true" />
      <div className="contact-atmosphere" aria-hidden="true">
        <span />
        <span />
        <span />
        <div className="contact-signal contact-signal--background">
          <span className="contact-signal__orbit" />
          <span className="contact-signal__orbit" />
          <span className="contact-signal__core">ND</span>
          <span className="contact-signal__line" />
        </div>
      </div>

      <nav className="nav contact-nav container" aria-label="Contact page navigation">
        <Link className="logo" href="/" aria-label="Nova Digital home">
          <BrandLogo />
        </Link>
        <div className="nav-links">
          <Link href="/#top">Home</Link>
          <Link href="/#about">About</Link>
          <Link href="/#services">Services</Link>
          <Link href="/#work">Work</Link>
          <Link href="/#process">Process</Link>
          <Link href="/#insights">Insights</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <Link className="button button-small" href="/">
          <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" /> Back home
        </Link>
      </nav>

      <section className="contact-social container" aria-labelledby="social-heading">
        <div className="contact-section-heading">
          <div>
            <SectionLabel>Social channels</SectionLabel>
            <h2 id="social-heading">Connect with us.</h2>
          </div>
          <p>Follow the work, send a quick message, or start the conversation wherever suits you.</p>
        </div>

        <div className="social-console">
          <span className="social-console__status">5 channels online</span>
          <div className="social-icon-row">
            {SOCIALS.map(({ name, handle, href, icon: Icon }, index) => (
              <a href={href} target="_blank" rel="noopener noreferrer" key={name} aria-label={`${name}: ${handle}`}>
                <span className="social-icon-row__icon">
                  <Icon size={24} strokeWidth={1.35} aria-hidden="true" />
                </span>
                <strong>{name}</strong>
                <small>{handle}</small>
                <i>0{index + 1}</i>
              </a>
            ))}
            <a
              href="https://x.com/novadigitaldev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X: @novadigitaldev"
            >
              <span className="social-icon-row__icon social-icon-row__x" aria-hidden="true">X</span>
              <strong>X</strong>
              <small>@novadigitaldev</small>
              <i>05</i>
            </a>
          </div>
        </div>
      </section>

      <section className="contact-email container" aria-labelledby="email-heading">
        <div className="contact-email__details">
          <SectionLabel>Direct contact</SectionLabel>
          <h2 id="email-heading">Prefer email?</h2>
          <p>
            Send a note directly or use the form. We aim to respond within one business day.
          </p>
          <a className="contact-email__link" href="mailto:novadigital.af@gmail.com">
            <span>
              <Mail size={20} strokeWidth={1.4} aria-hidden="true" />
            </span>
            <strong>novadigital.af@gmail.com</strong>
            <ArrowUpRight size={18} strokeWidth={1.4} aria-hidden="true" />
          </a>
          <div className="contact-email__meta">
            <span>Response window</span>
            <strong>Within 1 business day</strong>
          </div>
        </div>
        <ContactForm />
      </section>

      <footer className="footer contact-footer container">
        <Link className="logo" href="/">
          <BrandLogo />
        </Link>
        <p>&#169; 2026 Nova Digital. All rights reserved.</p>
        <Link href="/" aria-label="Back to home">
          Home <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </footer>
    </main>
  );
}
