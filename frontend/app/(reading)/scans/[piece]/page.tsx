import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";

import { ScanPiecePage } from "@/components/scans/ScanPiecePage";
import { arrivalOf } from "@/lib/arrival";
import { scanByPiece } from "@/lib/scans";
import { serverPiece } from "@/lib/scansServer";
import { sizeSentence } from "@/lib/scansSizes";

type Props = { params: Promise<{ piece: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const scan = scanByPiece((await params).piece);
  if (!scan) return {};
  return { title: scan.name, description: `${scan.alt} ${sizeSentence(scan.size, scan.side)}.` };
}

export default async function Page({ params }: Props) {
  await connection();
  const scan = scanByPiece((await params).piece);
  if (!scan) notFound();
  return <ScanPiecePage scan={scan} cited={await arrivalOf(serverPiece(scan.piece))} />;
}
