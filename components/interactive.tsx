"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Testimonial = { quote: string; name: string; role: string };

const SCROLL_STOPS = [
  ["top", "Start"],
  ["about", "About"],
  ["services", "Services"],
  ["work", "Work"],
  ["process", "Process"],
  ["insights", "Voices"],
] as const;

type ScrollStopId = (typeof SCROLL_STOPS)[number][0];

export function SectionConnector({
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
  const connectorRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  const resetPath = () => {
    pathRef.current?.setAttribute(
      "d",
      "M0 60 C210 60 315 60 500 60 C685 60 790 60 1000 60",
    );
    connectorRef.current?.style.removeProperty("--signal-x");
    connectorRef.current?.style.removeProperty("--signal-y");
    connectorRef.current?.removeAttribute("data-active");
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const connector = connectorRef.current;
    const path = pathRef.current;
    if (!connector || !path) return;

    const rect = connector.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const y = Math.min(104, Math.max(16, event.clientY - rect.top - 17));
    const bend = 60 + (y - 60) * Math.sin(Math.PI * x) * 0.72;

    connector.style.setProperty("--signal-x", `${x * 100}%`);
    connector.style.setProperty("--signal-y", `${y + 17}px`);
    connector.dataset.active = "true";
    path.setAttribute(
      "d",
      `M0 60 C210 60 315 ${bend} 500 ${bend} C685 ${bend} 790 60 1000 60`,
    );
  };

  return (
    <div
      className="section-connector"
      ref={connectorRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPath}
      aria-label={`${from} to ${to}`}
    >
      <span className="section-connector__label section-connector__label--from">
        {String(index).padStart(2, "0")} / {from}
      </span>
      <span className="section-connector__index" aria-hidden="true">
        <i />
        Signal route {String(index).padStart(2, "0")}
        <i />
      </span>
      <svg
        className="section-connector__rail"
        viewBox="0 0 1000 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="section-connector__echo section-connector__echo--top"
          d="M0 60 C210 60 315 60 500 60 C685 60 790 60 1000 60"
        />
        <path
          className="section-connector__guide"
          d="M0 60 C210 60 315 60 500 60 C685 60 790 60 1000 60"
        />
        <path
          className="section-connector__signal"
          ref={pathRef}
          pathLength="1"
          d="M0 60 C210 60 315 60 500 60 C685 60 790 60 1000 60"
        />
        <path
          className="section-connector__pulse"
          pathLength="1"
          d="M0 60 C210 60 315 60 500 60 C685 60 790 60 1000 60"
        />
        <path
          className="section-connector__echo section-connector__echo--bottom"
          d="M0 60 C210 60 315 60 500 60 C685 60 790 60 1000 60"
        />
      </svg>
      <button
        className="section-connector__node"
        type="button"
        onClick={() =>
          document.getElementById(target)?.scrollIntoView({ behavior: "smooth" })
        }
        aria-label={`Continue to ${to}`}
      >
        <i />
        <span>Enter {to}</span>
      </button>
      <span className="section-connector__label section-connector__label--to">
        {to} / {String(index + 1).padStart(2, "0")}
      </span>
      <span className="section-connector__pointer" aria-hidden="true" />
    </div>
  );
}

export function ScrollNavigator() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState<ScrollStopId>("top");
  const [dragging, setDragging] = useState(false);

  const scrollToProgress = (nextProgress: number, behavior: ScrollBehavior = "smooth") => {
    const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({
      top: Math.min(1, Math.max(0, nextProgress)) * scrollRange,
      behavior,
    });
  };

  const jumpToSection = (id: ScrollStopId) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    let frame = 0;
    let lastY = window.scrollY;
    let movementTimer = 0;

    const update = () => {
      const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress = scrollRange > 0 ? window.scrollY / scrollRange : 0;
      const viewportTarget = window.scrollY + Math.min(120, window.innerHeight * 0.16);
      let nextActive: ScrollStopId = SCROLL_STOPS[0][0];

      for (const [id] of SCROLL_STOPS) {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= viewportTarget) nextActive = id;
      }

      setProgress(Math.min(1, Math.max(0, nextProgress)));
      setActive(nextActive);
      document.documentElement.dataset.scrolling = "true";
      document.documentElement.style.setProperty(
        "--scroll-direction",
        String(Math.sign(window.scrollY - lastY)),
      );
      lastY = window.scrollY;
      window.clearTimeout(movementTimer);
      movementTimer = window.setTimeout(() => {
        delete document.documentElement.dataset.scrolling;
      }, 140);
      frame = 0;
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate, { passive: true });

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      window.cancelAnimationFrame(frame);
      window.clearTimeout(movementTimer);
      delete document.documentElement.dataset.scrolling;
    };
  }, []);

  useEffect(() => {
    if (!dragging) return;

    const scrollToPointer = (clientY: number) => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const nextProgress = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
      scrollToProgress(nextProgress, "instant");
    };

    const handlePointerMove = (event: PointerEvent) => scrollToPointer(event.clientY);
    const handlePointerUp = () => setDragging(false);

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp, { once: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [dragging]);

  const jumpToProgress = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.target instanceof Element && event.target.closest("button")) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nextProgress = (event.clientY - rect.top) / rect.height;
    scrollToProgress(nextProgress);
  };

  const handleThumbKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const pageStep = window.innerHeight / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const commands: Partial<Record<string, () => void>> = {
      ArrowUp: () => scrollToProgress(progress - 0.03),
      ArrowDown: () => scrollToProgress(progress + 0.03),
      PageUp: () => scrollToProgress(progress - pageStep),
      PageDown: () => scrollToProgress(progress + pageStep),
      Home: () => scrollToProgress(0),
      End: () => scrollToProgress(1),
    };
    const command = commands[event.key];
    if (!command) return;
    event.preventDefault();
    command();
  };

  return (
    <aside
      className="scroll-nav"
      style={{ "--scroll-progress": progress } as React.CSSProperties}
      aria-label="Page progress"
    >
      <div className="scroll-nav__status">
        <span>{SCROLL_STOPS.find(([id]) => id === active)?.[1]}</span>
      </div>
      <div className="scroll-nav__track" ref={trackRef} onPointerDown={jumpToProgress}>
        <span className="scroll-nav__fill" />
        <button
          className="scroll-nav__thumb"
          type="button"
          role="scrollbar"
          aria-controls="page-content"
          aria-label={`Page scroll position, ${Math.round(progress * 100)}%`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          aria-orientation="vertical"
          onKeyDown={handleThumbKeyDown}
          onPointerDown={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
        >
          <i />
        </button>
        <div className="scroll-nav__stops">
          {SCROLL_STOPS.map(([id, label], index) => (
            <button
              className={active === id ? "active" : ""}
              type="button"
              key={id}
              style={{ "--stop": index / (SCROLL_STOPS.length - 1) } as React.CSSProperties}
              onClick={() => jumpToSection(id)}
              aria-label={`Jump to ${label}`}
              aria-current={active === id ? "location" : undefined}
            >
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}

export function CursorAura() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!cursor || !finePointer.matches) return;

    let frame = 0;
    let movementTimer = 0;
    let targetX = -100;
    let targetY = -100;
    let auraX = targetX;
    let auraY = targetY;
    let hasPosition = false;

    const render = () => {
      auraX = reducedMotion.matches ? targetX : auraX + (targetX - auraX) * 0.16;
      auraY = reducedMotion.matches ? targetY : auraY + (targetY - auraY) * 0.16;
      cursor.style.setProperty("--cursor-x", `${targetX}px`);
      cursor.style.setProperty("--cursor-y", `${targetY}px`);
      cursor.style.setProperty("--aura-x", `${auraX}px`);
      cursor.style.setProperty("--aura-y", `${auraY}px`);
      frame = window.requestAnimationFrame(render);
    };

    const handlePointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!hasPosition) {
        auraX = targetX;
        auraY = targetY;
        hasPosition = true;
      }
      cursor.dataset.visible = "true";
      cursor.dataset.moving = "true";
      cursor.dataset.interactive = String(
        event.target instanceof Element &&
        Boolean(event.target.closest("a, button, input, textarea, select, [role='button']")),
      );
      window.clearTimeout(movementTimer);
      movementTimer = window.setTimeout(() => {
        cursor.dataset.moving = "false";
      }, 90);
    };

    const handlePointerDown = () => { cursor.dataset.pressed = "true"; };
    const handlePointerUp = () => { cursor.dataset.pressed = "false"; };
    const handlePointerLeave = () => { cursor.dataset.visible = "false"; };

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerdown", handlePointerDown, { passive: true });
    document.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);
    frame = window.requestAnimationFrame(render);

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("pointerup", handlePointerUp);
      document.documentElement.removeEventListener("mouseleave", handlePointerLeave);
      window.cancelAnimationFrame(frame);
      window.clearTimeout(movementTimer);
    };
  }, []);

  return (
    <div className="cursor-aura" ref={cursorRef} aria-hidden="true">
      <span className="cursor-aura__glow" />
      <span className="cursor-aura__ring" />
      <span className="cursor-aura__dot" />
    </div>
  );
}

