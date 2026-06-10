"use client";

import { useEffect, useRef } from "react";

export default function CursorAura() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!cursor || !finePointer.matches) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let movementTimer = 0;
    let targetX = -100;
    let targetY = -100;
    let auraX = targetX;
    let auraY = targetY;
    let visible = !document.hidden;

    const render = () => {
      if (!visible) return;
      auraX = reducedMotion.matches ? targetX : auraX + (targetX - auraX) * 0.16;
      auraY = reducedMotion.matches ? targetY : auraY + (targetY - auraY) * 0.16;
      cursor.style.setProperty("--cursor-x", `${targetX}px`);
      cursor.style.setProperty("--cursor-y", `${targetY}px`);
      cursor.style.setProperty("--aura-x", `${auraX}px`);
      cursor.style.setProperty("--aura-y", `${auraY}px`);
      frame = requestAnimationFrame(render);
    };

    const handlePointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (auraX === -100) {
        auraX = targetX;
        auraY = targetY;
      }
      cursor.dataset.visible = "true";
      cursor.dataset.moving = "true";
      cursor.dataset.interactive = String(
        event.target instanceof Element &&
          Boolean(event.target.closest("a, button, input, textarea, select, [role='button']")),
      );
      clearTimeout(movementTimer);
      movementTimer = window.setTimeout(() => {
        cursor.dataset.moving = "false";
      }, 90);
    };
    const handleVisibility = () => {
      visible = !document.hidden;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(render);
    };
    const handlePointerDown = () => { cursor.dataset.pressed = "true"; };
    const handlePointerUp = () => { cursor.dataset.pressed = "false"; };
    const handlePointerLeave = () => { cursor.dataset.visible = "false"; };

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerdown", handlePointerDown, { passive: true });
    document.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);
    frame = requestAnimationFrame(render);

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("visibilitychange", handleVisibility);
      document.documentElement.removeEventListener("mouseleave", handlePointerLeave);
      cancelAnimationFrame(frame);
      clearTimeout(movementTimer);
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
