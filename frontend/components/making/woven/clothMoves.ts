import { eased, type WovenCloth } from "@/components/making/woven/clothRaster";
import { BLOCK_DEPTH } from "@/components/making/woven/printingBlock";

const LIFT = 0.12;
const LIFTED_GROWTH = 0.1;
const ARRIVES = 0.4;
const TURN_DEGREES = 38;
const TURN_SCALE = 0.13;
const VIEWING_WIDTHS = 2.4;

export type BlockPlace = { x: number; y: number; side: number; lift: number; shown: number };

export function blockAt(cloth: WovenCloth, size: number, share: number): BlockPlace {
  const prints = cloth.repeats * cloth.repeats;
  const at = share * prints;
  const along = Math.max(0, Math.min(prints - 1, at - 0.5));
  const print = Math.min(prints - 2, Math.floor(along));
  const moved = eased(along - print);
  const lift = Math.sin(Math.PI * (along - print));
  const scale = size / cloth.units;
  const cell = ((cloth.units - 2 * cloth.border) / cloth.repeats) * scale;
  const side = cell * (1 + LIFTED_GROWTH * lift);
  const between = (slotOf: (index: number) => number) => slotOf(print) + (slotOf(print + 1) - slotOf(print)) * moved;
  const spread = (side - cell) / 2;
  const x = cloth.border * scale + between((index) => index % cloth.repeats) * cell - spread;
  const down = cloth.border * scale + between((index) => Math.floor(index / cloth.repeats)) * cell;
  const y = Math.max(side * BLOCK_DEPTH, down - spread - lift * cell * LIFT);
  return { x, y, side, lift, shown: Math.max(0, Math.min(1, Math.min(at, prints - at) / ARRIVES)) };
}

export type Turned = { degrees: number; scale: number; width: number };

export function turnedCloth(share: number): Turned {
  const swing = Math.sin(2 * Math.PI * share);
  const degrees = TURN_DEGREES * swing;
  const scale = 1 - TURN_SCALE * Math.abs(swing);
  const angle = (degrees * Math.PI) / 180;
  const away = Math.sin(Math.abs(angle)) / 2 / VIEWING_WIDTHS;
  const half = Math.cos(angle) / 2;
  return { degrees, scale, width: scale * (half / (1 - away) + half / (1 + away)) };
}

export function turnedPose(share: number, shownWidth: number): string {
  const { degrees, scale } = turnedCloth(share);
  return `perspective(${Math.round(shownWidth * VIEWING_WIDTHS)}px) scale(${scale.toFixed(4)}) rotateY(${degrees.toFixed(2)}deg)`;
}
