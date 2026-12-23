import { SCAN_PIECES, type ScanPiece } from "@/lib/scansPieces";
import { SCAN_SIZES, type ScanSize } from "@/lib/scansSizes";

export type Scan = ScanPiece & { size?: ScanSize };

export type SizedScan = ScanPiece & { size: ScanSize };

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
export const UNNAMED_GROUP = "Craft not named by the workshop";
export const LICENSED_GROUP = "An openly licensed scan";

export const SCANS: readonly Scan[] = SCAN_PIECES.map((piece) => ({
  ...piece,
  size: SCAN_SIZES[piece.piece]
}));

export const isSized = (scan: Scan): scan is SizedScan => scan.size !== undefined;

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

export function usdzUrl(scan: ScanPiece): string {
  return `${scan.path}.usdz`;
}

export function widthCm(scan: SizedScan): number {
  const [, , width, height] = scan.crop;
  return (scan.size.cm * width) / height;
}

export function everydayObject(cm: number): EverydayObject {
  return cm <= CARD_UP_TO_CM ? BANK_CARD : A4_SHEET;
}

export function poseNote(scan: ScanPiece): string | null {
  if (scan.rests === "hangs") return "Made to hang; on your table it lies flat.";
  return scan.rests === "lies" ? "It lies flat on the table." : null;
}

export function colourNote(scan: ScanPiece): string | null {
  if (scan.finish !== "plain") return null;
  return "The scan keeps the piece’s shape, not its colour. The piece is not this grey.";
}

export function cropShare(scan: ScanPiece): string {
  const [, , width, height] = scan.crop;
  return `${Math.min(1, width / height) * 100}%`;
}

export function isUnnamed(scan: ScanPiece): boolean {
  return !scan.craft && !scan.source;
}

function paintedThenSmallest(a: SizedScan, b: SizedScan): number {
  return Number(a.finish === "plain") - Number(b.finish === "plain") || a.size.cm - b.size.cm;
}

const TALL_FROM_CM = 30;

export function lineUp(scans: readonly Scan[]) {
  const sized = scans.filter(isSized).sort(paintedThenSmallest);
  return {
    standing: sized.filter((scan) => scan.rests === "stands" && scan.size.cm < TALL_FROM_CM),
    tall: sized.filter((scan) => scan.rests === "stands" && scan.size.cm >= TALL_FROM_CM),
    flat: sized.filter((scan) => scan.rests !== "stands")
  };
}

export function byCraft(scans: readonly Scan[]): [string, Scan[]][] {
  const groups = new Map<string, Scan[]>();
  for (const scan of scans) {
    const name = scan.craft?.name ?? (scan.source ? LICENSED_GROUP : UNNAMED_GROUP);
    groups.set(name, [...(groups.get(name) ?? []), scan]);
  }
  const last = [UNNAMED_GROUP, LICENSED_GROUP];
  return [...groups].sort(([a], [b]) => last.indexOf(a) - last.indexOf(b));
}

export function neighbours(piece: string): { previous: Scan; next: Scan } {
  const at = SCANS.findIndex((scan) => scan.piece === piece);
  return { previous: SCANS[(at + SCANS.length - 1) % SCANS.length], next: SCANS[(at + 1) % SCANS.length] };
}
