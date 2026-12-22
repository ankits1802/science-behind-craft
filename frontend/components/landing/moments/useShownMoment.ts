"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

import { isWhole, momentHref, momentView, type MomentSlot } from "@/components/landing/moments/momentLinks";
import { indiaDay, nextWhole } from "@/lib/momentDay";

export type MomentControl = "previous" | "next";

export type ShownMoment<T> = {
  slot: MomentSlot<T> | null;
  isToday: boolean;
  others: number;
  announcement: string;
  pressed: RefObject<MomentControl | null>;
  step: (direction: 1 | -1) => void;
  today: () => void;
};

export function useShownMoment<T>(slots: readonly MomentSlot<T>[], day: number): ShownMoment<T> {
  const [view, setView] = useState(() => momentView(slots, day));
  const [announcement, setAnnouncement] = useState("");
  const pressed = useRef<MomentControl | null>(null);

  useEffect(() => {
    setView(momentView(slots, indiaDay(new Date()), new URLSearchParams(window.location.search).get("moment")));
  }, [slots]);

  const show = (index: number, control: MomentControl) => {
    pressed.current = control;
    setView({ index, today: view.today });
    setAnnouncement(`Showing the moment of ${slots[index].name}.`);
    window.history.replaceState(null, "", index === view.today ? "/" : momentHref(slots[index].slug));
  };

  return {
    slot: slots[view.index] ?? null,
    isToday: view.index === view.today,
    others: slots.filter(isWhole).length - 1,
    announcement,
    pressed,
    step: (direction) => show(nextWhole(slots, view.index + direction, isWhole, direction), direction > 0 ? "next" : "previous"),
    today: () => show(view.today, "next")
  };
}
