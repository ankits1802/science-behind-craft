export type MomentLink = { slug: string; name: string };

export type MomentDays = { current: MomentLink; previous: MomentLink; next: MomentLink; isToday: boolean };

export function momentHref(slug: string): string {
  return `/?moment=${encodeURIComponent(slug)}`;
}
