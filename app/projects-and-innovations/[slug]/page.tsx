import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MdxContent } from "@/components/portfolio/mdx-content";
import { PageLayout } from "@/components/portfolio/page-layout";
import { getProject, getProjects } from "@/lib/content";
import { projectIndex } from "@/lib/navigation";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject((await params).slug);
  if (!project) notFound();
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject((await params).slug);
  if (!project) notFound();

  return (
    <PageLayout title={project.title} intro={project.summary}>
      <Link className="text-link" href={projectIndex}>All projects</Link>
      <dl className="project-facts">
        <div><dt>Role</dt><dd>{project.role}</dd></div>
        <div><dt>Date</dt><dd>{project.date ?? "Not recorded"}</dd></div>
        <div><dt>Venue</dt><dd>{project.venue ?? "Not recorded"}</dd></div>
      </dl>
      <MdxContent source={project.body} />
    </PageLayout>
  );
}
