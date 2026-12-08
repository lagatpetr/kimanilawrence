import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/content";
import { projectHref, sitePages } from "@/lib/navigation";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = process.env.SITE_URL;
  if (!origin) return [];
  const projects = await getProjects();
  const paths = [...sitePages.map(({ href }) => href), ...projects.map(({ slug }) => projectHref(slug))];
  return paths.map((path) => ({ url: new URL(path, origin).href }));
}
