import { COMPARABLE, type Comparable } from "@/lib/scansComparables";

export type SizeBasis = "ESTIMATED" | "MEASURED";

export type ScanSize = {
  cm: number;
  rangeCm: readonly [number, number] | null;
  basis: SizeBasis;
  comparables: readonly Comparable[];
  reasoning: string;
};

function estimated(
  cm: number,
  rangeCm: readonly [number, number] | null,
  comparables: readonly Comparable[],
  reasoning: string
): ScanSize {
  return { cm, rangeCm, basis: "ESTIMATED", comparables, reasoning };
}

export const SCAN_SIZES: Record<string, ScanSize> = {
  "miniature-pottery": estimated(
    30,
    null,
    [COMPARABLE.potteryFrame],
    "The frame is square, five pots each way, and framed miniature pottery is sold about 12 inches across."
  ),
  "black-elephant": estimated(
    18,
    [15, 20],
    [COMPARABLE.ceramicElephant, COMPARABLE.terracottaHorse],
    "The museum horse is 18 cm high; the elephant listing gives 6 to 8 inches without naming a side, read as height."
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
    "The tiles are sold 10 or 15 cm square; we take the middle of the two."
  ),
  "blossom-bowl": estimated(
    20,
    [15, 25],
    [COMPARABLE.blueWallPiece, COMPARABLE.tileSizes],
    "A painted oval dish lies between a 6 inch tile and a 10 inch wall piece."
  ),
  "bamboo-sentinel": estimated(
    56,
    null,
    [COMPARABLE.bambooLamp],
    "Two poles with a hanging pierced shade match the proportions of a bamboo table lamp of 56 cm."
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
    10,
    [9, 11],
    [COMPARABLE.dollSmall, COMPARABLE.dollStanding],
    "Standing clay figures are 13 to 16 cm; a woman seated on her board is about two thirds of that."
  ),
  "festival-dancers": estimated(
    18,
    [16, 19],
    [COMPARABLE.dollSet, COMPARABLE.dollBreadSeller],
    "Standing clay figures are about 17 cm, and the pots on her head add a little."
  ),
  "harvest-guardian": estimated(
    10,
    [9, 11],
    [COMPARABLE.dollSmall, COMPARABLE.dollStanding],
    "Standing clay figures are 13 to 16 cm; a seated figure on its board is about two thirds of that."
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
    null,
    [COMPARABLE.terracottaGanapati],
    "One comparable: a terracotta Ganapati of 10 cm in the V&A, made in London. Nothing closer was found."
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
    null,
    [COMPARABLE.lippanRound],
    "Wall pieces of mud and mirror work are commonly about 12 inches."
  ),
  "sunset-shores": estimated(
    30,
    null,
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
    null,
    [COMPARABLE.longpiKettle],
    "The scan's own page gives no size. A Longpi kettle is listed as 22 × 19 × 16 cm; we read 22 as its height with the handle."
  )
};

export type MeasuredSide = "tall" | "long" | "across";

export function shortSize(size: ScanSize, side: MeasuredSide): string {
  const about = size.basis === "MEASURED" ? "" : "about ";
  return `${about}${size.cm} cm ${side}`;
}

export function sizeSentence(size: ScanSize | undefined, side: MeasuredSide): string {
  if (!size) return "Size not known";
  if (size.basis === "MEASURED") return `${size.cm} cm ${side}, measured`;
  const range = size.rangeCm ? ` (${size.rangeCm[0]} to ${size.rangeCm[1]})` : "";
  return `About ${size.cm} cm ${side}${range}, our estimate`;
}
