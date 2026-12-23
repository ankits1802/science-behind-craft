import { COMPARABLE, type Comparable } from "@/lib/scansComparables";

export type SizeBasis = "ESTIMATED" | "MEASURED";

export type ScanSize = {
  heightCm: number;
  rangeCm: readonly [number, number];
  basis: SizeBasis;
  comparables: readonly Comparable[];
  reasoning: string;
};

function estimated(
  heightCm: number,
  rangeCm: readonly [number, number],
  comparables: readonly Comparable[],
  reasoning: string
): ScanSize {
  return { heightCm, rangeCm, basis: "ESTIMATED", comparables, reasoning };
}

export const SCAN_SIZES: Record<string, ScanSize> = {
  "miniature-pottery": estimated(
    30,
    [28, 32],
    [COMPARABLE.potteryFrame],
    "The frame is square, five pots each way, and framed miniature pottery is sold about 12 inches across."
  ),
  "black-elephant": estimated(
    18,
    [15, 20],
    [COMPARABLE.ceramicElephant, COMPARABLE.terracottaHorse],
    "Tabletop animals of fired clay and ceramic stand 15 to 20 cm."
  ),
  "black-ganesha-statue": estimated(
    18,
    [15, 20],
    [COMPARABLE.woodenGanesha6, COMPARABLE.woodenGanesha8],
    "A tabletop Ganesha of this squat shape is commonly 6 to 8 inches."
  ),
  "hand-of-blue-blossoms": estimated(
    20,
    [15, 25],
    [COMPARABLE.tileSizes, COMPARABLE.blueWallPiece],
    "A wall hand is taller than a 6 inch tile and shorter than a 10 inch wall piece."
  ),
  "blue-floral-tile": estimated(
    13,
    [10, 15],
    [COMPARABLE.tileSizes],
    "The usual painted tiles are 4 and 6 inches, so we take the middle."
  ),
  "blossom-bowl": estimated(
    20,
    [15, 25],
    [COMPARABLE.blueWallPiece, COMPARABLE.tileSizes],
    "A painted oval dish lies between a 6 inch tile and a 10 inch wall piece."
  ),
  "bamboo-frame-on-table": estimated(
    45,
    [35, 55],
    [COMPARABLE.assamStool],
    "Its four legs and open top are built like a low bamboo stool."
  ),
  "bamboo-sentinel": estimated(
    48,
    [40, 56],
    [COMPARABLE.bambooLamp],
    "Its proportions match a 56 cm bamboo table lamp; it may well be smaller, so we take the middle."
  ),
  "bamboo-stand": estimated(
    38,
    [20, 56],
    [COMPARABLE.bambooHolder, COMPARABLE.bambooLamp],
    "Between an upright bamboo holder and a bamboo table lamp, the middle of a wide range."
  ),
  "wooden-spoon": estimated(
    35,
    [31, 38],
    [COMPARABLE.pearSpoon, COMPARABLE.servingSpoon],
    "A long handled spoon runs 31 to 38 cm."
  ),
  "the-basket-weaver": estimated(
    11,
    [9, 13],
    [COMPARABLE.dollSmall, COMPARABLE.dollStanding],
    "Standing clay figures are 13 to 17 cm; a woman seated on her board is about two thirds of that."
  ),
  "festival-dancers": estimated(
    18,
    [16, 19],
    [COMPARABLE.dollSet, COMPARABLE.dollBreadSeller],
    "Standing clay figures are about 17 cm, and the pots on her head add a little."
  ),
  "harvest-guardian": estimated(
    12,
    [10, 14],
    [COMPARABLE.dollSmall, COMPARABLE.dollStanding],
    "A seated figure on its board is about two thirds of a standing clay figure."
  ),
  "silent-sentinel": estimated(
    22,
    [17, 27],
    [COMPARABLE.kothokoliHorses, COMPARABLE.dollBreadSeller],
    "A burnished terracotta figure made for display stands between 17 and 27 cm."
  ),
  "mud-ganesha": estimated(
    15,
    [10, 20],
    [COMPARABLE.terracottaGanapati, COMPARABLE.woodenGanesha8],
    "A beaded terracotta Ganesha for a shelf lies between 10 and 20 cm."
  ),
  "twin-clay-ganeshas": estimated(
    10,
    [8, 12],
    [COMPARABLE.terracottaGanapati],
    "Small hand pinched idols are about 10 cm."
  ),
  "horse-figurine": estimated(
    23,
    [18, 27],
    [COMPARABLE.terracottaHorse, COMPARABLE.kothokoliHorses],
    "Long necked terracotta horses are made from 18 to 27 cm."
  ),
  "bankura-horse": estimated(
    23,
    [18, 27],
    [COMPARABLE.kothokoliHorses, COMPARABLE.terracottaHorse],
    "Long necked terracotta horses are sold from 18 to 27 cm, so we take the middle."
  ),
  "peacock-shubh-labh": estimated(
    30,
    [28, 32],
    [COMPARABLE.lippanRound],
    "Wall pieces of mud and mirror work are commonly about 12 inches."
  ),
  "sunset-shores": estimated(
    30,
    [28, 32],
    [COMPARABLE.lippanRound],
    "A round plaque of this work is commonly 12 inches across."
  ),
  ganesha: estimated(
    23,
    [20, 25],
    [COMPARABLE.woodenGanesha8, COMPARABLE.woodenGanesha10],
    "Carved Ganesha pieces for the home are mostly 8 to 10 inches."
  ),
  "ganesha-statue": estimated(
    20,
    [15, 25],
    [COMPARABLE.woodenGanesha6, COMPARABLE.woodenGanesha10],
    "A small seated four armed Ganesha lies between 6 and 10 inches."
  ),
  "sf-longpi-teapot": estimated(
    22,
    [20, 24],
    [COMPARABLE.longpiKettle],
    "The scan's own page gives no size; a Longpi kettle with a cane handle is listed at 22 cm."
  )
};

export function sizeSentence(size: ScanSize): string {
  return size.basis === "MEASURED"
    ? `${size.heightCm} cm tall, measured`
    : `About ${size.heightCm} cm tall, our estimate`;
}
