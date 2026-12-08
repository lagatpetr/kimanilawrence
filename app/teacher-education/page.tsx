import type { Metadata } from "next";
import Link from "next/link";
import { PageLayout, TopicCards } from "@/components/portfolio/page-layout";
import { projectHref } from "@/lib/navigation";
import { teacherEducationTopics } from "@/lib/portfolio";

const title = "Teacher Education";
const description = "Curriculum support and professional learning for educators in Kenya’s Competency-Based Education environment.";
export const metadata: Metadata = { title, description };

export default function TeacherEducationPage() {
  return (
    <PageLayout title={title} intro={description}>
      <section>
        <h2>Professional learning priorities</h2>
        <TopicCards topics={teacherEducationTopics} />
      </section>
      <section className="reading-column">
        <h2>No Teacher Left Behind</h2>
        <p>I share lesson planning ideas, AI tools, ICT tips, CBE resources and assessment guidance so teachers can keep learning between workshops.</p>
        <Link className="text-link section-link" href={projectHref("no-teacher-left-behind")}>Explore the initiative</Link>
      </section>
    </PageLayout>
  );
}
