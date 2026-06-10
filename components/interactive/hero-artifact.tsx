"use client";

import Image from "next/image";
import { useRef } from "react";

import heroImage from "@/public/aether-architecture.webp";

export function HeroArtifact() {
  const cardRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    pointerRef.current = { x: event.clientX, y: event.clientY };
    if (frameRef.current) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = 0;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = (pointerRef.current.x - rect.left) / rect.width - 0.5;
      const y = (pointerRef.current.y - rect.top) / rect.height - 0.5;
      card.style.setProperty("--rx", `${-y * 12}deg`);
      card.style.setProperty("--ry", `${-20 + x * 16}deg`);
      card.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
      card.style.setProperty("--my", `${(y + 0.5) * 100}%`);
      card.style.setProperty("--px", `${x * -12}px`);
      card.style.setProperty("--py", `${y * -9}px`);
    });
  }

  function resetTilt() {
    cancelAnimationFrame(frameRef.current);
    const card = cardRef.current;
    if (!card) return;
    ["--rx", "--ry", "--mx", "--my", "--px", "--py"].forEach((property) =>
      card.style.removeProperty(property),
    );
  }

  return (
    <div className="artifact-wrap" onPointerMove={handlePointerMove} onPointerLeave={resetTilt} aria-hidden="true">
      <div className="artifact" ref={cardRef}>
        <div className="artifact-image">
          <Image
            src={heroImage}
            alt=""
            fill
            preload
            placeholder="blur"
            sizes="(max-width: 640px) 86vw, (max-width: 980px) 80vw, 56vw"
          />
        </div>
        <div className="artifact-light" />
        <div className="artifact-scan" />
        <div className="artifact-nav">
          <span className="artifact-brand"><i /> AETHER</span><span>Systems</span><span>Research</span><span>Contact &#8599;</span>
        </div>
        <div className="artifact-copy"><p>Adaptive architecture</p><strong>Structures designed<br />for a changing world.</strong></div>
        <div className="artifact-reticle"><i /><i /></div>
        <div className="artifact-marker marker-one"><i />Envelope system <b>01</b></div>
        <div className="artifact-marker marker-two"><i />Energy spine <b>02</b></div>
        <div className="artifact-coordinate">34&deg;03&apos;N &middot; ACTIVE SITE</div>
        <div className="artifact-stats">
          <span><b>42%</b>Lower impact</span><span><b>18</b>Global sites</span><span><b>A+</b>Energy rating</span>
        </div>
      </div>
    </div>
  );
}
