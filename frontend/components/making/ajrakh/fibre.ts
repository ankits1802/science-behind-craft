import type { InnerMarks } from "@/lib/making";

export const FIBRE_VIEW = 100;
export const FIBRE = { x: 57, y: 50, across: 29, down: 31 } as const;

type Point = readonly [number, number];
export type LabelSlot = "top-start" | "top-end" | "bottom-start" | "bottom-end";
type MarkLook = { name: string; token: string; label: string; slot: LabelSlot; labelled: number };

export const FIBRE_MARKS = {
  black: { name: "Black, where iron meets tannin", token: "--dye-kut", label: "Turned black", slot: "bottom-start", labelled: 2 },
  tannin: { name: "Tannin", token: "--dye-harda", label: "Tannin", slot: "top-start", labelled: 4 },
  iron: { name: "Iron", token: "--dye-cloth", label: "Iron", slot: "top-end", labelled: 5 },
  alum: { name: "Alum", token: "--dye-cloth", label: "Alum", slot: "top-end", labelled: 5 },
  leuco: { name: "Leucoindigo", token: "--dye-leuco", label: "Leucoindigo", slot: "bottom-end", labelled: 0 },
  indigo: { name: "Indigo", token: "--dye-indigo", label: "Indigo", slot: "bottom-end", labelled: 0 },
  alizarin: { name: "Madder dye", token: "--dye-madder", label: "Madder dye", slot: "bottom-end", labelled: 0 },
  ring: { name: "Ring that holds the dye to the alum", token: "--dye-madder", label: "Ring", slot: "bottom-start", labelled: 2 },
  oxygen: { name: "Oxygen", token: "--dye-cloth", label: "Oxygen", slot: "top-end", labelled: 1 },
  lime: { name: "Lime and gum paste", token: "--dye-lime", label: "Lime and gum", slot: "bottom-start", labelled: 16 },
  clay: { name: "Clay and millet paste", token: "--dye-mud", label: "Clay and millet", slot: "bottom-start", labelled: 16 }
} as const satisfies Readonly<Record<string, MarkLook>>;

export type FibreMark = keyof typeof FIBRE_MARKS;
export const FIBRE_MARK_KEYS = Object.keys(FIBRE_MARKS) as FibreMark[];
export const FIBRE_PLACES = ["outside", "in", "double", "extra", "joined", "over"] as const;
export type FibrePlace = (typeof FIBRE_PLACES)[number];
export type PlacedMark = { key: string; mark: FibreMark; x: number; y: number; shown: number };
export const SLOT_POINTS: Readonly<Record<LabelSlot, Point>> = { "top-start": [16, 11], "top-end": [84, 11], "bottom-start": [16, 89], "bottom-end": [84, 89] };

export type FibreLabel = { key: string; mark: FibreMark; text: string; slot: LabelSlot; copy: number };
const SECOND_ROUND_LEUCO: FibreLabel = { key: "leuco-again", mark: "leuco", text: FIBRE_MARKS.leuco.label, slot: "top-end", copy: 8 };
export const FIBRE_LABELS: readonly FibreLabel[] = [
  ...FIBRE_MARK_KEYS.map((mark) => ({ key: mark, mark, text: FIBRE_MARKS[mark].label, slot: FIBRE_MARKS[mark].slot, copy: FIBRE_MARKS[mark].labelled })),
  SECOND_ROUND_LEUCO
];

const PAIRED = 7;
const DYES = 9;
const DYES_FIRST_ROUND = 6;
const COATS = 20;
const OXYGENS = 7;
const STAGGER = 0.7;
const COPIES: Readonly<Record<FibreMark, number>> = { black: PAIRED, tannin: PAIRED, iron: PAIRED, alum: PAIRED, alizarin: PAIRED, ring: PAIRED, leuco: DYES, indigo: DYES, oxygen: OXYGENS, lime: COATS, clay: COATS };
const OFFSETS: Partial<Record<FibreMark, Point>> = { iron: [5, -2.6], alum: [5, -2.6], alizarin: [4.8, 7.6], ring: [4.9, 2.6], black: [2.4, -1.2] };
const GROWS_IN_PLACE: readonly FibreMark[] = ["black", "ring"];
const TURNED_FROM: Partial<Record<FibreMark, FibreMark>> = { indigo: "leuco" };

