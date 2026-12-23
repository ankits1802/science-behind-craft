import type { SceneLayer } from "@/lib/scienceScenes";

const AIR = "var(--raised)";
const WATER = "color-mix(in srgb, var(--dye-cobalt) 60%, var(--dye-quartz-white))";
const STONE = "var(--plate-stone)";
const HARD = "var(--dye-kesari)";
const QUARTZ = "var(--dye-quartz-white)";
const CHALCEDONY = "color-mix(in srgb, var(--dye-cobalt) 35%, var(--dye-quartz-white))";
const CLAY = "var(--dye-red-ochre)";
const DAMP_CLAY = "color-mix(in srgb, var(--dye-cobalt) 12%, var(--dye-cloth))";
const DRY_CLAY = "color-mix(in srgb, var(--dye-red-ochre) 16%, var(--dye-cloth))";
const LIGNIN = "var(--dye-turmeric)";
const WARMED = "color-mix(in srgb, var(--dye-kesari) 22%, var(--raised))";
const LAC = "var(--dye-madder)";
const HOT_GLASS = "var(--dye-kesari)";
const COLD_GLASS = "color-mix(in srgb, var(--dye-cobalt) 28%, var(--dye-quartz-white))";
const FLAME = "var(--dye-kesari)";
const LAMP = "var(--plate-metal)";
const WOOD = "var(--plate-wood)";
const WOOD_LINE = "color-mix(in srgb, var(--plate-wood) 55%, black)";
const BAMBOO = "color-mix(in srgb, var(--dye-turmeric) 38%, var(--dye-cloth))";
const GREEN_BAMBOO = "color-mix(in srgb, var(--dye-leuco) 45%, var(--dye-cloth))";
const COPPER = "var(--atom-cu)";
const ZINC = "var(--atom-zn)";
const TIN = "color-mix(in srgb, var(--atom-sn) 30%, var(--dye-quartz-white))";
const INK = "var(--ink-1)";

const ENDGRAIN = "M120 26 C152 26 174 50 174 80 C174 110 152 134 120 134 C88 134 66 110 66 80 C66 50 88 26 120 26 Z";
const LAMP_BODY = "M66 152 L72 130 H92 L98 152 Z";
const LAMP_FLAME = "M82 128 C70 114 80 104 84 90 C92 104 96 116 82 128 Z";

function rounds(centres: readonly (readonly [number, number])[], radius: number): string {
  return centres.map(([x, y]) => `M${x - radius} ${y} a${radius} ${radius} 0 1 0 ${radius * 2} 0 a${radius} ${radius} 0 1 0 ${-radius * 2} 0 Z`).join(" ");
}

