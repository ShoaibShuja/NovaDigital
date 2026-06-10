import type { CSSProperties } from "react";

import { HeroArtifact } from "@/components/interactive/hero-artifact";
import { SectionConnector } from "@/components/interactive/section-connector";
import { SiteHeader } from "@/components/site-header";
import { Arrow, BrandLogo, SectionLabel, ServiceIcon } from "@/components/ui";
import { TestimonialCarousel } from "@/components/ui/testimonial";
import { PROCESS, PROJECTS, SERVICES, TESTIMONIALS } from "@/lib/constants";

export function SectionTransition({
  from,
  to,
  target,
  index,
}: {
  from: string;
  to: string;
  target: string;
  index: number;
}) {
  return (
    <SectionConnector from={from} to={to} target={target} index={index} />
  );
}

export function Header() {
  return <SiteHeader activePage="home" />;
}

export function HeroSection() {
  return (
    <section className="hero" id="top">
      <div className="orbit orbit-one" aria-hidden="true" />
      <div className="orbit orbit-two" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span>&#10019;</span> Independent digital studio
          </p>
          <h1>
            Digital experiences
            <br />
            built for <em>what&apos;s next.</em>
          </h1>
          <p className="hero-intro">
            Strategy, design, and engineering for ambitious companies ready to
            make a meaningful move.
          </p>
          <div className="hero-actions">
            <a className="button" href="/contact">
              Start a project <Arrow />
            </a>
            <a className="text-link" href="#work">
              Explore selected work <span>&#8595;</span>
            </a>
          </div>
        </div>
        <HeroArtifact />
      </div>
      <div className="horizon" aria-hidden="true">
        <i />
      </div>
    </section>
  );
}

export function TrustSection() {
  return (
    <section className="about-section" id="about">
      <div className="about-atmosphere" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="trust container">
        <div className="about-copy reveal">
          <SectionLabel>Trusted by ambitious teams</SectionLabel>
          <p className="about-statement">
            A senior digital studio turning complex ideas into{" "}
            <em>clear, memorable experiences.</em>
          </p>
          <div className="brands" aria-label="Client brands">
            <span>&#9651; AETHER</span>
            <span>&#9657; NORTH</span>
            <span>&#9671; MORPH</span>
            <span>&#9673; SOLSTICE</span>
            <span>&#8961; PARALLAX</span>
          </div>
        </div>
        <div className="metrics reveal">
          <div>
            <i>01</i>
            <b>50+</b>
            <span>Projects delivered</span>
          </div>
          <div>
            <i>02</i>
            <b>98%</b>
            <span>Client satisfaction</span>
          </div>
          <div>
            <i>03</i>
            <b>08</b>
            <span>Years in business</span>
          </div>
          <div>
            <i>04</i>
            <b>24/7</b>
            <span>Support & partnership</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="section container" id="services">
      <div className="center-heading reveal">
        <SectionLabel>Capabilities</SectionLabel>
        <h2>
          We build digital systems
          <br />
          that drive real results.
        </h2>
      </div>
      <div className="services-grid">
        {SERVICES.map((service, index) => (
          <article
            className="service-card reveal"
            key={service.title}
            style={{ "--delay": `${index * 70}ms` } as CSSProperties}
          >
            <ServiceIcon type={service.icon} />
            <span className="card-number">0{index + 1}</span>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
            <a href="/contact" aria-label={`Learn more about ${service.title}`}>
              <Arrow />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ProjectsSection() {
  return (
    <section className="section container" id="work">
      <div className="section-heading reveal">
        <div>
          <SectionLabel>Selected work</SectionLabel>
          <h2>
            Built to move
            <br />
            business forward.
          </h2>
        </div>
        <a className="button button-small" href="/portfolio">
          View all work <Arrow />
        </a>
      </div>
      <div className="projects-grid">
        {PROJECTS.map((project, index) => (
          <a
            className="project-card reveal"
            href="/contact"
            key={project.title}
            style={{ "--delay": `${index * 80}ms` } as CSSProperties}
          >
            <div
              className={`project-visual ${project.visual}`}
              aria-hidden="true"
            >
              <i />
              <i />
              <i />
              <i />
              <i />
              <span className="visual-orbit" />
            </div>
            <div className="project-meta">
              <span>
                <small>{project.brand}</small>
                <strong>{project.title}</strong>
                <em>{project.type}</em>
              </span>
              <Arrow />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="section process-section" id="process">
      <div className="container">
        <div className="center-heading reveal">
          <SectionLabel>Our process</SectionLabel>
          <h2>Five steps. One clear direction.</h2>
        </div>
        <ol className="process-grid">
          {PROCESS.map(([number, title, text], index) => (
            <li
              className="process-step reveal"
              key={title}
              style={{ "--delay": `${index * 70}ms` } as CSSProperties}
            >
              <span>{number}</span>
              <div className="process-symbol">
                <i />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="section container testimonial-section" id="insights">
      <div className="center-heading reveal">
        <SectionLabel>Client perspective</SectionLabel>
        <h2>
          Trusted for the work.
          <br />
          Remembered for the partnership.
        </h2>
      </div>
      <TestimonialCarousel
        items={TESTIMONIALS}
        autoplay
        autoplayMs={6000}
      />
    </section>
  );
}

export function CtaSection() {
  return (
    <section className="cta-section" id="contact">
      <div className="cta-orbit" aria-hidden="true" />
      <div className="container cta-inner">
        <div>
          <SectionLabel>Your next chapter</SectionLabel>
          <h2>
            Ready to build something
            <br />
            <em>extraordinary?</em>
          </h2>
          <p>Let&apos;s create a digital experience that sets you apart.</p>
        </div>
        <a className="button button-large" href="/contact">
          Start a project <Arrow />
        </a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer container">
      <a className="logo" href="#top">
        <BrandLogo />
      </a>
      <p>&#169; 2026 Nova Digital. All rights reserved.</p>
      <div>
        <a href="#about">About</a>
        <a href="#insights">Insights</a>
        <a href="/contact">Privacy</a>
        <a href="#top" aria-label="Back to top">
          &#8593;
        </a>
      </div>
    </footer>
  );
}
