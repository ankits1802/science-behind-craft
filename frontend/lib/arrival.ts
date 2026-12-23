export const GRACE_MS = 300;

export type Arrival<T> = { ready: T | null; pending: Promise<T> };

export async function arrivalOf<T>(pending: Promise<T>, graceMs = GRACE_MS): Promise<Arrival<T>> {
  const late = new Promise<null>((resolve) => setTimeout(resolve, graceMs, null));
  return { ready: await Promise.race([pending, late]), pending };
}
