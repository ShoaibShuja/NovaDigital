"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const CursorAura = dynamic(() => import("@/components/interactive/cursor-aura"), {
  ssr: false,
});

export function DeferredCursor() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const enable = () => setEnabled(true);
    const idleId = window.requestIdleCallback?.(enable, { timeout: 2500 });
    window.addEventListener("pointermove", enable, { once: true, passive: true });
    return () => {
      window.removeEventListener("pointermove", enable);
      if (idleId) window.cancelIdleCallback?.(idleId);
    };
  }, []);

  return enabled ? <CursorAura /> : null;
}
