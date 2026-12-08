import { compile, run } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";

// Call only with editorial MDX checked into the portfolio's content directory.
export async function MdxContent({ source, preview = false }: { source: string; preview?: boolean }) {
  const code = await compile(source, { outputFormat: "function-body" });
  const { default: Content } = await run(code, { ...runtime, baseUrl: import.meta.url });
  return <div className="mdx-content"><Content components={preview ? { h2: "h4", h3: "h5" } : undefined} /></div>;
}
