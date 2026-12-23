import { Suspense, type ReactNode } from "react";

import type { Arrival } from "@/lib/arrival";

type Draw<T> = (value: T) => ReactNode;

async function Arrived<T>({ pending, draw }: { pending: Promise<T>; draw: Draw<T> }) {
  return draw(await pending);
}

type Props<T> = { arrival: Arrival<T>; waiting: ReactNode; draw: Draw<T> };

export function CitedPart<T>({ arrival, waiting, draw }: Props<T>) {
  if (arrival.ready !== null) return draw(arrival.ready);
  return (
    <Suspense fallback={waiting}>
      <Arrived pending={arrival.pending} draw={draw} />
    </Suspense>
  );
}
