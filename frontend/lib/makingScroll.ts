export const EASE_MS = 140;
export const JUMP_BEATS = 1.5;
export const SETTLED = 0.0015;
const READING_SHARE = 0.85;
const SHORTEST_RUN = 120;

const clamped = (value: number): number => Math.min(1, Math.max(0, value));

export type AnchorTops = readonly number[];

export function makingProgress(tops: AnchorTops, line: number, run: number): number {
  let total = 0;
  for (let index = 1; index < tops.length; index += 1) {
    const span = Math.max(1, Math.min(run, tops[index] - tops[index - 1]));
    total += clamped(1 - (tops[index] - line) / span);
  }
  return total;
}

export function makingRun(viewport: number, line: number, held: number): number {
  return Math.max(SHORTEST_RUN, (viewport - line - held) * READING_SHARE);
}

export function easedProgress(shown: number, target: number, elapsedMs: number): number {
  const distance = target - shown;
  if (Math.abs(distance) > JUMP_BEATS || Math.abs(distance) < SETTLED) return target;
  return shown + distance * (1 - Math.exp(-elapsedMs / EASE_MS));
}

export type BeatPosition = { from: number; to: number; share: number };

export function beatPosition(progress: number, beats: number): BeatPosition {
  const last = Math.max(0, beats - 1);
  const held = Math.min(last, Math.max(0, progress));
  const from = Math.floor(held);
  return { from, to: Math.min(last, from + 1), share: held - from };
}

export function reachedBeat(progress: number, beats: number): number {
  return Math.min(Math.max(0, beats - 1), Math.max(0, Math.floor(progress)));
}
