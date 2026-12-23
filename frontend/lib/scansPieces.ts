import pieces from "@/lib/scansPieces.json";

export type ScanPiece = {
  piece: string;
  name: string;
  path: string;
  finish: "texture" | "plain";
  alt: string;
  credit: string;
  rests: "stands" | "lies" | "hangs";
  side: "tall" | "long" | "across";
  note?: string;
  craft?: { slug: string; name: string };
  licence?: string;
  source?: string;
  crop: readonly [number, number, number, number];
};

export const SCAN_PIECES = pieces as unknown as readonly ScanPiece[];
