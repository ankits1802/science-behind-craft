const MS_PER_DAY = 86_400_000;

const INDIA_DATE = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" });

export function indiaDay(at: Date): number {
  return Date.parse(`${INDIA_DATE.format(at)}T00:00:00Z`) / MS_PER_DAY;
}

export function momentOfDay(at: Date, length: number): number {
  return wrapped(indiaDay(at), length);
}

export function wrapped(index: number, length: number): number {
  return ((index % length) + length) % length;
}

export async function firstWhole<T, R>(list: readonly T[], start: number, load: (item: T) => Promise<R | null>): Promise<{ index: number; value: R } | null> {
  for (let step = 0; step < list.length; step += 1) {
    const index = wrapped(start + step, list.length);
    const value = await load(list[index]);
    if (value !== null) return { index, value };
  }
  return null;
}
