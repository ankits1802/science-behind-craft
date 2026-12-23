import { SCAN_PIECES, type ScanPiece } from "@/lib/scansPieces";
import { SCAN_SIZES, type ScanSize } from "@/lib/scansSizes";

export type Scan = ScanPiece & { size: ScanSize };

export type EverydayObject = { label: string; name: string; widthCm: number; heightCm: number };

export const BANK_CARD: EverydayObject = {
  label: "Card",
  name: "A bank card, 8.6 × 5.4 cm",
  widthCm: 8.56,
  heightCm: 5.4
};
export const A4_SHEET: EverydayObject = {
  label: "A4",
  name: "A sheet of A4, 21 × 29.7 cm",
  widthCm: 21,
  heightCm: 29.7
};
export const CARD_UP_TO_CM = 25;
export const SHELF_CELL_CM = { width: 52, height: 58 };

export const SCANS: readonly Scan[] = SCAN_PIECES.map((piece) => ({
  ...piece,
  size: SCAN_SIZES[piece.piece]
}));

export function scanByPiece(piece: string): Scan | undefined {
  return SCANS.find((scan) => scan.piece === piece);
}

export function scanHref(piece: string): string {
  return `/scans/${piece}`;
}

export function modelUrl(scan: ScanPiece): string {
  return `${scan.path}.glb`;
}

export function posterUrl(scan: ScanPiece): string {
  return `${scan.path}.webp`;
}

export function widthCm(scan: Scan): number {
  const [, , width, height] = scan.crop;
  return (scan.size.heightCm * width) / height;
}

export function everydayObject(heightCm: number): EverydayObject {
  return heightCm <= CARD_UP_TO_CM ? BANK_CARD : A4_SHEET;
}

export function neighbours(piece: string): { previous: Scan; next: Scan } {
  const at = SCANS.findIndex((scan) => scan.piece === piece);
  return { previous: SCANS[(at + SCANS.length - 1) % SCANS.length], next: SCANS[(at + 1) % SCANS.length] };
}
