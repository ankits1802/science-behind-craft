"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { isWhole, momentAt, momentHref, momentView, type MomentSlot } from "@/components/landing/moments/momentLinks";
import { indiaDay, nextWhole } from "@/lib/momentDay";

export type MomentControl = "previous" | "next";

export type AskedMoments<T> = { slots: readonly MomentSlot<T>[]; day: number; asked: string | null };

export type ShownMoment<T> = {
  slot: MomentSlot<T> | null;
  isToday: boolean;
  others: number;
  announcement: string;
  takePressed: () => MomentControl | null;
  step: (direction: 1 | -1) => void;
  today: () => void;
};

export function useShownMoment<T>({ slots, day, asked }: AskedMoments<T>): ShownMoment<T> {
  const [view, setView] = useState(() => momentView(slots, day, asked));
  const [announcement, setAnnouncement] = useState("");
  const pressed = useRef<MomentControl | null>(null);

  const takePressed = useCallback(() => {
    const control = pressed.current;
    pressed.current = null;
    return control;
  }, []);

  useEffect(() => {
    setView(momentView(slots, indiaDay(new Date()), momentAt(slots, window.location.pathname)));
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
    takePressed,
    step: (direction) => show(nextWhole(slots, view.index + direction, isWhole, direction), direction > 0 ? "next" : "previous"),
    today: () => show(view.today, "next")
  };
}
