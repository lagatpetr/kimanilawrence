import Link from "next/link";
import { projectHref } from "@/lib/navigation";

export function ProjectCards({ projects }: {
  projects: readonly { slug: string; title: string; category: string; summary: string }[];
}) {
  return (
    <div className="card-grid">
      {projects.map(({ slug, title, category, summary }) => (
        <article className="card project-card" key={slug}>
          <p className="eyebrow">{category}</p>
          <h3><Link className="project-title" href={projectHref(slug)}>{title}</Link></h3>
          <p>{summary}</p>
        </article>
      ))}
    </div>
  );
}
