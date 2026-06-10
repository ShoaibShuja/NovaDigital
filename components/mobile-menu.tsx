"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { ActivePage, NAV_ITEMS } from "@/components/nav-items";
import { Arrow, BrandLogo } from "@/components/ui";

export function MobileMenu({ activePage }: { activePage: ActivePage }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = menuRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false);
    };
    const desktopQuery = window.matchMedia("(min-width: 981px)");
    const trigger = triggerRef.current;

    document.body.classList.add("mobile-menu-open");
    window.addEventListener("keydown", handleKeydown);
    desktopQuery.addEventListener("change", closeOnDesktop);
    menuRef.current?.querySelector<HTMLElement>("button")?.focus();
    return () => {
      document.body.classList.remove("mobile-menu-open");
      window.removeEventListener("keydown", handleKeydown);
      desktopQuery.removeEventListener("change", closeOnDesktop);
      trigger?.focus();
    };
  }, [isOpen]);

  const isActive = (label: string) =>
    (label === "Work" && activePage === "portfolio") ||
    (label === "Contact" && activePage === "contact") ||
    (label === "Home" && activePage === "home");

  return (
    <>
      <div className="site-header__mobile-actions">
        <Link className="site-header__mobile-cta" href="/contact">
          Start project <Arrow />
        </Link>
        <button
          ref={triggerRef}
          className="site-header__menu-trigger"
          type="button"
          aria-controls="mobile-navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(true)}
        >
          <span>Menu</span>
          <i aria-hidden="true" />
        </button>
      </div>

      <div
        ref={menuRef}
        className={`mobile-menu${isOpen ? " mobile-menu--open" : ""}`}
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
      >
        <div className="mobile-menu__grid" aria-hidden="true" />
        <div className="mobile-menu__signal" aria-hidden="true"><i /><i /><i /></div>
        <div className="mobile-menu__header container">
          <Link className="logo" href="/" prefetch={false} onClick={() => setIsOpen(false)} tabIndex={isOpen ? 0 : -1}>
            <BrandLogo />
          </Link>
          <button className="mobile-menu__close" type="button" onClick={() => setIsOpen(false)} tabIndex={isOpen ? 0 : -1}>
            Close <span aria-hidden="true">/ 00</span>
          </button>
        </div>
        <div className="mobile-menu__nav container" role="navigation" aria-label="Mobile navigation">
          {NAV_ITEMS.map(([label, href], index) => (
            <Link
              className={isActive(label) ? "active" : undefined}
              href={href}
              prefetch={false}
              key={label}
              onClick={() => setIsOpen(false)}
              tabIndex={isOpen ? 0 : -1}
              aria-current={isActive(label) ? "page" : undefined}
            >
              <span>0{index + 1}</span><strong>{label}</strong><i aria-hidden="true">&#8599;</i>
            </Link>
          ))}
        </div>
        <div className="mobile-menu__footer container">
          <span>ND / Navigation system</span>
          <Link className="button" href="/contact" onClick={() => setIsOpen(false)} tabIndex={isOpen ? 0 : -1}>
            Start a project <Arrow />
          </Link>
        </div>
      </div>
    </>
  );
}
