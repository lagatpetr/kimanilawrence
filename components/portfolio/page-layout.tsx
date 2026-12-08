import type { ReactNode } from "react";

export function PageLayout({ title, intro, children }: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <>
      <div className="page-banner">
        <div className="shell">
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
      </div>
      <div className="section shell page-content">{children}</div>
    </>
  );
}

export function OrderedSteps({ steps }: { steps: readonly string[] }) {
  return <ol className="career-steps">{steps.map((step) => <li key={step}>{step}</li>)}</ol>;
}

export function TopicCards({ topics }: { topics: readonly { title: string; summary: string }[] }) {
  return (
    <div className="card-grid">
      {topics.map(({ title, summary }) => (
        <article className="card" key={title}>
          <h3>{title}</h3>
          <p>{summary}</p>
        </article>
      ))}
    </div>
  );
}
