"use client";

import { useState } from "react";
import { teacherPrompts } from "@/lib/prompts";

export function PromptLibrary() {
  const [result, setResult] = useState<{ id: string; message: string }>();

  async function copyPrompt(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setResult({ id, message: "Prompt copied." });
    } catch {
      setResult({ id, message: "Select the prompt text to copy it." });
    }
  }

  return (
    <div className="card-grid resource-grid">
      {teacherPrompts.map(({ id, title, text }) => (
        <article key={id} className="card">
          <h3>{title}</h3>
          <p>{text}</p>
          <button className="button icon-button section-link" type="button" aria-label={`Copy ${title.toLowerCase()} prompt`} onClick={() => copyPrompt(id, text)}>
            Copy prompt
          </button>
          <span className="copy-status" role="status">{result?.id === id ? result.message : ""}</span>
        </article>
      ))}
    </div>
  );
}
