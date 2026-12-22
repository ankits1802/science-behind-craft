"use client";

import { useCallback, useMemo, useRef, useState } from "react";

import { MAKING_SCENES } from "@/components/making/scenes";
import { useMakingProgress } from "@/components/making/useMakingProgress";
import { useScenePainter } from "@/components/making/useScenePainter";
import { useMotionAllowed } from "@/components/motion/useMotionAllowed";
import type { BeatView, MakingInner } from "@/lib/making";
import { nearestBeat } from "@/lib/makingScroll";

export type ObjectBeat = Pick<BeatView, "id" | "label" | "surface" | "move" | "inner">;

const NO_MARKS: MakingInner = { place: "", marks: {}, claims: [] };

export function MakingObject({ slug, beats }: { slug: string; beats: readonly ObjectBeat[] }) {
  const scene = MAKING_SCENES[slug];
  const { Still, Inner } = scene;
  const moves = useMotionAllowed();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [current, setCurrent] = useState(0);
  const ids = useMemo(() => beats.map((beat) => beat.id), [beats]);
  const { ready, show } = useScenePainter(canvas, scene, beats, moves);
  const onProgress = useCallback(
    (progress: number) => {
      setCurrent(nearestBeat(progress, beats.length));
      show(progress);
    },
    [beats, show]
  );
  useMakingProgress(ids, moves, onProgress);
  const beat = beats[current] ?? beats[0];
  return (
    <div className="kv-making-object" aria-hidden data-testid="making-object" data-beat={beat.id} data-drawn={ready}>
      <div className="kv-making-frame">
        <Still surface={beat.surface} />
        <canvas ref={canvas} className="kv-making-canvas" />
        <div className="kv-making-lens" data-shown={beat.inner !== null}>
          <Inner inner={beat.inner ?? NO_MARKS} />
        </div>
      </div>
      <p className="kv-making-now">
        <b>{beat.label}</b>
        {beat.inner ? <span>In the circle: {beat.inner.place}</span> : null}
      </p>
    </div>
  );
}
