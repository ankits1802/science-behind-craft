export const FIELDS = ["rise", "fall", "stamp", "soak"] as const;
export type ClothField = (typeof FIELDS)[number];
export type ClothSample = { part: number; depth: number };
export type FadeWindow = readonly [number, number];
export type WovenCloth = { units: number; border: number; repeats: number; sample: (u: number, v: number) => ClothSample; fades: readonly FadeWindow[] };
export type Rgb = readonly [number, number, number];
export type PartColour = { rgb: Rgb; raised: boolean };
export type RasterMaps = {
  size: number;
  part: Uint8Array;
  relief: Int8Array;
  shade: Uint8Array;
  alpha: Uint8Array;
  fields: Readonly<Record<ClothField, Uint8Array>>;
};
export type Spread = { field: ClothField } | { fades: readonly FadeWindow[] };
export type RasterFrame = { from: readonly PartColour[]; to: readonly PartColour[]; spread: Spread; share: number };

const LEVELS = 256;
const FULL_SHADE = 200;
const THREADS = 230;
const FRINGE = 0.014;
const RELIEF_GAIN = 58;
const RELIEF_DEPTH = 1.1;
const DAMPNESS: Readonly<Record<ClothField, number>> = { rise: 0.64, fall: 0.64, stamp: 0.64, soak: 0 };
const FRONTS: Readonly<Record<ClothField, number>> = { rise: 0.12, fall: 0.12, soak: 0.7, stamp: 0.02 };

export function hashed(x: number, y: number): number {
  let value = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  value = Math.imul(value ^ (value >>> 13), 1274126177);
  return ((value ^ (value >>> 16)) >>> 0) / 4294967296;
}

export const eased = (t: number): number => t * t * (3 - 2 * t);

export function smoothNoise(x: number, y: number): number {
  const cellX = Math.floor(x);
  const cellY = Math.floor(y);
  const acrossShare = eased(x - cellX);
  const downShare = eased(y - cellY);
  const top = hashed(cellX, cellY) * (1 - acrossShare) + hashed(cellX + 1, cellY) * acrossShare;
  const bottom = hashed(cellX, cellY + 1) * (1 - acrossShare) + hashed(cellX + 1, cellY + 1) * acrossShare;
  return top * (1 - downShare) + bottom * downShare;
}

const level = (value: number): number => Math.max(0, Math.min(LEVELS - 1, Math.round(value * (LEVELS - 1))));

export function stampOrder(cloth: WovenCloth, u: number, v: number): number {
  const cell = (cloth.units - 2 * cloth.border) / cloth.repeats;
  const slot = (at: number) => Math.min(cloth.repeats - 1, Math.max(0, Math.floor((at - cloth.border) / cell)));
  return slot(v) * cloth.repeats + slot(u);
}

type Place = { x: number; y: number; u: number; v: number; warp: number; weft: number };

function fieldLevels(cloth: WovenCloth, place: Place): Record<ClothField, number> {
  const down = place.v / cloth.units;
  const broad = smoothNoise(place.u / 46, place.v / 46);
  const fine = smoothNoise(place.u / 7, place.v / 7);
  const wick = hashed(place.warp, 7);
  const prints = cloth.repeats * cloth.repeats;
  return {
    rise: level((1 - down) * 0.86 + broad * 0.08 + wick * 0.06),
    fall: level(down * 0.74 + broad * 0.17 + fine * 0.05 + wick * 0.04),
    stamp: level((stampOrder(cloth, place.u, place.v) + 0.5 + fine * 0.12) / prints),
    soak: level(broad * 0.72 + fine * 0.2 + hashed(place.warp, place.weft) * 0.08)
  };
}

function threadShade(place: Place, pitch: number): number {
  const warpOver = (place.warp + place.weft) % 2 === 0;
  const along = warpOver ? place.x : place.y;
  const across = ((along % pitch) + 0.5) / pitch;
  const round = 1 - (2 * across - 1) ** 2;
  const slub = (hashed(warpOver ? place.warp : place.weft, warpOver ? 3 : 5) - 0.5) * 0.09;
  return 0.8 + round * 0.24 + slub + (warpOver ? 0.02 : -0.02);
}

function foldShade(cloth: WovenCloth, place: Place): number {
  const across = place.u / cloth.units;
  const down = place.v / cloth.units;
  return 1 + 0.055 * Math.sin(across * 9.5 + down * 2.2 + 0.6) + 0.03 * Math.sin(across * 21 - down * 3.1);
}

function threadAlpha(place: Place, size: number): number {
  const fringe = size * FRINGE;
  const sideways = Math.min(place.x, size - 1 - place.x);
  const upright = Math.min(place.y, size - 1 - place.y);
  const edge = Math.min(sideways, upright);
  if (edge >= fringe) return 255;
  const thread = upright <= sideways ? place.warp : place.weft;
  const reach = fringe * (0.15 + 0.85 * hashed(thread, 11));
  return thread % 2 === 0 && edge > reach * 0.6 ? 235 : 0;
}

