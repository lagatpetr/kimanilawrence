import type { Metadata } from "next";
import Link from "next/link";
import { OrderedSteps, PageLayout, TopicCards } from "@/components/portfolio/page-layout";
import { projectHref } from "@/lib/navigation";
import { trainingMethod, trainingTopics } from "@/lib/portfolio";
import { contactFormHref } from "@/lib/site";

const title = "AI and Teacher Training";
const description = "Practical training for educators in AI, Microsoft 365 and Copilot, Scratch and coding, and classroom ICT integration.";
export const metadata: Metadata = { title, description };

export default function AITrainingPage() {
  return (
    <PageLayout title={title} intro={description}>
      <section>
        <h2>Training topics</h2>
        <TopicCards topics={trainingTopics} />
      </section>
      <section>
        <h2>How I run a training</h2>
        <OrderedSteps steps={trainingMethod} />
        <p className="section-intro">Each session starts with a clear explanation and a demonstration. Teachers then explore, practise, reflect on what worked and decide how to apply it in their own classrooms.</p>
      </section>
      <section>
        <h2>AI training in practice</h2>
        <p className="section-intro">At Waa Comprehensive School in Kwale County, 97 Junior School teachers explored how AI works and how to use it responsibly in the classroom.</p>
        <Link className="text-link section-link" href={projectHref("experience-ai-kwale")}>Explore the Experience AI project</Link>
        <div className="button-row section-link"><Link className="button button-primary" href={contactFormHref}>Book a Training</Link></div>
      </section>
    </PageLayout>
  );
}
