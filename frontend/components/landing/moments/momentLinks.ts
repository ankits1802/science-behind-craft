export type MomentSlot<T> = { slug: string; name: string; whole: boolean; moment: T | null };

export function momentHref(slug: string): string {
  return `/?moment=${encodeURIComponent(slug)}`;
}