function reliefMap(depths: Float32Array, size: number): Int8Array {
  const relief = new Int8Array(size * size);
  for (let y = 1; y < size - 1; y += 1) {
    for (let x = 1; x < size - 1; x += 1) {
      const at = y * size + x;
      relief[at] = Math.round((depths[at + size + 1] - depths[at - size - 1]) * RELIEF_GAIN);
    }
  }
  return relief;
}

type Drafted = RasterMaps & { depths: Float32Array; pitch: number; scale: number };

function draftedMaps(cloth: WovenCloth, size: number): Drafted {
  const pixels = size * size;
  const plane = () => new Uint8Array(pixels);
  return {
    size,
    part: plane(),
    shade: plane(),
    alpha: plane(),
    relief: new Int8Array(pixels),
    fields: { rise: plane(), fall: plane(), stamp: plane(), soak: plane() },
    depths: new Float32Array(pixels),
    pitch: Math.max(2, Math.round(size / THREADS)),
    scale: cloth.units / size
  };
}

function draftRow(cloth: WovenCloth, maps: Drafted, y: number): void {
  const { size, pitch, scale } = maps;
  for (let x = 0; x < size; x += 1) {
    const at = y * size + x;
    const place: Place = { x, y, u: (x + 0.5) * scale, v: (y + 0.5) * scale, warp: Math.floor(x / pitch), weft: Math.floor(y / pitch) };
    const sample = cloth.sample(place.u, place.v);
    maps.part[at] = sample.part;
    maps.depths[at] = Math.min(RELIEF_DEPTH, sample.depth);
    maps.shade[at] = Math.min(255, Math.round(threadShade(place, pitch) * foldShade(cloth, place) * FULL_SHADE));
    maps.alpha[at] = threadAlpha(place, size);
    const levels = fieldLevels(cloth, place);
    for (const field of FIELDS) maps.fields[field][at] = levels[field];
  }
}

export function* rasterRows(cloth: WovenCloth, size: number): Generator<number, RasterMaps, void> {
  const maps = draftedMaps(cloth, size);
  for (let y = 0; y < size; y += 1) {
    draftRow(cloth, maps, y);
    yield y;
  }
  return { ...maps, relief: reliefMap(maps.depths, size) };
}

export function rasterMaps(cloth: WovenCloth, size: number): RasterMaps {
  const rows = rasterRows(cloth, size);
  let row = rows.next();
  while (!row.done) row = rows.next();
  return row.value;
}

export function reachedShare(threshold: number, share: number, front: number = FRONTS.soak): number {
  if (share <= 0) return 0;
  if (share >= 1) return 1;
  return Math.max(0, Math.min(1, (share * (1 + front) - threshold) / front));
}

export function fadedShare([starts, ends]: FadeWindow, share: number): number {
  return eased(Math.max(0, Math.min(1, (share - starts) / (ends - starts))));
}

function changes(from: PartColour, to: PartColour): boolean {
  return from.raised !== to.raised || from.rgb.some((value, channel) => value !== to.rgb[channel]);
}

type LookUp = { colour: Float32Array; relief: Float32Array };

function reachedAt({ spread, share }: RasterFrame, part: number, step: number): number {
  if ("fades" in spread) return fadedShare(spread.fades[part], share);
  return reachedShare(step / (LEVELS - 1), share, FRONTS[spread.field]);
}

export function partLookUp(frame: RasterFrame): LookUp {
  const colour = new Float32Array(frame.from.length * LEVELS * 3);
  const relief = new Float32Array(frame.from.length * LEVELS);
  frame.from.forEach((from, part) => {
    const to = frame.to[part];
    const dampness = "field" in frame.spread && changes(from, to) ? DAMPNESS[frame.spread.field] : 0;
    for (let step = 0; step < LEVELS; step += 1) {
      const reached = reachedAt(frame, part, step);
      const wet = 1 - dampness * reached * (1 - reached);
      const at = part * LEVELS + step;
      relief[at] = (from.raised ? 1 - reached : 0) + (to.raised ? reached : 0);
      for (let channel = 0; channel < 3; channel += 1) colour[at * 3 + channel] = (from.rgb[channel] * (1 - reached) + to.rgb[channel] * reached) * wet;
    }
  });
  return { colour, relief };
}

const byte = (value: number): number => (value > 255 ? 255 : value + 0.5);

export function paintCloth(out: Uint8ClampedArray, maps: RasterMaps, frame: RasterFrame): void {
  const { colour, relief } = partLookUp(frame);
  const field = maps.fields["field" in frame.spread ? frame.spread.field : "soak"];
  const { part, shade, alpha, relief: slope } = maps;
  const pixels = new Uint32Array(out.buffer, out.byteOffset, part.length);
  for (let at = 0; at < part.length; at += 1) {
    const key = part[at] * LEVELS + field[at];
    const light = shade[at] / FULL_SHADE + (relief[key] * slope[at]) / 255;
    const red = byte(colour[key * 3] * light);
    const green = byte(colour[key * 3 + 1] * light);
    const blue = byte(colour[key * 3 + 2] * light);
    pixels[at] = (alpha[at] << 24) | (blue << 16) | (green << 8) | red;
  }
}
