import type { Metadata } from "next";
import { ImpactCounters } from "@/components/portfolio/impact-counters";
import { OrderedSteps, PageLayout } from "@/components/portfolio/page-layout";
import { projectImpactModel, trainingMethod } from "@/lib/portfolio";

const title = "Training and Impact";
const description = "How I plan teacher training, support schools as they apply what they learn, and track participation and progress.";
export const metadata: Metadata = { title, description };

export default function TrainingImpactPage() {
  return (
    <PageLayout title={title} intro={description}>
      <section>
        <h2>Training and community reach</h2>
        <ImpactCounters />
      </section>
      <section>
        <h2>Training method</h2>
        <OrderedSteps steps={trainingMethod} />
      </section>
      <section>
        <h2>Project impact model</h2>
        <OrderedSteps steps={projectImpactModel} />
        <p className="section-intro">Start with a school’s needs, design the training, help teachers put it into practice and share what the project shows.</p>
      </section>
      <section aria-labelledby="testimonials-heading">
        <h2 id="testimonials-heading">Testimonials</h2>
        <div className="card placeholder-card">
          <p>Testimonial pending. Add an approved teacher or partner quote here.</p>
        </div>
      </section>
    </PageLayout>
  );
}
