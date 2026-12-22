"use client";

import { useCallback, useMemo, useRef, useState } from "react";

import { MAKING_SCENES } from "@/components/making/scenes";
import { useMakingProgress } from "@/components/making/useMakingProgress";
import { useScenePainter } from "@/components/making/useScenePainter";
import { useMotionAllowed } from "@/components/motion/useMotionAllowed";
import type { BeatView, MakingInner } from "@/lib/making";
import { reachedBeat } from "@/lib/makingScroll";

export type ObjectBeat = Pick<BeatView, "id" | "label" | "state" | "move" | "inner">;

const NO_MARKS: MakingInner = { place: "", marks: {}, claims: [] };

export function MakingObject({ slug, beats }: { slug: string; beats: readonly ObjectBeat[] }) {
  const scene = MAKING_SCENES[slug];
  const { Still, Inner, words } = scene;
  const moves = useMotionAllowed();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [current, setCurrent] = useState(0);
  const ids = useMemo(() => beats.map((beat) => beat.id), [beats]);
  const { ready, show } = useScenePainter(canvas, scene, beats, moves);
  const onProgress = useCallback(
    (shown: number, target: number) => {
      setCurrent(reachedBeat(target, beats.length));
      show(shown);
    },
    [beats, show]
  );
  useMakingProgress(ids, moves, onProgress);
  const beat = beats[current] ?? beats[0];
  return (
    <div className="kv-making-object" aria-hidden data-testid="making-object" data-beat={beat.id} data-drawn={ready}>
      <div className="kv-making-frame">
        <Still state={beat.state} />
        <canvas ref={canvas} className="kv-making-canvas" />
        <div className="kv-making-lens" data-shown={beat.inner !== null}>
          <Inner inner={beat.inner ?? NO_MARKS} />
        </div>
      </div>
      <p className="kv-making-now">
        <b>{beat.label}</b>
        {beat.inner ? <span>{words.lens} {beat.inner.place}</span> : null}
      </p>
    </div>
  );
}
