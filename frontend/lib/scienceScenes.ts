import { WORKED_SCENES } from "@/lib/scienceWorkedScenes";

export type SceneBox = readonly [left: number, top: number, width: number, height: number];
export type SceneLayer =
  | { kind: "fill"; fill: string; box?: SceneBox }
  | { kind: "path"; d: string; fill?: string; stroke?: string; width?: number; dash?: string }
  | { kind: "fibres"; fill: string; rows: number; box?: SceneBox }
  | { kind: "atoms"; rows: readonly string[]; size: number; fills: Readonly<Record<string, string>> }
  | { kind: "arrows"; lines: readonly (readonly [number, number, number, number])[] }
  | { kind: "specks"; mark: "dot" | "ring" | "needle" | "plate" | "grain"; count: number; size: number; fill: string; box?: SceneBox; seed?: number; level?: boolean };

const STONE = "color-mix(in srgb, var(--dye-cloth) 80%, var(--dye-kesari))";
const CLAY = "color-mix(in srgb, var(--dye-red-ochre) 45%, var(--dye-cloth))";
const GLASS = "color-mix(in srgb, var(--dye-cobalt) 28%, var(--dye-quartz-white))";
const WATER = "color-mix(in srgb, var(--dye-cobalt) 60%, var(--dye-quartz-white))";
const OXYGEN = "var(--atom-o)";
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
const MUD = "var(--dye-mud)";
const BATH = "color-mix(in srgb, var(--dye-indigo) 30%, var(--dye-cloth))";
const DYED = "color-mix(in srgb, var(--dye-indigo) 65%, var(--dye-cotton-bare))";
const PIECE = "var(--plate-stone)";
const GRIT = "var(--dye-kesari)";
const LIGHT = "var(--dye-turmeric)";
const WAX = "var(--dye-kesari)";
const METAL = "var(--dye-orpiment)";
const VASE = "M108 12 H132 V44 C168 54 178 78 166 104 C158 122 142 130 120 130 C98 130 82 122 74 104 C62 78 72 54 108 44 Z";
const VASE_CORE = "M120 66 C146 68 152 84 144 98 C138 108 130 112 120 112 C110 112 102 108 96 98 C88 84 94 68 120 66 Z";
const MOULD = "M96 6 H144 V34 C188 44 200 84 184 116 C172 140 150 150 120 150 C90 150 68 140 56 116 C40 84 52 44 96 34 Z";
const GRAIN = "color-mix(in srgb, var(--dye-kali-mitti) 30%, var(--dye-quartz-white))";

