"use client";

import { useEffect, useRef, useState } from "react";

const HOME_SCROLL_STOPS = [
  ["top", "Start"],
  ["about", "About"],
  ["services", "Services"],
  ["work", "Work"],
  ["process", "Process"],
  ["insights", "Voices"],
] as const;

type ScrollStop = readonly [id: string, label: string];

export function ScrollNavigator({
  stops = HOME_SCROLL_STOPS,
}: {
  stops?: readonly ScrollStop[];
}) {
  const navRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef(0);
  const [active, setActive] = useState(stops[0]?.[0] ?? "");

  const scrollToProgress = (nextProgress: number, behavior: ScrollBehavior = "smooth") => {
    const progress = Math.min(1, Math.max(0, nextProgress));
    const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: progress * scrollRange, behavior });
  };

  useEffect(() => {
    let frame = 0;
    let movementTimer = 0;
    let lastY = window.scrollY;
    let currentActive = stops[0]?.[0] ?? "";

    const update = () => {
      const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollRange > 0 ? window.scrollY / scrollRange : 0;
      const viewportTarget = window.scrollY + Math.min(120, window.innerHeight * 0.16);
      let nextActive = stops[0]?.[0] ?? "";

      for (const [id] of stops) {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= viewportTarget) nextActive = id;
      }
      if (progress >= 0.995) nextActive = stops.at(-1)?.[0] ?? nextActive;

      progressRef.current = Math.min(1, Math.max(0, progress));
      navRef.current?.style.setProperty("--scroll-progress", String(progressRef.current));
      thumbRef.current?.setAttribute("aria-valuenow", String(Math.round(progressRef.current * 100)));
      thumbRef.current?.setAttribute(
        "aria-label",
        `Page scroll position, ${Math.round(progressRef.current * 100)}%`,
      );

      if (nextActive !== currentActive) {
        currentActive = nextActive;
        setActive(nextActive);
      }

      document.documentElement.dataset.scrolling = "true";
      document.documentElement.style.setProperty("--scroll-direction", String(Math.sign(window.scrollY - lastY)));
      lastY = window.scrollY;
      clearTimeout(movementTimer);
      movementTimer = window.setTimeout(() => delete document.documentElement.dataset.scrolling, 140);
      frame = 0;
    };

    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate, { passive: true });
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      cancelAnimationFrame(frame);
      clearTimeout(movementTimer);
      delete document.documentElement.dataset.scrolling;
    };
  }, [stops]);

  const scrollToPointer = (clientY: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    scrollToProgress((clientY - rect.top) / rect.height, "instant");
  };

  const startDragging = (event: React.PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    const handlePointerMove = (moveEvent: PointerEvent) => scrollToPointer(moveEvent.clientY);
    const handlePointerUp = () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { once: true });
  };

  const handleThumbKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const pageStep = window.innerHeight / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const commands: Partial<Record<string, () => void>> = {
      ArrowUp: () => scrollToProgress(progressRef.current - 0.03),
      ArrowDown: () => scrollToProgress(progressRef.current + 0.03),
      PageUp: () => scrollToProgress(progressRef.current - pageStep),
      PageDown: () => scrollToProgress(progressRef.current + pageStep),
      Home: () => scrollToProgress(0),
      End: () => scrollToProgress(1),
    };
    const command = commands[event.key];
    if (!command) return;
    event.preventDefault();
    command();
  };

  return (
    <aside ref={navRef} className="scroll-nav" aria-label="Page progress">
      <div className="scroll-nav__status">
        <span>{stops.find(([id]) => id === active)?.[1]}</span>
      </div>
      <div
        className="scroll-nav__track"
        ref={trackRef}
        onPointerDown={(event) => {
          if (!(event.target instanceof Element && event.target.closest("button"))) {
            scrollToPointer(event.clientY);
          }
        }}
      >
        <span className="scroll-nav__fill" />
        <button
          ref={thumbRef}
          className="scroll-nav__thumb"
          type="button"
          role="scrollbar"
          aria-controls="page-content"
          aria-label="Page scroll position, 0%"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={0}
          aria-orientation="vertical"
          onKeyDown={handleThumbKeyDown}
          onPointerDown={startDragging}
        >
          <i />
        </button>
        <div className="scroll-nav__stops">
          {stops.map(([id, label], index) => (
            <button
              className={active === id ? "active" : ""}
              type="button"
              key={id}
              style={{ "--stop": index / Math.max(1, stops.length - 1) } as React.CSSProperties}
              onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}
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
