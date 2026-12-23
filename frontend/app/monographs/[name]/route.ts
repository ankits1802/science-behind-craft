import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { builtMonographNames } from "@/lib/builtMonographs";
import { builtPageWithWays } from "@/lib/server/builtPageWays";

type BuiltPageRoute = { params: Promise<{ name: string }> };

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams(): { name: string }[] {
  return builtMonographNames().map((name) => ({ name }));
}

export async function GET(_request: Request, { params }: BuiltPageRoute): Promise<Response> {
  const { name } = await params;
  const page = builtPageWithWays(name, readFileSync(join(process.cwd(), "public", "monographs", name, "index.html"), "utf8"));
  return new Response(page, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
      ETag: `"${createHash("sha256").update(page).digest("hex").slice(0, 32)}"`
    }
  });
}
