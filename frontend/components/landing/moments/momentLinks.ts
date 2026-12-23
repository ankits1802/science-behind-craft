import { nextWhole, wrapped } from "@/lib/momentDay";

export type MomentSlot<T> = { slug: string; name: string; whole: boolean; moment: T | null };

export type MomentView = { index: number; today: number };

export const isWhole = <T>(slot: MomentSlot<T>): boolean => slot.whole;

export function momentView<T>(slots: readonly MomentSlot<T>[], day: number, asked: string | null = null): MomentView {
  const today = nextWhole(slots, wrapped(day, slots.length), isWhole);
  const found = slots.findIndex((slot) => slot.slug === asked);
  return { index: found < 0 ? today : nextWhole(slots, found, isWhole), today };
}

export function momentHref(slug: string): string {
  return `/moment/${encodeURIComponent(slug)}`;
}

export function momentAt<T>(slots: readonly MomentSlot<T>[], path: string): string | null {
  return slots.find(({ slug }) => momentHref(slug) === path)?.slug ?? null;
}
