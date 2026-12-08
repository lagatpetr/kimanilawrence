import type { Metadata } from "next";
import Link from "next/link";
import { PageLayout, TopicCards } from "@/components/portfolio/page-layout";
import { projectHref } from "@/lib/navigation";
import { ictTopics } from "@/lib/portfolio";

const title = "ICT & Digital Education";
const description = "Technology support for schools, from classroom tools to digital administration and communication.";
export const metadata: Metadata = { title, description };

export default function ICTEducationPage() {
  return (
    <PageLayout title={title} intro={description}>
      <section>
        <h2>How I support schools</h2>
        <TopicCards topics={ictTopics} />
      </section>
      <section className="reading-column">
        <h2>Digital transformation at St. John’s</h2>
        <p>The work at St. John’s Junior School spans a school website, livestreaming, digital learner onboarding, timetabling and teaching resources.</p>
        <Link className="text-link section-link" href={projectHref("st-johns-digital-transformation")}>Explore the St. John’s project</Link>
      </section>
    </PageLayout>
  );
}
