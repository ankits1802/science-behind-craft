import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ScanPiecePage } from "@/components/scans/ScanPiecePage";
import { SCANS, scanByPiece } from "@/lib/scans";
import { sizeSentence } from "@/lib/scansSizes";

type Props = { params: Promise<{ piece: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SCANS.map((scan) => ({ piece: scan.piece }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const scan = scanByPiece((await params).piece);
  if (!scan) return {};
  return { title: scan.name, description: `${scan.alt} ${sizeSentence(scan.size, scan.side)}.` };
}

export default async function Page({ params }: Props) {
  const scan = scanByPiece((await params).piece);
  if (!scan) notFound();
  return <ScanPiecePage scan={scan} />;
}
