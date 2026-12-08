import { getResource } from "@/lib/content";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const resource = await getResource((await params).slug);
  if (!resource) return new Response("Resource not found", { status: 404 });

  return new Response(`# ${resource.title}\n\n${resource.body}\n`, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": `attachment; filename="${resource.slug}.md"`,
      "X-Content-Type-Options": "nosniff",
    },
  });
}
