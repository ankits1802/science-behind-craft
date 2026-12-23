import { expect, test } from "@playwright/test";

import { AJRAKH_CLOTH, CLOTH_PARTS, sampleCloth, shapePath } from "@/components/making/ajrakh/cloth";
import { paintCloth, rasterMaps, reachedShare, stampOrder, type PartColour } from "@/components/making/woven/clothRaster";
import { blockAt, turnedCloth } from "@/components/making/woven/clothMoves";
import { BLOCK_DEPTH, blockPixels } from "@/components/making/woven/printingBlock";
import { beatPosition, isBetween, OPENING_MS, openingProgress, easedProgress, JUMP_BEATS, makingProgress, reachedBeat } from "@/lib/makingScroll";

const partAt = (u: number, v: number) => CLOTH_PARTS[sampleCloth(u, v).part];

test("the drawn cloth holds its motif where the approved page's cell puts it", () => {
  expect(partAt(80, 80)).toBe("red");
  expect(partAt(80, 72)).toBe("black");
  expect(partAt(80, 61)).toBe("red");
  expect(partAt(80, 51)).toBe("white");
  expect(partAt(80, 44)).toBe("ground");
  expect(partAt(180, 180)).toBe("red");
  expect(partAt(130, 140)).toBe("black");
});

test("the cloth is the same from every side", () => {
  for (const [u, v] of [[41, 77], [12, 100], [93, 151], [5, 9]]) {
    expect(partAt(360 - u, v)).toBe(partAt(u, v));
    expect(partAt(v, u)).toBe(partAt(u, v));
  }
});

test("a star's outline is the approved page's path", () => {
  expect(shapePath({ form: "star", x: 50, y: 50, r: 20.5, part: "red", line: 0 })).toBe(
    "M50 21.01L58.49 29.5L70.5 29.5L70.5 41.51L78.99 50L70.5 58.49L70.5 70.5L58.49 70.5L50 78.99L41.51 70.5L29.5 70.5L29.5 58.49L21.01 50L29.5 41.51L29.5 29.5L41.51 29.5Z"
  );
  expect(shapePath({ form: "lozenge", x: 10, y: 10, r: 4, part: "red", line: 0 })).toBe("M10 6L14 10L10 14L6 10Z");
});

test("a colour arrives from nothing to whole, and the block prints row by row", () => {
  expect([reachedShare(0, 0), reachedShare(1, 1), reachedShare(0.9, 0.1)]).toEqual([0, 1, 0]);
  expect([stampOrder(AJRAKH_CLOTH, 5, 5), stampOrder(AJRAKH_CLOTH, 180, 40), stampOrder(AJRAKH_CLOTH, 355, 355)]).toEqual([0, 1, 8]);
});

test("the painted cloth is the first colour before, the second after, and each at its own end on the way", () => {
  const maps = rasterMaps(AJRAKH_CLOTH, 60);
  const plain = (rgb: [number, number, number]): PartColour[] => CLOTH_PARTS.map(() => ({ rgb, raised: false }));
  const redIsMore = (share: number, at: number) => {
    const out = new Uint8ClampedArray(60 * 60 * 4);
    paintCloth(out, maps, { from: plain([200, 0, 0]), to: plain([0, 0, 200]), spread: { field: "rise" }, share });
    return out[at * 4] > out[at * 4 + 2];
  };
  const top = 60 * 6 + 30;
  const bottom = 60 * 53 + 30;
  expect([redIsMore(0, top), redIsMore(0, bottom)]).toEqual([true, true]);
  expect([redIsMore(0.5, top), redIsMore(0.5, bottom)]).toEqual([true, false]);
  expect([redIsMore(1, top), redIsMore(1, bottom)]).toEqual([false, false]);
});

