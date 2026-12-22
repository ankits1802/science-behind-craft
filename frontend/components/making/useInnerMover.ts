"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";

import type { InnerMover, InnerState, MakingScene } from "@/components/making/sceneContract";
import type { BeatView } from "@/lib/making";
import { beatPosition } from "@/lib/makingScroll";

export type InnerBeat = Pick<BeatView, "state" | "inner">;

const innerState = ({ inner, state }: InnerBeat): InnerState => ({ inner, surface: state.surface });

export function useInnerMover(holder: RefObject<HTMLElement | null>, scene: MakingScene, beats: readonly InnerBeat[]) {
  const mover = useRef<InnerMover | null>(null);
  useEffect(() => {
    const root = holder.current?.querySelector<HTMLElement>("[data-inner]");
    mover.current = root ? scene.innerMover(root) : null;
  }, [holder, scene]);
  return useCallback(
    (progress: number) => {
      const { from, to, share } = beatPosition(progress, beats.length);
      mover.current?.({ from: innerState(beats[from]), to: innerState(beats[to]), share });
    },
    [beats]
  );
}
