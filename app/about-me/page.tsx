import type { Metadata } from "next";
import { PageLayout, TopicCards } from "@/components/portfolio/page-layout";
import { expertise, qualifications, roles, vision } from "@/lib/portfolio";
import { belief, location, motto, titleLine } from "@/lib/site";

const title = "About Me";
const description = "Meet Lawrence Kimani, an educator and digital learning trainer based in Nakuru, Kenya.";
export const metadata: Metadata = { title, description };

export default function AboutPage() {
  return (
    <PageLayout title={title} intro={titleLine}>
      <section className="reading-column">
        <h2>From the classroom to teacher training</h2>
        <p>I’m based in {location}, and I’ve worked in education since 2015 in Kenya’s Competency-Based Education (CBE/CBC) environment. I’ve taught English, Christian Religious Education (CRE), and Pre-Technical Studies, as well as Kiswahili part-time.</p>
        <p>Since 2024, I’ve taken on technical support, ICT integration, digital education and teacher technology training.</p>
        <blockquote>“{belief}”</blockquote>
        <p>{vision}</p>
        <p className="eyebrow">{motto}</p>
      </section>
      <section>
        <h2>Education</h2>
        <TopicCards topics={qualifications} />
      </section>
      <section>
        <h2>Roles and affiliations</h2>
        <TopicCards topics={roles} />
      </section>
      <section>
        <h2>Areas of expertise</h2>
        <ul className="tags">{expertise.map((tag) => <li key={tag}>{tag}</li>)}</ul>
      </section>
    </PageLayout>
  );
}
