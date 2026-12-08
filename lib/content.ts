import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import { VFile } from "vfile";
import { matter } from "vfile-matter";

const contentRoot = path.join(process.cwd(), "content");
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

type Collection = "projects" | "resources";

async function readEntry(collection: Collection, slug: string) {
  if (!slugPattern.test(slug)) return null;
  const filePath = path.join(contentRoot, collection, `${slug}.mdx`);
  let source: string;
  try {
    source = await readFile(filePath, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }

  const file = new VFile({ path: filePath, value: source });
  matter(file, { strip: true });
  const metadata = file.data.matter;
  if (typeof metadata !== "object" || metadata === null || Array.isArray(metadata)) {
    throw new Error(`Expected front matter in ${slug}.mdx`);
  }
  const fields = metadata as Record<string, unknown>;
  return { slug, fields, body: file.toString().trim() };
}

async function listSlugs(collection: Collection) {
  const entries = await readdir(path.join(contentRoot, collection), { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".mdx"))
    .map((entry) => entry.name.slice(0, -4))
    .filter((slug) => slugPattern.test(slug));
}

type Entry = NonNullable<Awaited<ReturnType<typeof readEntry>>>;

function optionalText(entry: Entry, field: string) {
  const value = entry.fields?.[field];
  if (typeof value === "string" && value.trim()) return value.trim();
  return undefined;
}

function requiredText(entry: Entry, field: string) {
  const value = optionalText(entry, field);
  if (!value) throw new Error(`Missing "${field}" in ${entry.slug}.mdx`);
  return value;
}

function baseFields(entry: Entry) {
  const order = entry.fields?.order;
  if (!entry.body) throw new Error(`Missing content in ${entry.slug}.mdx`);
  return {
    slug: entry.slug,
    title: requiredText(entry, "title"),
    summary: requiredText(entry, "summary"),
    category: requiredText(entry, "category"),
    order: typeof order === "number" && Number.isFinite(order) ? order : Number.MAX_SAFE_INTEGER,
    body: entry.body,
  };
}

function byOrder(a: { order: number; title: string }, b: { order: number; title: string }) {
  return a.order - b.order || a.title.localeCompare(b.title, "en");
}

export const getProject = cache(async (slug: string) => {
  const entry = await readEntry("projects", slug);
  if (!entry) return null;
  return {
    ...baseFields(entry),
    role: requiredText(entry, "role"),
    date: optionalText(entry, "date"),
    venue: optionalText(entry, "venue"),
  };
});

export const getResource = cache(async (slug: string) => {
  const entry = await readEntry("resources", slug);
  return entry ? baseFields(entry) : null;
});

export const getProjects = cache(async () => {
  const entries = await Promise.all((await listSlugs("projects")).map(getProject));
  return entries.filter((entry) => entry !== null).sort(byOrder);
});

export const getResources = cache(async () => {
  const entries = await Promise.all((await listSlugs("resources")).map(getResource));
  return entries.filter((entry) => entry !== null).sort(byOrder);
});
