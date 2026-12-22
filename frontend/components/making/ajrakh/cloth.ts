import type { ClothSample, FadeWindow, WovenCloth } from "@/components/making/woven/clothRaster";

export const CLOTH_PARTS = ["ground", "white", "black", "star", "red"] as const;
export type ClothPart = (typeof CLOTH_PARTS)[number];

export type MotifForm = "star" | "round" | "lozenge";
export type MotifShape = { form: MotifForm; x: number; y: number; r: number; part: ClothPart; line: number };

export const CLOTH_UNITS = 360;
export const BORDER_UNITS = 30;
export const CELL_UNITS = 100;
export const CELL_RULE = { inset: 1.4, width: 1.1 } as const;
export const BORDER_RULES = [
  { inset: 7, width: 1.2 },
  { inset: 28, width: 2 }
] as const;

const shape = (form: MotifForm, at: readonly [number, number], r: number, part: ClothPart, line = 0): MotifShape => ({ form, x: at[0], y: at[1], r, part, line });

const CORNERS = [
  [0, 0],
  [100, 0],
  [0, 100],
  [100, 100]
] as const;
const MIDDLES = [
  [50, 0],
  [0, 50],
  [100, 50],
  [50, 100]
] as const;
const BEADS = [
  [83.26, 63.78],
  [63.78, 83.26],
  [36.22, 83.26],
  [16.74, 63.78],
  [16.74, 36.22],
  [36.22, 16.74],
  [63.78, 16.74],
  [83.26, 36.22]
] as const;
const SEEDS = [
  [25, 25],
  [75, 25],
  [25, 75],
  [75, 75]
] as const;

export const CELL_SHAPES: readonly MotifShape[] = [
  ...CORNERS.flatMap((at) => [shape("round", at, 15, "black", 2), shape("star", at, 6.4, "star", 1.1), shape("round", at, 2.2, "black")]),
  ...MIDDLES.flatMap((at) => [shape("lozenge", at, 8, "star", 1.3), shape("round", at, 1.9, "black")]),
  shape("star", [50, 50], 20.5, "red", 2.2),
  shape("star", [50, 50], 11.5, "black", 1.2),
  shape("round", [50, 50], 4.4, "red", 1),
  ...BEADS.map((at) => shape("round", at, 2.1, "white")),
  ...SEEDS.map((at) => shape("round", at, 1.6, "black"))
];

export const BORDER_SHAPES: readonly MotifShape[] = [shape("lozenge", [15, 17.5], 7.6, "black", 1.4), shape("round", [15, 17.5], 2, "white")];

export const CORNER_SHIFT = 2.5;

export function shapeDistance({ form, x, y, r }: MotifShape, u: number, v: number): number {
  const dx = Math.abs(u - x);
  const dy = Math.abs(v - y);
  if (form === "round") return Math.hypot(dx, dy) - r;
  if (form === "lozenge") return (dx + dy - r) / Math.SQRT2;
  return Math.min(Math.max(dx, dy) - r, (dx + dy - r * Math.SQRT2) / Math.SQRT2);
}

function sampleShapes(shapes: readonly MotifShape[], u: number, v: number): ClothSample | null {
  for (let index = shapes.length - 1; index >= 0; index -= 1) {
    const found = shapes[index];
    const distance = shapeDistance(found, u, v);
    const half = found.line / 2;
    if (distance >= half) continue;
    if (distance > -half) return { part: CLOTH_PARTS.indexOf("white"), depth: half - Math.abs(distance) };
    return { part: CLOTH_PARTS.indexOf(found.part), depth: -distance - half };
  }
  return null;
}

function rule(distance: number, inset: number, width: number): ClothSample | null {
  const depth = width / 2 - Math.abs(distance - inset);
  return depth > 0 ? { part: CLOTH_PARTS.indexOf("white"), depth } : null;
}

const FOLDED_CELL = CELL_SHAPES.filter((found) => found.x <= 50 && found.y <= 50);
const GROUND = CLOTH_PARTS.indexOf("ground");

function sampleCell(u: number, v: number): ClothSample {
  const x = Math.min(u, CELL_UNITS - u);
  const y = Math.min(v, CELL_UNITS - v);
  const edge = Math.min(x, y);
  return sampleShapes(FOLDED_CELL, x, y) ?? rule(edge, CELL_RULE.inset, CELL_RULE.width) ?? { part: GROUND, depth: 1 };
}

function sampleBorder(along: number, across: number): ClothSample {
  const ruled = rule(across, BORDER_RULES[0].inset, BORDER_RULES[0].width) ?? rule(across, BORDER_RULES[1].inset, BORDER_RULES[1].width);
  return ruled ?? sampleShapes(BORDER_SHAPES, along % BORDER_UNITS, across) ?? { part: CLOTH_PARTS.indexOf("red"), depth: 1 };
}

export function sampleCloth(u: number, v: number): ClothSample {
  const x = Math.min(u, CLOTH_UNITS - u);
  const y = Math.min(v, CLOTH_UNITS - v);
  if (x < BORDER_UNITS && y < BORDER_UNITS) return sampleBorder(Math.max(x, y) - CORNER_SHIFT, Math.min(x, y));
  if (y < BORDER_UNITS && y <= x) return sampleBorder(u, y);
  if (x < BORDER_UNITS) return sampleBorder(v, x);
  return sampleCell((u - BORDER_UNITS) % CELL_UNITS, (v - BORDER_UNITS) % CELL_UNITS);
}

const point = (x: number, y: number): string => `${Number(x.toFixed(2))} ${Number(y.toFixed(2))}`;

export function shapePath({ form, x, y, r }: MotifShape): string {
  if (form === "lozenge") return `M${point(x, y - r)}L${point(x + r, y)}L${point(x, y + r)}L${point(x - r, y)}Z`;
  const reach = r * Math.SQRT2;
  const notch = reach - r;
  const quarter = [
    [notch, -r],
    [r, -r],
    [r, -notch],
    [reach, 0]
  ] as const;
  const turned = [0, 1, 2, 3].flatMap((turn) => quarter.map(([dx, dy]) => [[dx, dy], [-dy, dx], [-dx, -dy], [dy, -dx]][turn]));
  return `M${point(x, y - reach)}L${turned
    .slice(0, -1)
    .map(([dx, dy]) => point(x + dx, y + dy))
    .join("L")}Z`;
}

const FADES: Readonly<Record<ClothPart, FadeWindow>> = { red: [0, 0.42], star: [0, 0.42], ground: [0.26, 0.7], black: [0.56, 0.94], white: [0.74, 1] };

export const AJRAKH_CLOTH: WovenCloth = { units: CLOTH_UNITS, border: BORDER_UNITS, repeats: 3, sample: sampleCloth, fades: CLOTH_PARTS.map((part) => FADES[part]) };
