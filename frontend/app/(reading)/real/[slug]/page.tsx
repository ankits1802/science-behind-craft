import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";

import { RealReading } from "@/components/real/RealReading";
import { serverReal } from "@/lib/realServer";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const view = await serverReal((await params).slug);
  return view ? { title: `Is it real? ${view.name}`, description: `What to look for on ${view.name}, with the source of each mark.` } : {};
}

export default async function RealSlugPage({ params }: Props) {
  await connection();
  const view = await serverReal((await params).slug);
  if (!view) notFound();
  return <RealReading view={view} />;
}
