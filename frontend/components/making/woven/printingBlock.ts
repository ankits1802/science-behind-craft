import { eased, hashed, smoothNoise, type Rgb } from "@/components/making/woven/clothRaster";

export const BLOCK_DEPTH = 0.3;
export type BlockPixels = { width: number; height: number; data: Uint8ClampedArray };

const CARVED_FROM = 0.42;
const TEETH = 10;
const HANDLE = { across: 0.31, down: 0.125 } as const;

const held = (value: number): number => Math.max(0, Math.min(1, value));

function handleHeight(u: number, v: number): number {
  const x = Math.max(0, Math.abs(u - 0.5) - (HANDLE.across - HANDLE.down));
  const inside = HANDLE.down - Math.hypot(x, v - 0.5);
  return eased(held(inside / (HANDLE.down * 0.8)));
}

function grain(u: number, v: number): number {
  const rings = Math.sin((v * 9 + smoothNoise(u * 2.4, v * 5) * 2.2) * Math.PI);
  return 0.09 * rings + 0.16 * (smoothNoise(u * 5, v * 70) - 0.5);
}

function topLight(u: number, v: number): number {
  const step = 0.02;
  const height = handleHeight(u, v);
  const slope = handleHeight(u + step, v + step) - handleHeight(u - step, v - step);
  const shadow = height < 0.05 && handleHeight(u - 0.035, v - 0.05) > 0.05 ? 0.7 : 1;
  const bevel = Math.min(u, v) < 0.025 ? 1.18 : Math.max(u, v) > 0.975 ? 0.84 : 1;
  return (1 + grain(u, v) + slope * 0.55 + height * 0.1) * shadow * bevel;
}

function carvedGap(u: number, down: number): boolean {
  const tooth = Math.floor(u * TEETH);
  const across = u * TEETH - tooth;
  const gap = 0.3 + hashed(tooth, 29) * 0.25;
  const deep = 0.12 + hashed(tooth, 31) * 0.3;
  return across > 1 - gap && down > deep;
}

function frontLight(u: number, t: number): number {
  if (t < CARVED_FROM) return 0.62 + grain(u, t * 0.3) * 0.8;
  return carvedGap(u, (t - CARVED_FROM) / (1 - CARVED_FROM)) ? 0.2 : 0.74;
}

export function blockPixels(side: number, wood: Rgb): BlockPixels {
  const height = Math.round(side * (1 + BLOCK_DEPTH));
  const data = new Uint8ClampedArray(side * height * 4);
  for (let at = 0; at < side * height; at += 1) {
    const u = ((at % side) + 0.5) / side;
    const y = Math.floor(at / side);
    const light = y < side ? topLight(u, (y + 0.5) / side) : frontLight(u, (y - side) / (height - side));
    for (let channel = 0; channel < 3; channel += 1) data[at * 4 + channel] = wood[channel] * light;
    data[at * 4 + 3] = 255;
  }
  return { width: side, height, data };
}
