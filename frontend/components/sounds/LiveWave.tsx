"use client";

import { useEffect, useRef } from "react";

import { useMotionAllowed } from "@/components/motion/useMotionAllowed";
import { Wave } from "@/components/sounds/Wave";
import { useSoundPlayer } from "@/components/sounds/useSoundPlayer";

const NONE_PLAYED = "inset(0 100% 0 0)";

export function LiveWave({ peaks, recorded, active }: { peaks: readonly number[]; recorded: boolean; active: boolean }) {
  const overlayRef = useRef<HTMLSpanElement>(null);
  const { progressNow } = useSoundPlayer();
  const motion = useMotionAllowed();
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    if (!active || !motion) {
      overlay.style.clipPath = active ? "none" : NONE_PLAYED;
      return;
    }
    let frame = 0;
    const step = () => {
      overlay.style.clipPath = `inset(0 ${100 - progressNow() * 100}% 0 0)`;
      frame = requestAnimationFrame(step);
    };
    step();
    return () => cancelAnimationFrame(frame);
  }, [active, motion, progressNow]);
  return (
    <span className="relative block min-w-0 flex-1">
      <Wave peaks={peaks} recorded={recorded} className="h-16" />
      <span ref={overlayRef} className="absolute inset-0 block" style={{ clipPath: NONE_PLAYED }} data-testid="sound-progress">
        <Wave peaks={peaks} recorded={recorded} played className="h-16" />
      </span>
    </span>
  );
}
