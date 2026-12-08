import type { Metadata } from "next";
import { MdxContent } from "@/components/portfolio/mdx-content";
import { PageLayout } from "@/components/portfolio/page-layout";
import { PromptLibrary } from "@/components/resources/prompt-library";
import { getResources } from "@/lib/content";

const title = "Resources";
const description = "Download classroom planning materials and copy teacher prompts for CBE lesson planning, schemes of work, assessment and differentiation.";
export const metadata: Metadata = { title, description };

export default async function ResourcesPage() {
  const resources = await getResources();

  return (
    <PageLayout title={title} intro={description}>
      <section aria-labelledby="downloads-heading">
        <h2 id="downloads-heading">Teacher downloads</h2>
        <div className="card-grid resource-grid">
          {resources.map(({ slug, title, summary, category, body }) => (
            <article className="card" key={slug}>
              <p className="eyebrow">{category}</p>
              <h3>{title}</h3>
              <p>{summary}</p>
              <details className="resource-preview">
                <summary>Preview worksheet</summary>
                <MdxContent source={body} preview />
              </details>
              <a className="text-link section-link" download href={`/api/downloads/${slug}`}>Download Markdown</a>
            </article>
          ))}
        </div>
      </section>
      <section aria-labelledby="prompt-heading">
        <h2 id="prompt-heading">AI Prompt Library</h2>
        <p className="section-intro">Replace the bracketed details before using a prompt. Review the output against your curriculum and classroom needs.</p>
        <PromptLibrary />
      </section>
    </PageLayout>
  );
}
