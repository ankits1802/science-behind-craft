"use client";

import { useEffect, useState } from "react";

import { momentHref, type MomentSlot } from "@/components/landing/moments/momentLinks";
import { indiaDay, nextWhole, wrapped } from "@/lib/momentDay";

export type ShownMoment<T> = {
  slot: MomentSlot<T> | null;
  isToday: boolean;
  others: number;
  step: (direction: 1 | -1) => void;
  today: () => void;
};

const whole = <T>(slot: MomentSlot<T>) => slot.whole;

export function useShownMoment<T>(slots: readonly MomentSlot<T>[], day: number): ShownMoment<T> {
  const rendered = nextWhole(slots, wrapped(day, slots.length), whole);
  const [view, setView] = useState({ index: rendered, today: rendered });

  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get("moment");
    const today = nextWhole(slots, wrapped(indiaDay(new Date()), slots.length), whole);
    const found = slots.findIndex((slot) => slot.slug === asked);
    setView({ index: found < 0 ? today : nextWhole(slots, found, whole), today });
  }, [slots]);

  const show = (index: number) => {
    setView({ index, today: view.today });
    window.history.replaceState(null, "", index === view.today ? "/" : momentHref(slots[index].slug));
  };

  return {
    slot: slots[view.index] ?? null,
    isToday: view.index === view.today,
    others: slots.filter(whole).length - 1,
    step: (direction) => show(nextWhole(slots, view.index + direction, whole, direction)),
    today: () => show(view.today)
  };
}
