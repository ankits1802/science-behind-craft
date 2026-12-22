"use client";

import { useEffect, useRef, useState } from "react";

import type { MapBox } from "@/components/map/basemap";
import { between, eased } from "@/lib/trailsMap";

const TWEEN_MS = 900;

export function useTween(target: MapBox, moving: boolean): MapBox {
  const [box, setBox] = useState(target);
  const shown = useRef(target);
  const { x, y, width, height } = target;

  useEffect(() => {
    const goal = { x, y, width, height };
    const from = shown.current;
    let frame = 0;
    let start: number | null = null;
    const step = (now: number) => {
      start ??= now;
      const progress = moving ? Math.min(1, (now - start) / TWEEN_MS) : 1;
      shown.current = between(from, goal, eased(progress));
      setBox(shown.current);
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [x, y, width, height, moving]);

  return box;
}
