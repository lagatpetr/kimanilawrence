import type { Metadata } from "next";
import Link from "next/link";
import { PageLayout } from "@/components/portfolio/page-layout";
import { projectIndex } from "@/lib/navigation";

const title = "Awards & Evidence";
const description = "Certificates, training reports and supporting records for Lawrence Kimani’s portfolio.";
export const metadata: Metadata = { title, description };

export default function EvidencePage() {
  return (
    <PageLayout title={title} intro={description}>
      <section>
        <h2>Supporting documents</h2>
        <div className="card-grid">
          <article className="card placeholder-card">
            <h3>Certificates</h3>
            <p>Certificate files pending. Add approved copies here.</p>
          </article>
          <article className="card placeholder-card">
            <h3>Training reports</h3>
            <p>Training reports pending. Add reports cleared for public sharing here.</p>
          </article>
        </div>
        <Link className="text-link section-link" href={projectIndex}>Browse project records</Link>
      </section>
    </PageLayout>
  );
}
