export const FIBRE_VIEW = { x: 13, y: 15, side: 74 } as const;
export const FIBRE = { x: 50, y: 52, across: 27, down: 21 } as const;
export const FIBRE_MARKS = {
  tannin: { name: "Tannin", token: "--dye-harda" },
  iron: { name: "Iron", token: "--dye-kut" },
  lime: { name: "Lime and gum paste", token: "--dye-lime" },
  alum: { name: "Alum", token: "--dye-cloth" },
  clay: { name: "Clay and millet paste", token: "--dye-mud" },
  leuco: { name: "Leucoindigo", token: "--dye-leuco" },
  oxygen: { name: "Oxygen", token: "--dye-cloth" },
  indigo: { name: "Indigo", token: "--dye-indigo" },
  alizarin: { name: "Madder dye", token: "--dye-madder" }
} as const;

export type FibreMark = keyof typeof FIBRE_MARKS;
export const FIBRE_MARK_KEYS = Object.keys(FIBRE_MARKS) as FibreMark[];
export const FIBRE_PLACES = ["outside", "in", "double", "joined", "over"] as const;
export type FibrePlace = (typeof FIBRE_PLACES)[number];
export type PlacedMark = { key: string; mark: FibreMark; x: number; y: number; shown: boolean };

const COPIES = 9;
const COAT_COPIES = 18;
const GOLDEN_ANGLE = 2.39996;
const COATS: readonly FibreMark[] = ["lime", "clay"];
const TURNS: Readonly<Record<FibreMark, number>> = { tannin: 0, iron: 0, alum: 0, alizarin: 0, lime: 0, clay: 0, leuco: 1.1, indigo: 1.1, oxygen: 0.4 };
const JOINED_OFFSETS: Partial<Record<FibreMark, readonly [number, number]>> = { iron: [3.6, -1.2], alum: [3.6, -1.2], alizarin: [5.4, 3.4] };

type Spot = readonly [number, number];

function onRing(index: number, copies: number, reach: number): Spot {
  const angle = (index / copies) * 2 * Math.PI;
  return [FIBRE.x + Math.cos(angle) * FIBRE.across * reach, FIBRE.y + Math.sin(angle) * FIBRE.down * reach];
}

function withinFibre(index: number, turn: number): Spot {
  const reach = Math.sqrt((index + 0.6) / COPIES) * 0.78;
  const angle = index * GOLDEN_ANGLE + turn;
  return [FIBRE.x + Math.cos(angle) * FIBRE.across * reach, FIBRE.y + Math.sin(angle) * FIBRE.down * reach];
}

export function markSpot(mark: FibreMark, place: FibrePlace, index: number): Spot {
  if (place === "over") return onRing(index, COAT_COPIES, 1.1);
  if (place === "outside") return onRing(index + 0.4, COPIES, 1.24);
  const [x, y] = withinFibre(index, TURNS[mark]);
  const [across, down] = place === "joined" ? (JOINED_OFFSETS[mark] ?? [0, 0]) : [0, 0];
  return [x + across, y + down];
}

function placeOf(value: string | undefined): FibrePlace | null {
  return FIBRE_PLACES.find((place) => place === value) ?? null;
}

export function placedMarks(marks: Readonly<Record<string, string>>): PlacedMark[] {
  return FIBRE_MARK_KEYS.flatMap((mark) => {
    const place = placeOf(marks[mark]);
    const copies = COATS.includes(mark) ? COAT_COPIES : COPIES;
    const drawn = place === "double" || place === null ? copies : copies - (mark === "indigo" ? 3 : 0);
    return Array.from({ length: copies }, (_, index) => {
      const [x, y] = markSpot(mark, place ?? (COATS.includes(mark) ? "over" : "outside"), index);
      return { key: `${mark}-${index}`, mark, x: Number(x.toFixed(2)), y: Number(y.toFixed(2)), shown: place !== null && index < drawn };
    });
  });
}

export function shownMarks(marks: Readonly<Record<string, string>>): FibreMark[] {
  return FIBRE_MARK_KEYS.filter((mark) => placeOf(marks[mark]) !== null);
}
