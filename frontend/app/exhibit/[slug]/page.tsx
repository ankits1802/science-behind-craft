import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ExhibitPlayer } from "@/components/exhibit/ExhibitPlayer";
import { exhibitShow } from "@/lib/server/exhibitRecord";

export const revalidate = 3600;

export const metadata: Metadata = { title: "Exhibition", robots: { index: false } };

export function generateStaticParams(): { slug: string }[] {
  return [];
}

export default async function ExhibitShowPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const show = await exhibitShow(slug);
  if (show.crafts.length === 0) notFound();
  return <ExhibitPlayer slug={slug} initial={show} />;
}
