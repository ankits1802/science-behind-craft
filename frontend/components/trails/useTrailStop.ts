"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

const READING_LINE = 0.55;
const BESIDE_LINE = 0.3;
const SIDE_BY_SIDE = 1024;

export function useTrailStop(map: RefObject<HTMLElement | null>) {
  const steps = useRef<(HTMLElement | null)[]>([]);
  const [current, setCurrent] = useState(-1);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const stacked = window.innerWidth < SIDE_BY_SIDE;
      const covered = stacked ? Math.max(0, map.current?.getBoundingClientRect().bottom ?? 0) : 0;
      const line = covered + (window.innerHeight - covered) * (stacked ? READING_LINE : BESIDE_LINE);
      let found = -1;
      steps.current.forEach((step, index) => {
        if (step && step.getBoundingClientRect().top <= line) found = index;
      });
      setCurrent(found);
    };
    const queue = () => {
      frame ||= requestAnimationFrame(read);
    };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [map]);

  const hold = useCallback((index: number, node: HTMLElement | null) => {
    steps.current[index] = node;
  }, []);

  return { hold, current };
}
