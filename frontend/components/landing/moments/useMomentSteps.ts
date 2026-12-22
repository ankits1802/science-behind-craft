"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { motionAllowedNow } from "@/components/motion/useMotionAllowed";
import { parseDuration } from "@/lib/motion";
import { wrapped } from "@/lib/momentDay";

export type MomentSteps = { at: number; armed: boolean; show: (step: number) => void; play: () => void };

export function useMomentSteps(count: number): MomentSteps {
  const [at, setAt] = useState(count - 1);
  const [armed, setArmed] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const stop = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  useEffect(() => stop, [stop]);

  const show = useCallback(
    (step: number) => {
      stop();
      setArmed(true);
      setAt(step);
    },
    [stop]
  );

  const play = useCallback(() => {
    if (!motionAllowedNow()) {
      show(wrapped(at + 1, count));
      return;
    }
    show(0);
    const beat = parseDuration(getComputedStyle(document.documentElement).getPropertyValue("--dur-vat"));
    for (let step = 1; step < count; step += 1) timers.current.push(setTimeout(() => setAt(step), step * beat));
  }, [at, count, show]);

  return { at, armed, show, play };
}
