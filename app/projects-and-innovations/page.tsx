import type { Metadata } from "next";
import { PageLayout } from "@/components/portfolio/page-layout";
import { ProjectCards } from "@/components/portfolio/project-cards";
import { getProjects } from "@/lib/content";

const title = "Projects & Innovations";
const description = "Explore Lawrence Kimani’s work across AI education, teacher development, school technology and professional learning communities.";
export const metadata: Metadata = { title, description };

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <PageLayout title={title} intro={description}>
      <section aria-labelledby="project-list">
        <h2 id="project-list">Portfolio projects</h2>
        <ProjectCards projects={projects} />
      </section>
    </PageLayout>
  );
}
