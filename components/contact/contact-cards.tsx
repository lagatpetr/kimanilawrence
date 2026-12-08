"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { Copy, Mail, Phone } from "lucide-react";
import { facebookHref, linkedInHref, phone, whatsappHref } from "@/lib/contact";
import { useContactEmail } from "./email-link";
import { WhatsAppIcon } from "./whatsapp-icon";

function ContactCard({ title, label, href, copyValue, icon }: {
  title: string;
  label: string;
  href: string;
  copyValue: string;
  icon: ReactNode;
}) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(copyValue);
      setStatus("Copied");
    } catch {
      setStatus("Copy unavailable");
    }
  }

  return (
    <article className="card contact-card">
      <span className="feature-icon" aria-hidden>{icon}</span>
      <h2>{title}</h2>
      <div className="contact-links">
        {href ? <a className="text-link" href={href}>{label}</a> : <span>{label}</span>}
        <button className="icon-button" type="button" onClick={copy} disabled={!copyValue} aria-label={`Copy ${title}`}>
          <Copy size={17} aria-hidden />
        </button>
      </div>
      <span className="copy-status" role="status">{status}</span>
    </article>
  );
}

export function ContactCards() {
  const email = useContactEmail();
  return (
    <div className="card-grid">
      <ContactCard title="Phone" label={phone.label} href={phone.href} copyValue={phone.label} icon={<Phone size={21} />} />
      <ContactCard title="WhatsApp" label={phone.label} href={whatsappHref} copyValue={whatsappHref} icon={<WhatsAppIcon size={22} />} />
      <ContactCard title="Email" label={email || "Email Lawrence"} href={email ? `mailto:${email}` : ""} copyValue={email} icon={<Mail size={21} />} />
      <ContactCard title="LinkedIn" label="Open LinkedIn profile" href={linkedInHref} copyValue={linkedInHref} icon={<b>in</b>} />
      <ContactCard title="Facebook" label="Open Facebook profile" href={facebookHref} copyValue={facebookHref} icon={<b>f</b>} />
    </div>
  );
}
