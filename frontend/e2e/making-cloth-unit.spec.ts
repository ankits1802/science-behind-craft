import { expect, test } from "@playwright/test";

import { AJRAKH_CLOTH, CLOTH_PARTS, sampleCloth, shapePath } from "@/lib/makingAjrakhCloth";
import { paintCloth, rasterMaps, reachedShare, stampOrder, type PartColour } from "@/lib/makingClothRaster";
import { beatPosition, easedProgress, JUMP_BEATS, makingProgress, nearestBeat } from "@/lib/makingScroll";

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
    paintCloth(out, maps, { from: plain([200, 0, 0]), to: plain([0, 0, 200]), field: "rise", share });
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
  expect([nearestBeat(1.4, 4), nearestBeat(1.6, 4)]).toEqual([1, 2]);
});
