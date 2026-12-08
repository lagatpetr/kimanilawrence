import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { FloatingWhatsApp, SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { facebookHref, getContactEmail, linkedInHref, phone } from "@/lib/contact";
import { description, name } from "@/lib/site";
import "./globals.css";

const geist = localFont({
  src: "../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: "Arial",
});

const manrope = localFont({
  src: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
  adjustFontFallback: "Arial",
});

const canonicalUrl = process.env.SITE_URL || undefined;

export const metadata: Metadata = {
  metadataBase: canonicalUrl ? new URL(canonicalUrl) : undefined,
  title: { default: `${name} | AI & Digital Learning Trainer`, template: `%s | ${name}` },
  description,
  openGraph: {
    title: `${name} | AI & Digital Learning Trainer`,
    description,
    siteName: name,
    locale: "en_KE",
    type: "website",
    ...(canonicalUrl ? { images: ["/images/teacher-workshop.webp"] } : {}),
  },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name,
  email: getContactEmail(),
  telephone: phone.international,
  jobTitle: "Educator and AI & Digital Learning Trainer",
  homeLocation: { "@type": "Place", name: "Nakuru, Kenya" },
  sameAs: [linkedInHref, facebookHref],
  url: canonicalUrl,
};

const personJson = JSON.stringify(person).replace(/</g, "\\u003c").replace(/@/g, "\\u0040");
const restoreTheme = `try {
  const theme = localStorage.getItem("portfolio-theme");
  if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
} catch {}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-KE" className={`${geist.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJson }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