export const WORKED_SCENES = {
  "hard-cuts": [
    { kind: "fill", fill: AIR },
    { kind: "path", d: "M0 78 H96 L120 118 L144 78 H240 V160 H0 Z", fill: STONE },
    { kind: "path", d: "M98 14 H142 L142 60 L120 112 L98 60 Z", fill: HARD },
    { kind: "specks", mark: "grain", count: 9, size: 4, fill: STONE, box: [148, 48, 62, 26] },
    { kind: "arrows", lines: [[164, 30, 206, 30]] }
  ],
  "hard-slides": [
    { kind: "fill", fill: AIR },
    { kind: "path", d: "M0 90 H110 L120 95 L130 90 H240 V160 H0 Z", fill: STONE },
    { kind: "path", d: "M98 14 H142 V66 L128 90 H112 L98 66 Z", fill: "color-mix(in srgb, var(--dye-kesari) 45%, var(--plate-stone))" },
    { kind: "specks", mark: "dot", count: 3, size: 2.2, fill: STONE, box: [146, 74, 34, 12] },
    { kind: "arrows", lines: [[164, 30, 206, 30]] }
  ],
  "hard-fibres": [
    { kind: "fill", fill: QUARTZ },
    ...[14, 46, 78, 110, 142].flatMap((top): SceneLayer[] => [
      { kind: "path", d: `M0 ${top} q30 -26 60 0 t60 0 t60 0 t60 0`, stroke: INK, width: 9 },
      { kind: "path", d: `M0 ${top} q30 -26 60 0 t60 0 t60 0 t60 0`, stroke: CHALCEDONY, width: 7 },
      { kind: "path", d: `M0 ${top} q30 26 60 0 t60 0 t60 0 t60 0`, stroke: INK, width: 9 },
      { kind: "path", d: `M0 ${top} q30 26 60 0 t60 0 t60 0 t60 0`, stroke: QUARTZ, width: 7 }
    ])
  ],
  "clay-wet": [
    { kind: "fill", fill: DAMP_CLAY },
    { kind: "specks", mark: "ring", count: 40, size: 3, fill: WATER, seed: 3 },
    { kind: "specks", mark: "plate", count: 18, size: 11, fill: CLAY, level: true },
    { kind: "arrows", lines: [[60, 14, 104, 14], [180, 146, 136, 146]] }
  ],
  "clay-steam": [
    { kind: "fill", fill: AIR },
    { kind: "fill", fill: DRY_CLAY, box: [0, 52, 240, 108] },
    { kind: "path", d: "M0 52 H240" },
    { kind: "specks", mark: "ring", count: 8, size: 3, fill: WATER, box: [10, 62, 220, 90], seed: 3 },
    { kind: "specks", mark: "plate", count: 18, size: 10, fill: CLAY, box: [14, 62, 212, 90], level: true },
    { kind: "specks", mark: "ring", count: 10, size: 3, fill: WATER, box: [10, 4, 220, 12] },
    { kind: "arrows", lines: [[50, 48, 50, 24], [120, 48, 120, 24], [190, 48, 190, 24]] }
  ],
  "clay-fired": [
    { kind: "fill", fill: "color-mix(in srgb, var(--dye-red-ochre) 38%, var(--dye-cloth))" },
    { kind: "specks", mark: "plate", count: 18, size: 11, fill: CLAY, level: true },
    { kind: "specks", mark: "needle", count: 18, size: 1.7, fill: QUARTZ },
    { kind: "specks", mark: "ring", count: 9, size: 3, fill: WATER, seed: 3 },
    { kind: "specks", mark: "grain", count: 4, size: 8, fill: QUARTZ, seed: 5 }
  ],
  "soft-glass-bonds": [
    { kind: "fill", fill: AIR },
    { kind: "fill", fill: WARMED, box: [120, 0, 120, 160] },
    { kind: "path", d: "M120 0 V160", dash: "4 4" },
    { kind: "path", d: "M20 26 L58 18 L98 30 L90 70 L52 58 L14 66 Z M58 18 L52 58 L62 98 L24 104 L14 66 M90 70 L102 108 L62 98 L56 136 L16 140 L24 104 M56 136 L94 144 L102 108", stroke: INK, width: 2.4 },
    { kind: "path", d: "M146 24 L180 16 M212 76 L222 34 M178 60 L136 70 M150 102 L138 142 M184 104 L226 112 M176 138 L216 146", stroke: INK, width: 2.4 },
    { kind: "path", d: "M180 16 L222 34 M146 24 L136 70 M180 16 L178 60 L212 76 L226 112 M136 70 L150 102 L184 104 L178 60 M184 104 L176 138 L138 142 M226 112 L216 146", stroke: INK, width: 1.2, dash: "2 6" },
    { kind: "path", d: rounds([[20, 26], [58, 18], [98, 30], [14, 66], [52, 58], [90, 70], [24, 104], [62, 98], [102, 108], [16, 140], [56, 136], [94, 144]], 8), fill: QUARTZ },
    { kind: "path", d: rounds([[146, 24], [180, 16], [222, 34], [136, 70], [178, 60], [212, 76], [150, 102], [184, 104], [226, 112], [138, 142], [176, 138], [216, 146]], 8), fill: QUARTZ }
  ],
  "soft-lac-flows": [
    { kind: "fill", fill: AIR },
    { kind: "fill", fill: WARMED, box: [120, 0, 120, 160] },
    { kind: "path", d: "M120 0 V160", dash: "4 4" },
    { kind: "path", d: "M0 132 H240" },
    { kind: "path", d: "M20 132 L16 66 L40 40 L56 72 L48 100 L58 132 Z M62 38 L96 54 L104 132 H66 L56 100 L64 72 L48 40 Z", fill: LAC },
    { kind: "path", d: "M134 132 C132 116 146 108 158 104 C166 78 178 60 190 60 C202 60 206 82 212 104 C224 110 232 118 230 132 Z", fill: LAC },
    { kind: "arrows", lines: [[164, 118, 146, 124], [202, 118, 220, 124]] }
  ],
  "soft-lignin-flows": [
    { kind: "fill", fill: AIR },
    { kind: "fill", fill: WARMED, box: [120, 0, 120, 160] },
    { kind: "path", d: "M120 0 V160", dash: "4 4" },
    { kind: "path", d: "M38 12 H82 V148 H38 Z", fill: WOOD },
    { kind: "path", d: "M52 12 V148 M67 12 V148", stroke: WOOD_LINE },
    { kind: "specks", mark: "dot", count: 16, size: 3.6, fill: LIGNIN, box: [42, 18, 36, 124] },
    { kind: "path", d: "M134 148 V84 C134 40 162 16 228 16 V60 C190 60 178 68 178 92 V148 Z", fill: WOOD },
    { kind: "path", d: "M149 148 V87 C149 52 172 31 228 31 M164 148 V90 C164 60 182 46 228 46", stroke: WOOD_LINE },
    { kind: "specks", mark: "dot", count: 8, size: 3.6, fill: LIGNIN, box: [138, 86, 36, 58] },
    { kind: "specks", mark: "dot", count: 4, size: 3.6, fill: LIGNIN, box: [152, 40, 30, 34], seed: 2 },
    { kind: "specks", mark: "dot", count: 5, size: 3.6, fill: LIGNIN, box: [186, 22, 38, 32], seed: 1 },
    { kind: "arrows", lines: [[196, 96, 214, 72]] }
  ],
  "soft-lac-stick": [
    { kind: "fill", fill: AIR },
    { kind: "path", d: "M0 74 H240 V134 H0 Z", fill: WOOD },
    { kind: "path", d: "M0 92 H240 M0 114 H240", stroke: WOOD_LINE },
    { kind: "path", d: "M104 10 H136 V74 H104 Z", fill: LAC },
    { kind: "arrows", lines: [[88, 20, 88, 60], [82, 148, 158, 148]] }
  ],
  "soft-lac-spread": [
    { kind: "fill", fill: AIR },
    { kind: "path", d: "M0 74 H240 V134 H0 Z", fill: WOOD },
    { kind: "path", d: "M0 92 H240 M0 114 H240", stroke: WOOD_LINE },
    { kind: "path", d: "M76 70 H176 V138 H76 Z", fill: LAC },
    { kind: "path", d: "M150 24 H176 V62 C176 72 150 72 150 62 Z", fill: LAC },
    { kind: "arrows", lines: [[140, 40, 100, 40], [82, 150, 158, 150]] }
  ],
  "soft-bamboo-straight": [
    { kind: "fill", fill: AIR },
    { kind: "path", d: "M116 0 H142 V160 H116 Z", fill: BAMBOO },
    { kind: "path", d: "M112 44 H146 M112 112 H146", width: 3 },
    { kind: "path", d: LAMP_BODY, fill: LAMP },
    { kind: "path", d: LAMP_FLAME, fill: FLAME }
  ],
  "soft-bamboo-bent": [
    { kind: "fill", fill: AIR },
    { kind: "path", d: "M128 160 V104 C128 52 150 36 240 36", stroke: INK, width: 28 },
    { kind: "path", d: "M128 160 V104 C128 52 150 36 240 36", stroke: BAMBOO, width: 25.5 },
    { kind: "path", d: "M111 124 H145", width: 3 },
    { kind: "path", d: LAMP_BODY, fill: LAMP },
    { kind: "path", d: LAMP_FLAME, fill: FLAME },
    { kind: "arrows", lines: [[96, 60, 118, 28]] }
  ],
  "soft-glass-stiff": [
    { kind: "fill", fill: AIR },
    { kind: "path", d: "M115 0 H125 V48 H115 Z", fill: LAMP },
    { kind: "path", d: "M88 48 H152 V136 H88 Z", fill: COLD_GLASS }
  ],
  "soft-glass-drawn": [
    { kind: "fill", fill: AIR },
    { kind: "path", d: "M115 0 H125 V30 H115 Z", fill: LAMP },
    { kind: "path", d: "M92 30 H148 C156 62 132 74 130 104 V160 H110 V104 C108 74 84 62 92 30 Z", fill: HOT_GLASS },
    { kind: "arrows", lines: [[154, 96, 154, 140]] }
  ],
  "alloy-dissolved": [
    { kind: "fill", fill: AIR },
    { kind: "atoms", rows: ["zzzzzzz", "zzzzzz", "zzzczzz", "zzzzzz", "zzzzzzz"], size: 13, fills: { z: ZINC, c: COPPER } }
  ],
  "alloy-compound": [
    { kind: "fill", fill: AIR },
    { kind: "atoms", rows: ["zczzczz", "zzczzc", "czzczzc", "zczzcz", "zzczzcz"], size: 13, fills: { z: ZINC, c: COPPER } }
  ],
  "alloy-delta": [
    { kind: "fill", fill: AIR },
    { kind: "atoms", rows: ["ccctccc", "ctcccc", "cccctcc", "cctccc", "ctcccct"], size: 13, fills: { c: COPPER, t: TIN } }
  ],
  "alloy-copper-and-tin": [
    { kind: "fill", fill: AIR },
    { kind: "path", d: "M72 116 L160 104 L168 128 L80 140 Z", fill: COPPER },
    { kind: "path", d: "M76 88 L164 92 L162 114 L74 110 Z", fill: COPPER },
    { kind: "path", d: "M86 34 L112 26 L120 48 L108 70 L82 62 Z", fill: TIN },
    { kind: "path", d: "M126 40 L150 30 L164 50 L152 72 L130 68 Z", fill: TIN }
  ],
  "alloy-zinc-and-copper": [
    { kind: "fill", fill: AIR },
    { kind: "atoms", rows: ["zzz", "zzzz", "zzz", "zcz", "zzzz"], size: 13, fills: { z: ZINC, c: COPPER } }
  ],
  "wood-along": [
    { kind: "fibres", fill: WOOD, rows: 5 },
    { kind: "specks", mark: "ring", count: 24, size: 3.5, fill: WATER, box: [40, 8, 160, 144] },
    { kind: "arrows", lines: [[90, 80, 14, 80], [150, 80, 226, 80], [120, 66, 120, 48], [120, 94, 120, 112]] }
  ],
  "wood-ends": [
    { kind: "fill", fill: AIR },
    { kind: "path", d: "M20 30 H220 V130 H20 Z", fill: WOOD },
    { kind: "path", d: "M20 54 H220 M20 80 H220 M20 106 H220", stroke: WOOD_LINE },
    { kind: "path", d: "M20 48 L62 54 L20 58 Z M20 88 L76 94 L20 100 Z M220 62 L170 68 L220 74 Z M220 108 L184 112 L220 117 Z", fill: AIR },
    { kind: "specks", mark: "ring", count: 12, size: 3.5, fill: WATER, box: [84, 38, 74, 84] }
  ],
  "wood-shrinks": [
    { kind: "fill", fill: AIR },
    { kind: "path", d: ENDGRAIN, dash: "4 4" },
    { kind: "path", d: "M120 36 C146 36 164 56 164 80 C164 104 146 124 120 124 C94 124 76 104 76 80 C76 56 94 36 120 36 Z", fill: WOOD },
    { kind: "path", d: "M120 54 C136 54 146 66 146 80 C146 94 136 106 120 106 C104 106 94 94 94 80 C94 66 104 54 120 54 Z", stroke: WOOD_LINE },
    { kind: "path", d: "M116 36 L120 80 L125 36 Z M76 90 L104 86 L79 98 Z M158 106 L136 90 L152 113 Z", fill: AIR },
    { kind: "arrows", lines: [[190, 80, 168, 80], [50, 80, 72, 80]] }
  ],
  "ringal-dry": [
    { kind: "fill", fill: AIR },
    ...[74, 100, 126, 152].map((left): SceneLayer => ({ kind: "path", d: `M${left} 14 H${left + 14} V146 H${left} Z`, fill: BAMBOO }))
  ],
  "ringal-woven": [
    { kind: "fill", fill: AIR },
    ...[62, 90, 118, 146].map((left): SceneLayer => ({ kind: "path", d: `M${left} 0 H${left + 22} V160 H${left} Z`, fill: BAMBOO })),
    ...[10, 38, 66, 94, 122].flatMap((top, row): SceneLayer[] => (row % 2 ? [62, 118] : [90, 146]).map((left) => ({ kind: "path", d: `M${left - 4} ${top} H${left + 26} V${top + 22} H${left - 4} Z`, fill: GREEN_BAMBOO })))
  ]
} as const satisfies Record<string, readonly SceneLayer[]>;
