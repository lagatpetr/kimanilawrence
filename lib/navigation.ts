export const projectIndex = "/projects-and-innovations";

export const sitePages = [
  { href: "/", label: "Home" },
  { href: "/about-me", label: "About Me" },
  { href: "/ai-and-teacher-training", label: "AI and Teacher Training" },
  { href: "/ict-and-digital-education", label: "ICT & Digital Education" },
  { href: projectIndex, label: "Projects & Innovations" },
  { href: "/training-and-impact", label: "Training and Impact" },
  { href: "/teacher-education", label: "Teacher Education" },
  { href: "/awards-and-evidence", label: "Awards & Evidence" },
  { href: "/resources", label: "Resources" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

export function projectHref(slug: string) {
  return `${projectIndex}/${slug}`;
}
