import Image from "next/image";
import Link from "next/link";
import { BookOpen, BrainCircuit, Laptop, MapPin } from "lucide-react";
import { getProjects } from "@/lib/content";
import { projectIndex } from "@/lib/navigation";
import { ProjectCards } from "@/components/portfolio/project-cards";
import { OrderedSteps } from "@/components/portfolio/page-layout";
import { ImpactCounters } from "@/components/portfolio/impact-counters";
import { belief, contactFormHref, location, motto, name, tagline, titleLine } from "@/lib/site";

const focusAreas = [
  { title: "AI for Education", icon: BrainCircuit, description: "Build confidence with generative AI, prompt writing and responsible classroom use." },
  { title: "Teacher Capacity Building", icon: BookOpen, description: "Support teachers with practical professional development, digital literacy and curriculum integration." },
  { title: "Computing & Coding", icon: Laptop, description: "Explore Scratch, computational thinking and hands-on computing education." },
];

const career = [
  "Education", "ICT Integration", "Computing", "Artificial Intelligence",
  "Teacher Training", "Digital Transformation", "Community Impact",
];

export default async function Home() {
  const projects = (await getProjects()).slice(0, 3);
  return (
    <>
      <section className="hero">
        <div className="shell hero-inner">
          <div className="hero-copy">
            <p className="eyebrow hero-location"><MapPin size={16} aria-hidden />{location}</p>
            <h1>{name}</h1>
            <p className="hero-title">{titleLine}</p>
            <p className="hero-tagline">{tagline}</p>
            <p className="motto">{motto}</p>
            <div className="button-row">
              <Link className="button button-primary" href={contactFormHref}>Book a Training</Link>
              <Link className="button button-secondary" href={projectIndex}>View Projects</Link>
            </div>
          </div>
          <figure className="hero-figure">
            <Image
              src="/images/teacher-workshop.webp"
              alt="Illustration of three teachers working together on a laptop in a classroom"
              width={1200}
              height={900}
              sizes="(max-width: 800px) 100vw, 48vw"
              preload
            />
            <figcaption>Illustration of a teacher workshop</figcaption>
          </figure>
        </div>
      </section>
      <section className="section impact-section" aria-labelledby="impact-heading">
        <div className="shell">
          <h2 id="impact-heading">Training and community impact</h2>
          <ImpactCounters />
        </div>
      </section>
      <section className="section shell" id="focus">
        <h2>What I train teachers to do</h2>
        <div className="card-grid">
          {focusAreas.map(({ title, description, icon: Icon }) => (
            <article className="card" key={title}>
              <span className="feature-icon"><Icon size={23} aria-hidden /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section journey-section">
        <div className="shell">
          <h2>My career path</h2>
          <p className="section-intro">I’ve worked in education in Kenya since 2015. Since 2024, my work has expanded into technical support, ICT integration and teacher technology training.</p>
          <OrderedSteps steps={career} />
          <blockquote>“{belief}”</blockquote>
        </div>
      </section>
      <section className="section shell" id="projects">
        <h2>Featured projects</h2>
        <ProjectCards projects={projects} />
        <Link className="text-link section-link" href={projectIndex}>Browse all projects</Link>
      </section>
    </>
  );
}
