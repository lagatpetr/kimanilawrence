import Link from "next/link";
import { contactFormHref, name } from "@/lib/site";
import { SiteNavigation } from "./site-navigation";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="wordmark">
          <span className="monogram" aria-hidden>LK</span>
          <span>{name}</span>
        </Link>
        <SiteNavigation />
        <div className="header-actions">
          <ThemeToggle />
          <Link className="button button-primary" href={contactFormHref}>Book a Training</Link>
        </div>
      </div>
    </header>
  );
}
