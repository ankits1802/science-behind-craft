"use client";

import { memo, useCallback, useRef, type RefObject } from "react";

import { MAKING_SCENES } from "@/components/making/scenes";
import { useInnerMover, type InnerBeat } from "@/components/making/useInnerMover";
import { useScenePainter, type DrawnBeat } from "@/components/making/useScenePainter";
import type { MakingState, MakingSurface } from "@/lib/making";

export type FigureBeat = DrawnBeat & InnerBeat;

export type MakingDrawing = {
  frame: RefObject<HTMLDivElement | null>;
  canvas: RefObject<HTMLCanvasElement | null>;
  ready: boolean;
  draw: (progress: number) => void;
};

export function useMakingDrawing(slug: string, beats: readonly FigureBeat[], moves: boolean, largest?: number): MakingDrawing {
  const scene = MAKING_SCENES[slug];
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const { ready, show } = useScenePainter(canvas, scene, beats, moves, largest);
  const moveInner = useInnerMover(frame, scene, beats);
  const draw = useCallback(
    (progress: number) => {
      show(progress);
      moveInner(progress);
    },
    [show, moveInner]
  );
  return { frame, canvas, ready, draw };
}

const InnerWindow = memo(function InnerWindow({ slug, surface }: { slug: string; surface: MakingSurface }) {
  const { Inner } = MAKING_SCENES[slug];
  return <Inner inner={null} surface={surface} />;
});

type Framed = Pick<MakingDrawing, "frame" | "canvas"> & { slug: string; state: MakingState; opening: MakingSurface };

export function MakingFrame({ slug, frame, canvas, state, opening }: Framed) {
  const { Still } = MAKING_SCENES[slug];
  return (
    <div ref={frame} className="kv-making-frame" data-testid="making-frame">
      <Still state={state} />
      <canvas ref={canvas} className="kv-making-canvas" />
      <InnerWindow slug={slug} surface={opening} />
    </div>
  );
}
