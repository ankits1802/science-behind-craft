import ghurni from "@/lib/pieceReadings/ghurni.json";
import jaipur from "@/lib/pieceReadings/jaipur.json";
import krishnanagar from "@/lib/pieceReadings/krishnanagar.json";
import lippan from "@/lib/pieceReadings/lippan.json";
import nizamabad from "@/lib/pieceReadings/nizamabad.json";
import open from "@/lib/pieceReadings/open.json";
import unnamed from "@/lib/pieceReadings/unnamed.json";

export type ScanSide = "front" | "left" | "back" | "above";

export type SeenPart = { side: ScanSide; title: string; text: string; pin?: readonly [number, number] };

export type FactAddress = `${string}#${string}`;

export type PieceReading = {
  piece: string;
  seen: readonly string[];
  parts: readonly SeenPart[];
  about: readonly FactAddress[];
  steps: readonly { title: string; facts: readonly FactAddress[] }[];
  differ: readonly FactAddress[];
  kin: readonly string[];
  title?: string;
  material?: "bamboo" | "wood";
  gap?: string;
};

export const SIDES: readonly { side: ScanSide; title: string }[] = [
  { side: "front", title: "Facing it" },
  { side: "left", title: "From the side" },
  { side: "back", title: "From behind" },
  { side: "above", title: "From above" }
];

export const PIECE_READINGS = [
  ...nizamabad,
  ...jaipur,
  ...unnamed,
  ...ghurni,
  ...krishnanagar,
  ...lippan,
  ...open
] as unknown as readonly PieceReading[];

export function pieceReading(piece: string): PieceReading {
  const found = PIECE_READINGS.find((reading) => reading.piece === piece);
  if (!found) throw new Error(`No reading is written for the scan ${piece}`);
  return found;
}

export function factAddresses(reading: PieceReading): FactAddress[] {
  return [...reading.about, ...reading.steps.flatMap((step) => step.facts), ...reading.differ];
}
