export type SceneBox = readonly [left: number, top: number, width: number, height: number];
export type SceneLayer =
  | { kind: "fill"; fill: string; box?: SceneBox }
  | { kind: "path"; d: string; fill?: string; stroke?: string; width?: number; dash?: string }
  | { kind: "fibres"; fill: string; rows: number; box?: SceneBox }
  | { kind: "arrows"; lines: readonly (readonly [number, number, number, number])[] }
  | { kind: "specks"; mark: "dot" | "ring" | "needle" | "plate" | "grain"; count: number; size: number; fill: string; box?: SceneBox; seed?: number; level?: boolean };

const STONE = "color-mix(in srgb, var(--dye-cloth) 80%, var(--dye-kesari))";
const CLAY = "color-mix(in srgb, var(--dye-red-ochre) 45%, var(--dye-cloth))";
const GLASS = "color-mix(in srgb, var(--dye-cobalt) 28%, var(--dye-quartz-white))";
const WATER = "var(--atom-o)";
const YELLOW_IRON = "var(--dye-turmeric)";
const RED_IRON = "var(--dye-red-ochre)";
const SOOT = "var(--dye-lamp-black)";
const COBALT = "var(--dye-cobalt)";
const COTTON = "var(--dye-cotton-bare)";
const VAT = "color-mix(in srgb, var(--dye-vat-liquor) 45%, var(--dye-cloth))";
const LEUCO = "var(--dye-leuco)";
const INDIGO = "var(--dye-indigo)";
const AIR = "var(--raised)";
const TANNIN = "var(--dye-harda)";
const ALUMINIUM = "var(--atom-al)";
const IRON = "var(--atom-fe)";
const RED = "var(--dye-madder)";
const BLACK = "var(--dye-kut)";
const GRAIN = "var(--dye-quartz-white)";

