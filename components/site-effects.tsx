"use client";

import { usePathname } from "next/navigation";

import { CursorAura, ScrollNavigator } from "@/components/interactive";

export function SiteEffects() {
  const pathname = usePathname();

  return (
    <>
      {pathname === "/" ? <ScrollNavigator /> : null}
      <CursorAura />
    </>
  );
}
