"use client";

import { useRef } from "react";

const DEFAULT_PATH = "M0 60 C210 60 315 60 500 60 C685 60 790 60 1000 60";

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
  const frameRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });

  const resetPath = () => {
    cancelAnimationFrame(frameRef.current);
    pathRef.current?.setAttribute("d", DEFAULT_PATH);
    connectorRef.current?.style.removeProperty("--signal-x");
    connectorRef.current?.style.removeProperty("--signal-y");
    connectorRef.current?.removeAttribute("data-active");
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    pointerRef.current = { x: event.clientX, y: event.clientY };
    if (frameRef.current) return;

    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = 0;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const connector = connectorRef.current;
      const path = pathRef.current;
      if (!connector || !path) return;

      const rect = connector.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (pointerRef.current.x - rect.left) / rect.width));
      const y = Math.min(104, Math.max(16, pointerRef.current.y - rect.top - 17));
      const bend = 60 + (y - 60) * Math.sin(Math.PI * x) * 0.72;

      connector.style.setProperty("--signal-x", `${x * 100}%`);
      connector.style.setProperty("--signal-y", `${y + 17}px`);
      connector.dataset.active = "true";
      path.setAttribute(
        "d",
        `M0 60 C210 60 315 ${bend} 500 ${bend} C685 ${bend} 790 60 1000 60`,
      );
    });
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
        <path className="section-connector__echo section-connector__echo--top" d={DEFAULT_PATH} />
        <path className="section-connector__guide" d={DEFAULT_PATH} />
        <path className="section-connector__signal" ref={pathRef} pathLength="1" d={DEFAULT_PATH} />
        <path className="section-connector__pulse" pathLength="1" d={DEFAULT_PATH} />
        <path className="section-connector__echo section-connector__echo--bottom" d={DEFAULT_PATH} />
      </svg>
      <button
        className="section-connector__node"
        type="button"
        onClick={() => document.getElementById(target)?.scrollIntoView({ behavior: "smooth" })}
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
