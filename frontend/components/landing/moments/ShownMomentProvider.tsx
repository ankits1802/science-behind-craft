"use client";

import { createContext, useContext, type ReactNode } from "react";

import type { HeroMoments } from "@/components/landing/moments/heroMoment";
import type { FilmMoment } from "@/components/landing/moments/resolveMoment";
import { useShownMoment, type ShownMoment } from "@/components/landing/moments/useShownMoment";

const ShownMomentContext = createContext<ShownMoment<FilmMoment> | null>(null);

const NO_MOMENTS: HeroMoments = { day: 0, slots: [] };

export function ShownMomentProvider({ hero = NO_MOMENTS, children }: { hero?: HeroMoments; children: ReactNode }) {
  const shown = useShownMoment(hero.slots, hero.day);
  return (
    <ShownMomentContext.Provider value={shown}>
      {children}
      <p className="sr-only" role="status">
        {shown.announcement}
      </p>
    </ShownMomentContext.Provider>
  );
}

export function useShown(): ShownMoment<FilmMoment> | null {
  return useContext(ShownMomentContext);
}
