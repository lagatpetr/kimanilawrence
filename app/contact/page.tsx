import type { Metadata } from "next";
import { ContactCards } from "@/components/contact/contact-cards";
import { WhatsAppIcon } from "@/components/contact/whatsapp-icon";
import { collaborations, whatsappHref } from "@/lib/contact";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="section shell contact-page">
      <h1>Contact Lawrence</h1>
      <p className="section-intro">Get in touch to book a training for your school or organisation, or to discuss a collaboration.</p>
      <ContactCards />
      <section className="contact-section" id="contact-form" aria-labelledby="training-heading">
        <h2 id="training-heading">Book a Training</h2>
        <p>Tell me about your school or group and what you’d like to learn.</p>
        <a className="button button-primary" href={whatsappHref}><WhatsAppIcon size={20} />Prefer WhatsApp?</a>
      </section>
      <section className="contact-section">
        <h2>Open to collaboration</h2>
        <ul className="tags">
          {collaborations.map((topic) => <li key={topic}>{topic}</li>)}
        </ul>
      </section>
    </div>
  );
}