export const SCENES = {
  ...WORKED_SCENES,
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
    { kind: "specks", mark: "ring", count: 14, size: 3.5, fill: OXYGEN, box: [4, 4, 232, 30] },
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
    { kind: "path", d: "M94 83 L120 98 V128 L94 143 L68 128 V98 Z M146 83 L172 98 V128 L146 143 L120 128 V98 Z", fill: "color-mix(in srgb, var(--dye-madder) 25%, var(--raised))", width: 2 },
    { kind: "path", d: "M94 83 L120 98 L146 83 V51 L120 36 L94 51 Z", fill: "color-mix(in srgb, var(--atom-al) 30%, var(--raised))", width: 3 },
    { kind: "specks", mark: "dot", count: 1, size: 8, fill: OXYGEN, box: [146, 51, 0, 0] },
    { kind: "specks", mark: "dot", count: 1, size: 8, fill: OXYGEN, box: [94, 51, 0, 0] },
    { kind: "specks", mark: "dot", count: 1, size: 14, fill: ALUMINIUM, box: [120, 36, 0, 0] }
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
  "resist-mud-holds": [
    { kind: "fill", fill: BATH },
    { kind: "fibres", fill: DYED, rows: 2, box: [0, 84, 240, 52] },
    { kind: "fibres", fill: COTTON, rows: 2, box: [70, 84, 100, 52] },
    { kind: "path", d: "M62 84 C70 60 84 54 120 54 C156 54 170 60 178 84 Z", fill: MUD },
    { kind: "specks", mark: "dot", count: 30, size: 4, fill: INDIGO, box: [4, 6, 232, 40] },
    { kind: "arrows", lines: [[30, 46, 30, 78], [210, 46, 210, 78], [100, 28, 100, 48], [140, 28, 140, 48]] }
  ],
  "resist-mud-cracks": [
    { kind: "fill", fill: BATH },
    { kind: "fibres", fill: COTTON, rows: 2, box: [0, 84, 240, 52] },
    { kind: "fibres", fill: DYED, rows: 2, box: [68, 84, 18, 52] },
    { kind: "fibres", fill: DYED, rows: 2, box: [152, 84, 18, 52] },
    { kind: "path", d: "M0 84 V54 H72 L80 70 L74 84 Z M82 84 L88 70 L80 54 H156 L164 70 L158 84 Z M166 84 L172 70 L164 54 H240 V84 Z", fill: MUD },
    { kind: "specks", mark: "dot", count: 26, size: 4, fill: INDIGO, box: [4, 6, 232, 40] },
    { kind: "arrows", lines: [[76, 30, 77, 80], [160, 30, 161, 80]] }
  ],
  "resist-thread-binds": [
    { kind: "fill", fill: BATH },
    { kind: "path", d: "M0 116 C60 116 92 112 104 84 C96 58 92 34 120 26 C148 34 144 58 136 84 C148 112 180 116 240 116 V140 H0 Z", fill: DYED },
    { kind: "path", d: "M104 84 C96 58 92 34 120 26 C148 34 144 58 136 84 Z", fill: COTTON },
    { kind: "path", d: "M99 66 H141 M98 73 H142 M101 80 H139 M102 87 H138", stroke: GRIT, width: 5 },
    { kind: "specks", mark: "dot", count: 14, size: 4, fill: INDIGO, box: [6, 10, 76, 92] },
    { kind: "specks", mark: "dot", count: 14, size: 4, fill: INDIGO, box: [158, 10, 76, 92] }
  ],
  "rub-coarse": [
    { kind: "fill", fill: AIR },
    { kind: "path", d: "M0 92 L22 66 L38 108 L62 70 L84 116 L104 72 L130 112 L150 66 L176 108 L196 74 L218 112 L240 78 V160 H0 Z", fill: PIECE },
    { kind: "specks", mark: "grain", count: 5, size: 15, fill: GRIT, box: [20, 34, 200, 14], seed: 1 },
    { kind: "arrows", lines: [[60, 14, 180, 14]] }
  ],
  "rub-fine": [
    { kind: "fill", fill: AIR },
    { kind: "path", d: "M0 86 L12 78 L24 88 L38 78 L52 88 L66 79 L80 88 L94 78 L108 88 L122 79 L136 88 L150 78 L164 88 L178 79 L192 88 L206 78 L222 88 L240 80 V160 H0 Z", fill: PIECE },
    { kind: "specks", mark: "grain", count: 16, size: 5, fill: GRIT, box: [8, 58, 224, 12] },
    { kind: "arrows", lines: [[60, 28, 180, 28]] }
  ],
  "rub-bright": [
    { kind: "fill", fill: AIR },
    { kind: "path", d: "M0 84 H240 V160 H0 Z", fill: PIECE },
    { kind: "path", d: "M20 14 L80 84 M64 14 L124 84 M108 14 L168 84 M80 84 L140 14 M124 84 L184 14 M168 84 L228 14", stroke: LIGHT, width: 3.5 },
    { kind: "arrows", lines: [[128, 28, 140, 14], [172, 28, 184, 14], [216, 28, 228, 14]] }
  ],
  "cast-wax": [
    { kind: "fill", fill: AIR },
    { kind: "path", d: MOULD, fill: MUD },
    { kind: "path", d: VASE, fill: WAX },
    { kind: "path", d: VASE_CORE, fill: CLAY }
  ],
  "cast-empty": [
    { kind: "fill", fill: AIR },
    { kind: "path", d: MOULD, fill: MUD },
    { kind: "path", d: VASE, fill: AIR },
    { kind: "path", d: VASE_CORE, fill: CLAY },
    { kind: "specks", mark: "dot", count: 5, size: 3.5, fill: WAX, box: [110, 14, 20, 40] },
    { kind: "arrows", lines: [[120, 40, 120, 8]] }
  ],
  "cast-metal": [
    { kind: "fill", fill: AIR },
    { kind: "path", d: MOULD, fill: MUD },
    { kind: "path", d: VASE, fill: METAL },
    { kind: "path", d: VASE_CORE, fill: CLAY },
    { kind: "arrows", lines: [[120, 8, 120, 40]] }
  ],
  "air-dye-held": [
    { kind: "fill", fill: AIR },
    { kind: "fibres", fill: "color-mix(in srgb, var(--dye-indigo) 40%, var(--dye-cotton-bare))", rows: 3, box: [0, 38, 240, 84] },
    { kind: "specks", mark: "grain", count: 30, size: 5, fill: INDIGO, box: [4, 44, 232, 72] }
  ]
} as const satisfies Record<string, readonly SceneLayer[]>;

export type SceneName = keyof typeof SCENES;
