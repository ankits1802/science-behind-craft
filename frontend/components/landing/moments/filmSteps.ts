export type FilmTimes = { from: number; still: number };

export function stepAt(steps: readonly FilmTimes[], time: number): number {
  return Math.max(0, steps.filter((step) => step.from <= time).length - 1);
}