test("progress reaches a stage exactly when its heading reaches the reading line, never before the stage above has", () => {
  expect(makingProgress([0, 800, 1600], 0, 500)).toBe(0);
  expect(makingProgress([-800, 0, 800], 0, 500)).toBe(1);
  expect(makingProgress([-550, 250, 1050], 0, 500)).toBe(0.5);
  expect(makingProgress([-1600, -800, 0], 0, 500)).toBe(2);
  expect(makingProgress([0, 100, 200], 0, 500)).toBe(0);
});

test("the cloth follows the scroll smoothly and lands at once on a far stage", () => {
  const near = easedProgress(1, 1.5, 16);
  expect(near).toBeGreaterThan(1);
  expect(near).toBeLessThan(1.5);
  expect(easedProgress(1, 1 + JUMP_BEATS + 0.1, 16)).toBe(1 + JUMP_BEATS + 0.1);
  expect(beatPosition(1.25, 4)).toEqual({ from: 1, to: 2, share: 0.25 });
  expect(beatPosition(9, 4)).toEqual({ from: 3, to: 3, share: 0 });
  expect([reachedBeat(1.4, 4), reachedBeat(1.99, 4), reachedBeat(2, 4), reachedBeat(9, 4)]).toEqual([1, 1, 2, 3]);
});

test("the finished cloth unmakes evenly, the red first and the white outlines last", () => {
  const maps = rasterMaps(AJRAKH_CLOTH, 60);
  const plain = (value: number): PartColour[] => CLOTH_PARTS.map(() => ({ rgb: [value, value, value], raised: false }));
  const seen = (part: (typeof CLOTH_PARTS)[number], share: number) => {
    const out = new Uint8ClampedArray(60 * 60 * 4);
    paintCloth(out, { ...maps, shade: maps.shade.map(() => 200) }, { from: plain(0), to: plain(200), spread: { fades: AJRAKH_CLOTH.fades }, share });
    return [...new Set(Array.from(maps.part).flatMap((held, at) => (CLOTH_PARTS[held] === part ? [out[at * 4]] : [])))];
  };
  expect(seen("red", 0.45)).toEqual([200]);
  expect(seen("ground", 0.45)).toHaveLength(1);
  expect(seen("ground", 0.45)[0]).toBeGreaterThan(0);
  expect(seen("ground", 0.45)[0]).toBeLessThan(200);
  expect(seen("black", 0.45)).toEqual([0]);
  expect([seen("white", 0.7), seen("white", 1)]).toEqual([[0], [200]]);
});

test("the opening takes the cloth apart once and brings it back whole within five seconds", () => {
  expect(OPENING_MS).toBeLessThanOrEqual(5000);
  expect([openingProgress(0), openingProgress(2600), openingProgress(OPENING_MS)]).toEqual([0, 1, 0]);
  expect([isBetween(3), isBetween(3.5)]).toEqual([false, true]);
});

const STEPS_BETWEEN = Array.from({ length: 101 }, (_, index) => index / 100);

test("the turned cloth never narrows below three fifths, and lies flat at both ends", () => {
  expect(Math.min(...STEPS_BETWEEN.map((share) => turnedCloth(share).width))).toBeGreaterThan(0.6);
  expect([turnedCloth(0).width, turnedCloth(1).width].map((width) => Number(width.toFixed(6)))).toEqual([1, 1]);
});

test("the printing block visits each repeat in turn, rests on it and stays on the cloth", () => {
  const places = STEPS_BETWEEN.map((share) => blockAt(AJRAKH_CLOTH, 360, share));
  expect(places.filter(({ x, y, side }) => x < 0 || y - side * BLOCK_DEPTH < -0.001 || x + side > 360 || y + side > 360)).toEqual([]);
  const pressed = [0, 4, 8].map((print) => blockAt(AJRAKH_CLOTH, 360, (print + 0.5) / 9)).map(({ x, y, lift }) => [x, y, lift].map((value) => Math.round(value)));
  expect(pressed).toEqual([[30, 30, 0], [130, 130, 0], [230, 230, 0]]);
  const { width, height, data } = blockPixels(40, [176, 138, 95]);
  expect([width, height, data.length]).toEqual([40, 52, 40 * 52 * 4]);
});
