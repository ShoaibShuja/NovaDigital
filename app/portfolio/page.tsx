import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import { ScrollNavigator } from "@/components/interactive/scroll-navigator";
import { SiteHeader } from "@/components/site-header";
import { Arrow, BrandLogo, SectionLabel } from "@/components/ui";
import "./portfolio.css";

export const metadata: Metadata = {
  title: "Portfolio | Nova Digital",
  description:
    "Explore selected brand, web, and digital product work from Nova Digital.",
};

const PROJECTS = [
  {
    index: "01",
    code: "AETHER / DIGITAL PLATFORM",
    title: "Aether Habitat",
    summary:
      "A digital flagship for an architecture studio designing adaptive, lower-impact spaces for a changing world.",
    services: ["Digital strategy", "Web design", "Development"],
    outcome: ["42%", "Lower impact"],
    signal: ["18", "Global sites"],
    visual: "aether",
  },
  {
    index: "02",
    code: "MORPH / COMMERCE EXPERIENCE",
    title: "Morph Objects",
    summary:
      "A tactile commerce experience that turns a collection of sculptural home objects into an expressive digital gallery.",
    services: ["Art direction", "E-commerce", "Interaction design"],
    outcome: ["2.4x", "Product discovery"],
    signal: ["38%", "More engagement"],
    visual: "morph",
  },
  {
    index: "03",
    code: "NORTH / BRAND AND WEB",
    title: "North Systems",
    summary:
      "A precise brand and web system that makes complex infrastructure feel clear, credible, and ready for what comes next.",
    services: ["Brand system", "Content design", "Web development"],
    outcome: ["3.1x", "Qualified leads"],
    signal: ["61%", "Faster publishing"],
    visual: "north",
  },
] as const;

const PORTFOLIO_SCROLL_STOPS = [
  ["top", "Start"],
  ["projects", "Projects"],
  ["portfolio-cta", "Contact"],
] as const;

function ProjectVisual({ type, title }: { type: string; title: string }) {
  return (
    <div className={`portfolio-project__visual portfolio-project__visual--${type}`} aria-label={`${title} placeholder project visual`}>
      <div className="portfolio-project__visual-grid" aria-hidden="true" />
      <span className="portfolio-project__visual-code" aria-hidden="true">ND / SELECTED WORK</span>
      <span className="portfolio-project__visual-status" aria-hidden="true"><i /> Case study pending</span>
      <div className="portfolio-project__art" aria-hidden="true">
        <i /><i /><i /><i /><i />
      </div>
      <span className="portfolio-project__reticle" aria-hidden="true"><i /></span>
      <span className="portfolio-project__coordinate" aria-hidden="true">34.5553° N / 69.2075° E</span>
    </div>
  );
}

export default function PortfolioPage() {
  return (
    <main className="portfolio-page" id="page-content">
      <div className="noise" aria-hidden="true" />
      <ScrollNavigator stops={PORTFOLIO_SCROLL_STOPS} />
      <SiteHeader activePage="portfolio" className="portfolio-nav" />

      <header className="portfolio-hero container" id="top">
        <div className="portfolio-hero__atmosphere" aria-hidden="true">
          <span /><span /><span />
        </div>
        <div className="portfolio-hero__copy">
          <SectionLabel>Portfolio / Selected work</SectionLabel>
          <h1>
            Work built to create
            <br />
            <em>meaningful movement.</em>
          </h1>
          <p>
            A selection of digital experiences shaped through strategy, design,
            and engineering. Built to clarify the story and move the business forward.
          </p>
        </div>
        <div className="portfolio-hero__index" aria-label="Portfolio overview">
          <span>Project index</span>
          <strong>03</strong>
          <small>Selected projects<br />2024 — 2026</small>
        </div>
        <a className="portfolio-hero__scroll" href="#projects">
          Scroll to explore <span aria-hidden="true">↓</span>
        </a>
      </header>

      <section className="portfolio-projects container" id="projects" aria-labelledby="projects-heading">
        <div className="portfolio-projects__heading">
          <SectionLabel>Case study index</SectionLabel>
          <p id="projects-heading">Three snapshots of how we turn ambitious ideas into focused digital systems.</p>
        </div>

        {PROJECTS.map((project, index) => (
          <article
            className="portfolio-project reveal"
            key={project.title}
            style={{ "--delay": `${index * 80}ms` } as CSSProperties}
          >
            <ProjectVisual type={project.visual} title={project.title} />
            <div className="portfolio-project__details">
              <div className="portfolio-project__topline">
                <span>{project.index}</span>
                <small>{project.code}</small>
                <em>Placeholder project</em>
              </div>
              <h2>{project.title}</h2>
              <p>{project.summary}</p>
              <ul aria-label={`${project.title} services`}>
                {project.services.map((service) => <li key={service}>{service}</li>)}
              </ul>
              <div className="portfolio-project__metrics">
                <span><strong>{project.outcome[0]}</strong><small>{project.outcome[1]}</small></span>
                <span><strong>{project.signal[0]}</strong><small>{project.signal[1]}</small></span>
                <span className="portfolio-project__pending">Full case study<br />coming soon</span>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="portfolio-cta" id="portfolio-cta">
        <div className="portfolio-cta__signal" aria-hidden="true"><i /><i /><i /></div>
        <div className="container portfolio-cta__inner">
          <div>
            <SectionLabel>Have a project in mind?</SectionLabel>
            <h2>
              Let&apos;s build work
              <br />
              worth <em>showing.</em>
            </h2>
          </div>
          <Link className="button button-large" href="/contact">
            Start a project <Arrow />
          </Link>
        </div>
      </section>

      <footer className="footer portfolio-footer container">
        <Link className="logo" href="/" prefetch={false}>
          <BrandLogo />
        </Link>
        <p>&#169; 2026 Nova Digital. All rights reserved.</p>
        <div>
          <Link href="/" prefetch={false}>Home</Link>
          <Link href="/contact" prefetch={false}>Contact</Link>
          <a href="#top" aria-label="Back to top">&#8593;</a>
        </div>
      </footer>
    </main>
  );
}