export const SCENES = {
  "heat-iron-dries": [
    { kind: "fill", fill: STONE },
    { kind: "fill", fill: "color-mix(in srgb, var(--dye-red-ochre) 30%, var(--dye-cloth))", box: [120, 0, 120, 160] },
    { kind: "path", d: "M120 0 V160", dash: "4 4" },
    { kind: "specks", mark: "needle", count: 12, size: 5, fill: YELLOW_IRON, box: [10, 12, 100, 136] },
    { kind: "specks", mark: "ring", count: 12, size: 3.5, fill: WATER, box: [10, 12, 100, 136], seed: 3 },
    { kind: "specks", mark: "grain", count: 12, size: 6, fill: RED_IRON, box: [132, 34, 98, 116] },
    { kind: "specks", mark: "ring", count: 3, size: 3.5, fill: WATER, box: [140, 4, 80, 12] },
    { kind: "arrows", lines: [[150, 48, 150, 24], [184, 48, 184, 24], [218, 48, 218, 24]] }
  ],
  "heat-iron-loses-oxygen": [
    { kind: "fill", fill: CLAY },
    { kind: "fill", fill: "color-mix(in srgb, var(--dye-kali-mitti) 65%, var(--dye-cloth))", box: [120, 0, 120, 160] },
    { kind: "path", d: "M120 0 V160", dash: "4 4" },
    { kind: "specks", mark: "grain", count: 12, size: 6, fill: RED_IRON, box: [10, 40, 100, 110] },
    { kind: "specks", mark: "grain", count: 12, size: 6, fill: "var(--dye-kali-mitti)", box: [130, 40, 100, 110] },
    { kind: "specks", mark: "dot", count: 22, size: 3, fill: SOOT, box: [124, 4, 112, 26], seed: 2 }
  ],
  "heat-cobalt-in-glass": [
    { kind: "fill", fill: "var(--dye-quartz-white)" },
    { kind: "fill", fill: GLASS, box: [0, 40, 240, 62] },
    { kind: "path", d: "M0 40 H240 M0 102 H240" },
    { kind: "specks", mark: "grain", count: 26, size: 9, fill: GRAIN, box: [6, 112, 228, 44] },
    { kind: "specks", mark: "dot", count: 26, size: 4, fill: COBALT, box: [6, 48, 228, 46] },
    { kind: "path", d: "M50 4 L92 60", stroke: YELLOW_IRON, width: 4 },
    { kind: "path", d: "M66 4 L108 60 L150 4", stroke: COBALT, width: 4 },
    { kind: "arrows", lines: [[136, 22, 150, 4]] }
  ],
  "air-in-the-vat": [
    { kind: "fill", fill: VAT },
    { kind: "fibres", fill: COTTON, rows: 3, box: [0, 40, 240, 84] },
    { kind: "specks", mark: "dot", count: 34, size: 4, fill: LEUCO },
    { kind: "arrows", lines: [[60, 14, 60, 44], [180, 14, 180, 44], [120, 148, 120, 118]] }
  ],
  "air-meets-the-thread": [
    { kind: "fill", fill: AIR },
    { kind: "fibres", fill: COTTON, rows: 3, box: [0, 60, 240, 84] },
    { kind: "specks", mark: "grain", count: 14, size: 5, fill: INDIGO, box: [4, 66, 232, 34] },
    { kind: "specks", mark: "dot", count: 14, size: 4, fill: LEUCO, box: [4, 104, 232, 34] },
    { kind: "specks", mark: "ring", count: 14, size: 3.5, fill: WATER, box: [4, 4, 232, 30] },
    { kind: "arrows", lines: [[50, 38, 50, 62], [120, 38, 120, 62], [190, 38, 190, 62]] }
  ],
  "mordant-tannin-and-metal": [
    { kind: "fill", fill: AIR },
    { kind: "fibres", fill: COTTON, rows: 3, box: [0, 38, 240, 84] },
    { kind: "specks", mark: "needle", count: 26, size: 4, fill: TANNIN, box: [4, 44, 232, 72] },
    { kind: "specks", mark: "dot", count: 13, size: 4.5, fill: ALUMINIUM, box: [6, 44, 108, 72], seed: 2 },
    { kind: "specks", mark: "dot", count: 13, size: 4.5, fill: IRON, box: [126, 44, 108, 72], seed: 2 },
    { kind: "path", d: "M120 6 V154", dash: "4 4" }
  ],
  "mordant-two-colours": [
    { kind: "fill", fill: "color-mix(in srgb, var(--dye-madder-bright) 22%, var(--dye-cloth))" },
    { kind: "fibres", fill: "color-mix(in srgb, var(--dye-madder) 45%, var(--dye-cotton-bare))", rows: 3, box: [0, 38, 120, 84] },
    { kind: "fibres", fill: "color-mix(in srgb, var(--dye-kut) 60%, var(--dye-cotton-bare))", rows: 3, box: [120, 38, 120, 84] },
    { kind: "specks", mark: "grain", count: 16, size: 5, fill: RED, box: [4, 44, 110, 72] },
    { kind: "specks", mark: "grain", count: 16, size: 5, fill: BLACK, box: [126, 44, 110, 72] },
    { kind: "arrows", lines: [[60, 12, 60, 40], [180, 12, 180, 40], [60, 150, 60, 122], [180, 150, 180, 122]] }
  ],
  "mordant-ring": [
    { kind: "fill", fill: AIR },
    { kind: "path", d: "M20 80 L43 40 H89 L112 80 L89 120 H43 Z", fill: "color-mix(in srgb, var(--dye-madder) 25%, var(--raised))", width: 2 },
    { kind: "path", d: "M89 40 L128 30 L168 80 L132 118 L112 80", width: 2 },
    { kind: "specks", mark: "dot", count: 1, size: 8, fill: WATER, box: [128, 30, 0, 0] },
    { kind: "specks", mark: "dot", count: 1, size: 8, fill: WATER, box: [132, 118, 0, 0] },
    { kind: "specks", mark: "dot", count: 1, size: 14, fill: ALUMINIUM, box: [168, 80, 0, 0] },
    { kind: "path", d: "M182 80 H214 M178 70 L200 44 M178 90 L200 116", dash: "3 4" }
  ],
  "iron-tannin-waits": [
    { kind: "fill", fill: AIR },
    { kind: "fibres", fill: "color-mix(in srgb, var(--dye-harda-dry) 45%, var(--dye-cotton-bare))", rows: 3, box: [0, 38, 240, 84] },
    { kind: "specks", mark: "needle", count: 34, size: 4, fill: TANNIN, box: [4, 44, 232, 72] }
  ],
  "iron-meets-tannin": [
    { kind: "fill", fill: AIR },
    { kind: "fibres", fill: "color-mix(in srgb, var(--dye-kut) 55%, var(--dye-harda-dry))", rows: 3, box: [0, 56, 240, 84] },
    { kind: "specks", mark: "dot", count: 14, size: 4.5, fill: IRON, box: [4, 4, 232, 24] },
    { kind: "specks", mark: "grain", count: 28, size: 5, fill: BLACK, box: [4, 62, 232, 72] },
    { kind: "arrows", lines: [[50, 32, 50, 58], [120, 32, 120, 58], [190, 32, 190, 58]] }
  ],
  "iron-no-tannin": [
    { kind: "fill", fill: AIR },
    { kind: "fibres", fill: COTTON, rows: 3, box: [0, 56, 240, 84] },
    { kind: "specks", mark: "dot", count: 18, size: 4.5, fill: IRON, box: [4, 8, 232, 46] }
  ],
  "air-dye-held": [
    { kind: "fill", fill: AIR },
    { kind: "fibres", fill: "color-mix(in srgb, var(--dye-indigo) 40%, var(--dye-cotton-bare))", rows: 3, box: [0, 38, 240, 84] },
    { kind: "specks", mark: "grain", count: 30, size: 5, fill: INDIGO, box: [4, 44, 232, 72] }
  ]
} as const satisfies Record<string, readonly SceneLayer[]>;

export type SceneName = keyof typeof SCENES;
