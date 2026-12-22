"use client";

import { useEffect, useRef } from "react";

import { easedProgress, makingProgress } from "@/lib/makingScroll";

const READING_SHARE = 0.85;

function measuredProgress(ids: readonly string[]): number {
  const anchors = ids.flatMap((id) => document.getElementById(id) ?? []);
  const first = anchors[0];
  if (!first) return 0;
  const line = parseFloat(getComputedStyle(first).scrollMarginTop) || 0;
  const tops = anchors.map((anchor) => anchor.getBoundingClientRect().top);
  const held = (first.parentElement?.getBoundingClientRect().top ?? tops[0]) - tops[0];
  return makingProgress(tops, line + 1, Math.max(120, (window.innerHeight - line - held) * READING_SHARE));
}

export function useMakingProgress(ids: readonly string[], on: boolean, onProgress: (progress: number) => void): void {
  const listener = useRef(onProgress);
  useEffect(() => {
    listener.current = onProgress;
  }, [onProgress]);
  useEffect(() => {
    if (!on) return;
    let frame = 0;
    let before = performance.now();
    let shown = measuredProgress(ids);
    const step = (now: number) => {
      frame = 0;
      const target = measuredProgress(ids);
      shown = easedProgress(shown, target, Math.min(100, now - before));
      before = now;
      listener.current(shown);
      if (shown !== target) frame = requestAnimationFrame(step);
    };
    const schedule = () => {
      if (frame) return;
      before = performance.now();
      frame = requestAnimationFrame(step);
    };
    listener.current(shown);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ids, on]);
}