export function HeroArtifact() {
  const cardRef = useRef<HTMLDivElement>(null);

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--rx", `${-y * 12}deg`);
    card.style.setProperty("--ry", `${-20 + x * 16}deg`);
    card.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    card.style.setProperty("--my", `${(y + 0.5) * 100}%`);
    card.style.setProperty("--px", `${x * -12}px`);
    card.style.setProperty("--py", `${y * -9}px`);
  }

  function resetTilt() {
    const card = cardRef.current;
    if (!card) return;
    ["--rx", "--ry", "--mx", "--my", "--px", "--py"].forEach((property) => card.style.removeProperty(property));
  }

  return (
    <div className="artifact-wrap" onPointerMove={handlePointerMove} onPointerLeave={resetTilt} aria-hidden="true">
      <div className="artifact" ref={cardRef}>
        <div className="artifact-image">
          <Image
            src="/aether-architecture.png"
            alt=""
            fill
            preload
            sizes="(max-width: 980px) 92vw, 56vw"
          />
        </div>
        <div className="artifact-light" />
        <div className="artifact-scan" />
        <div className="artifact-nav">
          <span className="artifact-brand"><i /> AETHER</span><span>Systems</span><span>Research</span><span>Contact ↗</span>
        </div>
        <div className="artifact-copy"><p>Adaptive architecture</p><strong>Structures designed<br />for a changing world.</strong></div>
        <div className="artifact-reticle"><i /><i /></div>
        <div className="artifact-marker marker-one"><i />Envelope system <b>01</b></div>
        <div className="artifact-marker marker-two"><i />Energy spine <b>02</b></div>
        <div className="artifact-coordinate">34°03&apos;N · ACTIVE SITE</div>
        <div className="artifact-stats">
          <span><b>42%</b>Lower impact</span><span><b>18</b>Global sites</span><span><b>A+</b>Energy rating</span>
        </div>
      </div>
    </div>
  );
}

export function Testimonials({ items }: { items: Testimonial[] }) {
  const [active, setActive] = useState(0);
  const move = (direction: number) => setActive((current) => (current + direction + items.length) % items.length);

  return (
    <div className="testimonials-shell">
      <div className="testimonials-track" style={{ "--active": active } as React.CSSProperties}>
        {items.map((item, index) => (
          <article className="testimonial-card" key={item.name} aria-hidden={index !== active}>
            <span className="quote-mark">“</span><blockquote>{item.quote}</blockquote>
            <footer><span className="avatar">{item.name.slice(0, 1)}</span><span><strong>{item.name}</strong><small>{item.role}</small></span></footer>
          </article>
        ))}
      </div>
      <div className="testimonial-controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous testimonial">←</button>
        <div className="testimonial-dots" aria-label={`Testimonial ${active + 1} of ${items.length}`}>
          {items.map((item, index) => <button type="button" key={item.name} onClick={() => setActive(index)} className={active === index ? "active" : ""} aria-label={`Show testimonial ${index + 1}`} />)}
        </div>
        <button type="button" onClick={() => move(1)} aria-label="Next testimonial">→</button>
      </div>
    </div>
  );
}
