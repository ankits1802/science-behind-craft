"use client";

import { memo, useCallback, useMemo, useRef, useState } from "react";

import { MAKING_SCENES } from "@/components/making/scenes";
import { useInnerMover } from "@/components/making/useInnerMover";
import { useMakingProgress } from "@/components/making/useMakingProgress";
import { useScenePainter } from "@/components/making/useScenePainter";
import { useMotionAllowed } from "@/components/motion/useMotionAllowed";
import type { BeatView, MakingSurface } from "@/lib/making";
import { isBetween, reachedBeat } from "@/lib/makingScroll";

export type ObjectBeat = Pick<BeatView, "id" | "label" | "state" | "move" | "inner">;

const InnerWindow = memo(function InnerWindow({ slug, surface }: { slug: string; surface: MakingSurface }) {
  const { Inner } = MAKING_SCENES[slug];
  return <Inner inner={null} surface={surface} />;
});

type Caption = { beats: readonly ObjectBeat[]; current: number; between: boolean; opening: string };

function ObjectCaption({ beats, current, between, opening }: Caption) {
  const next = between ? beats[current + 1] : undefined;
  if (!next && current === 0) {
    return (
      <p className="kv-making-now" data-testid="making-now">
        {opening} ↓
      </p>
    );
  }
  return (
    <p className="kv-making-now" data-testid="making-now">
      <b>{beats[current].label}</b>
      {next ? <span>→ {next.label}</span> : null}
    </p>
  );
}

export function MakingObject({ slug, beats }: { slug: string; beats: readonly ObjectBeat[] }) {
  const scene = MAKING_SCENES[slug];
  const moves = useMotionAllowed();
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [current, setCurrent] = useState(0);
  const [between, setBetween] = useState(false);
  const ids = useMemo(() => beats.map((beat) => beat.id), [beats]);
  const { ready, show } = useScenePainter(canvas, scene, beats, moves);
  const moveInner = useInnerMover(frame, scene, beats);
  const onProgress = useCallback(
    (shown: number, target: number) => {
      setCurrent(reachedBeat(target, beats.length));
      setBetween(isBetween(target));
      show(shown);
      moveInner(shown);
    },
    [beats, show, moveInner]
  );
  useMakingProgress({ ids, on: moves, opens: ready, onProgress });
  const beat = beats[current] ?? beats[0];
  return (
    <div className="kv-making-object" aria-hidden data-testid="making-object" data-beat={beat.id} data-drawn={ready}>
      <div ref={frame} className="kv-making-frame" data-testid="making-frame">
        <scene.Still state={beat.state} />
        <canvas ref={canvas} className="kv-making-canvas" />
        <InnerWindow slug={slug} surface={beats[0].state.surface} />
      </div>
      <ObjectCaption beats={beats} current={current} between={between} opening={scene.words.opening} />
    </div>
  );
}
