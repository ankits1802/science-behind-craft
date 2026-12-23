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
  ]
} as const satisfies Record<string, readonly SceneLayer[]>;

export type SceneName = keyof typeof SCENES;
