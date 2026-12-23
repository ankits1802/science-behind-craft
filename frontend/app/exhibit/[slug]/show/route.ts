import { exhibitShow } from "@/lib/server/exhibitRecord";

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const show = await exhibitShow((await params).slug).catch(() => null);
  if (!show) return new Response(null, { status: 503 });
  return Response.json(show, { headers: { "cache-control": "no-store" } });
}
