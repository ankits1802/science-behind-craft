"use client";

import { useEffect, useRef } from "react";

import { easedProgress, makingProgress, makingRun, OPENING_MS, openingProgress } from "@/lib/makingScroll";

export type ProgressListener = (shown: number, target: number) => void;
type Followed = { ids: readonly string[]; on: boolean; opens: boolean; onProgress: ProgressListener };

function measuredProgress(ids: readonly string[]): number {
  const anchors = ids.flatMap((id) => document.getElementById(id) ?? []);
  const first = anchors[0];
  if (!first) return 0;
  const line = parseFloat(getComputedStyle(first).scrollMarginTop) || 0;
  const tops = anchors.map((anchor) => anchor.getBoundingClientRect().top);
  const held = (first.parentElement?.getBoundingClientRect().top ?? tops[0]) - tops[0];
  return makingProgress(tops, line + 1, makingRun(window.innerHeight, line, held));
}

export function useMakingProgress({ ids, on, opens, onProgress }: Followed): void {
  const listener = useRef(onProgress);
  const shown = useRef(0);
  const opened = useRef(false);
  useEffect(() => {
    listener.current = onProgress;
  }, [onProgress]);
  useEffect(() => {
    if (!on) return;
    let frame = 0;
    let before = performance.now();
    shown.current = measuredProgress(ids);
    const step = (now: number) => {
      frame = 0;
      const target = measuredProgress(ids);
      shown.current = easedProgress(shown.current, target, Math.min(100, now - before));
      before = now;
      listener.current(shown.current, target);
      if (shown.current !== target) frame = requestAnimationFrame(step);
    };
    const schedule = () => {
      opened.current = true;
      if (frame) return;
      before = performance.now();
      frame = requestAnimationFrame(step);
    };
    listener.current(shown.current, shown.current);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ids, on]);
  useEffect(() => {
    if (!on || !opens || opened.current || shown.current > 0 || window.scrollY > 0) return;
    const began = performance.now();
    let frame = 0;
    const play = (now: number) => {
      if (opened.current) return;
      shown.current = openingProgress(now - began);
      listener.current(shown.current, 0);
      if (now - began < OPENING_MS) frame = requestAnimationFrame(play);
      else opened.current = true;
    };
    frame = requestAnimationFrame(play);
    return () => cancelAnimationFrame(frame);
  }, [on, opens]);
}
