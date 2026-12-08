"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useRef } from "react";
import { usePathname } from "next/navigation";
import { sitePages } from "@/lib/navigation";

const primary = new Set(["/", "/about-me", "/projects-and-innovations", "/resources", "/contact"]);

export function SiteNavigation() {
  const menu = useRef<HTMLDetailsElement>(null);
  const path = usePathname();

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  return (
    <nav className="main-nav" aria-label="Main navigation">
      {sitePages.filter(({ href }) => primary.has(href)).map(({ href, label }) => (
        <Link key={href} className="nav-quick" href={href} onClick={closeMenu} aria-current={path === href ? "page" : undefined}>
          {href === "/projects-and-innovations" ? "Projects" : label}
        </Link>
      ))}
      <details
        className="nav-menu"
        ref={menu}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
        }}
        onKeyDown={(event) => {
          if (event.key !== "Escape" || !menu.current?.open) return;
          closeMenu();
          menu.current.querySelector("summary")?.focus();
        }}
      >
        <summary>
          <span className="nav-desktop-label">More</span>
          <span className="nav-mobile-label">Menu</span>
          <ChevronDown size={16} aria-hidden />
        </summary>
        <ul>
          {sitePages.map(({ href, label }) => (
            <li key={href} className={primary.has(href) ? "nav-mobile-only" : undefined}>
              <Link href={href} aria-current={path === href ? "page" : undefined} onClick={closeMenu}>{label}</Link>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  );
}