const held = (value: number): number => Math.max(0, Math.min(1, value));
const eased = (value: number): number => value * value * (3 - 2 * value);
const radians = (degrees: number): number => (degrees * Math.PI) / 180;

function polar(degrees: number, reach: number): Point {
  return [FIBRE.x + Math.cos(radians(degrees)) * FIBRE.across * reach, FIBRE.y + Math.sin(radians(degrees)) * FIBRE.down * reach];
}

function pairedSpot(index: number): Point {
  return index === PAIRED - 1 ? [FIBRE.x - 2, FIBRE.y - 1] : polar(60 * index + 10, 0.62);
}

function dyeSpot(index: number): Point {
  return index < DYES_FIRST_ROUND ? polar(60 * index + 40, 0.74) : polar(120 * (index - DYES_FIRST_ROUND) + 100, 0.36);
}

function coatSpot(index: number): Point {
  if (index < 10) return polar(-90 + 20 * index, 1.05);
  const along = 50 - (index % 5) * 11;
  return [along, index < 15 ? FIBRE.y - FIBRE.down * 1.05 : FIBRE.y + FIBRE.down * 1.05];
}

export function markSpot(mark: FibreMark, index: number): Point {
  if (mark === "lime" || mark === "clay") return coatSpot(index);
  if (mark === "oxygen") return polar(-72 + 24 * index, 1.22);
  if (mark === "leuco" || mark === "indigo") return dyeSpot(index);
  const [x, y] = pairedSpot(index);
  const [across, down] = OFFSETS[mark] ?? [0, 0];
  return [x + across, y + down];
}

function outsideOf([x, y]: Point): Point {
  const across = Math.abs(x - FIBRE.x) / FIBRE.across;
  const down = (y - FIBRE.y) / FIBRE.down;
  const reach = Math.max(0.2, Math.hypot(across, down));
  return [FIBRE.x + ((across + 0.05) / reach) * FIBRE.across * 1.5, FIBRE.y + (down / reach) * FIBRE.down * 1.5];
}

function placeOf(marks: InnerMarks, mark: FibreMark): FibrePlace | null {
  return FIBRE_PLACES.find((place) => place === marks[mark]) ?? null;
}

function holds(marks: InnerMarks, mark: FibreMark, index: number): boolean {
  const place = placeOf(marks, mark);
  if (place === null) return false;
  if (COPIES[mark] !== DYES || place === "double") return true;
  return place === "extra" ? index >= DYES_FIRST_ROUND : index < DYES_FIRST_ROUND;
}

type Step = { before: InnerMarks; after: InnerMarks; share: number };

function movedMark({ before, after, share }: Step, mark: FibreMark, index: number): Omit<PlacedMark, "key" | "mark"> {
  const [x, y] = markSpot(mark, index);
  const [was, is] = [holds(before, mark, index), holds(after, mark, index)];
  if (was === is) return { x, y, shown: is ? 1 : 0 };
  const own = eased(held(share * (1 + STAGGER) - (STAGGER * index) / COPIES[mark]));
  if (was) return { x, y, shown: 1 - held(own * 2 - 1) };
  const source = TURNED_FROM[mark];
  if (GROWS_IN_PLACE.includes(mark) || (source && holds(before, source, index))) return { x, y, shown: own };
  const [fromX, fromY] = outsideOf([x, y]);
  return { x: fromX + (x - fromX) * own, y: fromY + (y - fromY) * own, shown: held(own * 4) };
}

export function placedMarks(acts: readonly InnerMarks[], at: number): PlacedMark[] {
  const last = Math.max(0, acts.length - 1);
  const act = Math.min(last, Math.floor(at));
  const step: Step = { before: acts[act] ?? {}, after: acts[Math.min(last, act + 1)] ?? {}, share: at - act };
  return FIBRE_MARK_KEYS.flatMap((mark) =>
    Array.from({ length: COPIES[mark] }, (_, index) => {
      const { x, y, shown } = movedMark(step, mark, index);
      return { key: `${mark}-${index}`, mark, x: Number(x.toFixed(2)), y: Number(y.toFixed(2)), shown: Number(shown.toFixed(3)) };
    })
  );
}

export function shownMarks(marks: InnerMarks): FibreMark[] {
  return FIBRE_MARK_KEYS.filter((mark) => placeOf(marks, mark) !== null);
}
