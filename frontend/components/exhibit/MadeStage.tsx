"use client";

import { useEffect, useRef } from "react";

import { MakingFrame, useMakingDrawing } from "@/components/making/MakingFigure";
import { MAKING_SCENES } from "@/components/making/scenes";
import { useMotionAllowed } from "@/components/motion/useMotionAllowed";
import type { DrawingBeat } from "@/lib/exhibit";

const TURN_MS = 2600;
const KIOSK_RASTER = 2160;

function useTurnedTo(target: number, draw: (progress: number) => void): void {
  const shown = useRef(Math.max(0, target - 1));
  useEffect(() => {
    const from = Math.abs(target - shown.current) > 1 ? Math.max(0, target - 1) : shown.current;
    let frame = 0;
    let began: number | null = null;
    const step = (now: number) => {
      began ??= now;
      const share = Math.min(1, (now - began) / TURN_MS);
      shown.current = from + (target - from) * share;
      draw(shown.current);
      if (share < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, draw]);
}

type Drawn = { slug: string; beats: readonly DrawingBeat[]; beat: number };

function Turning({ slug, beats, beat }: Drawn) {
  const { frame, canvas, ready, draw } = useMakingDrawing(slug, beats, true, KIOSK_RASTER);
  useTurnedTo(beat, draw);
  const shown = beats[beat] ?? beats[0];
  return (
    <div className="kv-making-object" data-drawn={ready}>
      <MakingFrame slug={slug} frame={frame} canvas={canvas} state={shown.state} opening={beats[0].state.surface} />
    </div>
  );
}

function Resting({ slug, beats, beat }: Drawn) {
  const scene = MAKING_SCENES[slug];
  const shown = beats[beat] ?? beats[0];
  return (
    <div className="kv-exhibit-rest">
      <scene.Still state={shown.state} />
      {shown.inner ? <scene.Inner inner={shown.inner} surface={shown.state.surface} /> : null}
    </div>
  );
}

export function MadeStage({ slug, beats, beat, caption }: Drawn & { caption: string }) {
  const scene = MAKING_SCENES[slug];
  const moves = useMotionAllowed();
  const View = moves ? Turning : Resting;
  return (
    <figure className="kv-exhibit-figure">
      <scene.Symbols />
      <div className="kv-exhibit-made" aria-hidden data-testid="exhibit-made" data-beat={(beats[beat] ?? beats[0]).id}>
        <View slug={slug} beats={beats} beat={beat} />
      </div>
      <figcaption className="kv-exhibit-credit">{caption}</figcaption>
    </figure>
  );
}
