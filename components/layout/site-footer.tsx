import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { EmailLink } from "@/components/contact/email-link";
import { WhatsAppIcon } from "@/components/contact/whatsapp-icon";
import { facebookHref, linkedInHref, phone, whatsappHref } from "@/lib/contact";
import { location, name } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div>
          <Link href="/" className="wordmark">
            <span className="monogram" aria-hidden>LK</span>
            <span>{name}</span>
          </Link>
          <p>{location}</p>
        </div>
        <address>
          <span><Phone size={16} aria-hidden /><a href={phone.href}>{phone.label}</a></span>
          <span><Mail size={16} aria-hidden /><EmailLink /></span>
        </address>
        <div className="social-links">
          <a className="icon-button social-icon social-linkedin" href={linkedInHref} aria-label="LinkedIn" />
          <a className="icon-button social-icon social-facebook" href={facebookHref} aria-label="Facebook" />
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a className="floating-whatsapp" href={whatsappHref} aria-label="Chat with Lawrence on WhatsApp">
      <WhatsAppIcon size={27} />
    </a>
  );
}
