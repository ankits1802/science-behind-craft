import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";

import { TrailReading } from "@/components/trails/TrailReading";
import { trailLand } from "@/lib/server/trailsLand";
import { serverTrail } from "@/lib/trailsServer";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const view = await serverTrail((await params).slug);
  return view ? { title: view.title, description: view.idea } : {};
}

export default async function TrailSlugPage({ params }: Props) {
  await connection();
  const view = await serverTrail((await params).slug);
  if (!view) notFound();
  return <TrailReading view={view} land={await trailLand(view)} />;
}
