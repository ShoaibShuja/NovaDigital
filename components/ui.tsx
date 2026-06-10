import type { ReactNode } from "react";
import Image from "next/image";
import logoMark from "@/public/logo-mark.webp";

export function BrandLogo() {
  return (
    <>
      <Image
        className="logo-mark"
        src={logoMark}
        alt=""
        sizes="36px"
        placeholder="blur"
      />
      <span className="logo-wordmark">
        NOVA <small>DIGITAL</small>
      </span>
    </>
  );
}

export function Arrow() {
  return <span aria-hidden="true">&#8599;</span>;
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="section-label">
      <i />
      {children}
      <i />
    </p>
  );
}

export function ServiceIcon({ type }: { type: string }) {
  return (
    <span className={`service-icon ${type}`} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}
