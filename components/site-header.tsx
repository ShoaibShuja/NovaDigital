import Link from "next/link";

import { MobileMenu } from "@/components/mobile-menu";
import { ActivePage, NAV_ITEMS } from "@/components/nav-items";
import { Arrow, BrandLogo } from "@/components/ui";

type SiteHeaderProps = {
  activePage?: ActivePage;
  className?: string;
  desktopAction?: "project" | "home";
};

export function SiteHeader({
  activePage = "home",
  className = "",
  desktopAction = "project",
}: SiteHeaderProps) {
  const isActive = (label: string) =>
    (label === "Work" && activePage === "portfolio") ||
    (label === "Contact" && activePage === "contact") ||
    (label === "Home" && activePage === "home");

  return (
    <nav className={`nav container site-header ${className}`.trim()} aria-label="Primary navigation">
      <Link className="logo" href="/" aria-label="Nova Digital home"><BrandLogo /></Link>
      <div className="nav-links">
        {NAV_ITEMS.map(([label, href]) => (
          <Link href={href} prefetch={label === "Work" || label === "Contact" ? undefined : false} key={label} aria-current={isActive(label) ? "page" : undefined}>
            {label}
          </Link>
        ))}
      </div>
      {desktopAction === "home" ? (
        <Link className="button button-small site-header__desktop-action" href="/">
          <span aria-hidden="true">&#8592;</span> Back home
        </Link>
      ) : (
        <Link className="button button-small site-header__desktop-action" href="/contact">
          Start a project <Arrow />
        </Link>
      )}
      <MobileMenu activePage={activePage} />
    </nav>
  );
}
