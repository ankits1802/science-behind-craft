"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

import type { MakingScene, ScenePainter } from "@/components/making/sceneContract";
import type { BeatView } from "@/lib/making";
import { beatPosition } from "@/lib/makingScroll";

const LARGEST = 760;
const LARGEST_ON_PHONE = 480;
const PHONE_WIDTH = 640;
const THEME_ATTRIBUTES = ["data-theme", "data-high-contrast"];

export type DrawnBeat = Pick<BeatView, "state" | "move">;

function rasterSize(canvas: HTMLCanvasElement, largest: number): number {
  const wanted = Math.round(canvas.clientWidth * Math.min(2, window.devicePixelRatio || 1));
  return Math.max(240, Math.min(wanted, window.innerWidth < PHONE_WIDTH ? LARGEST_ON_PHONE : largest));
}

function drawAt(painter: ScenePainter, beats: readonly DrawnBeat[], progress: number): void {
  const { from, to, share } = beatPosition(progress, beats.length);
  painter.draw({ from: beats[from].state, to: beats[to].state, move: beats[to].move, share });
}

export function useScenePainter(canvas: RefObject<HTMLCanvasElement | null>, scene: MakingScene, beats: readonly DrawnBeat[], on: boolean, largest = LARGEST) {
  const painter = useRef<ScenePainter | null>(null);
  const progress = useRef(0);
  const [ready, setReady] = useState(false);
  const [turned, setTurned] = useState(0);
  useEffect(() => {
    const upright = window.matchMedia("(orientation: portrait)");
    const turn = () => setTurned((times) => times + 1);
    upright.addEventListener("change", turn);
    return () => upright.removeEventListener("change", turn);
  }, []);
  useEffect(() => {
    const node = canvas.current;
    if (!on || !node) return;
    let stopped = false;
    const redraw = () => {
      painter.current?.recolour();
      if (painter.current) drawAt(painter.current, beats, progress.current);
    };
    const themes = new MutationObserver(redraw);
    themes.observe(document.documentElement, { attributes: true, attributeFilter: THEME_ATTRIBUTES });
    const contrast = window.matchMedia("(prefers-contrast: more)");
    contrast.addEventListener("change", redraw);
    const prepare = async () => {
      const make = await scene.painter();
      const made = await make(node, rasterSize(node, largest), () => stopped);
      if (stopped || !made) return;
      painter.current = made;
      drawAt(made, beats, progress.current);
      setReady(true);
    };
    prepare().catch(() => undefined);
    return () => {
      stopped = true;
      painter.current = null;
      setReady(false);
      themes.disconnect();
      contrast.removeEventListener("change", redraw);
    };
  }, [canvas, scene, beats, on, turned, largest]);
  const show = useCallback(
    (next: number) => {
      progress.current = next;
      if (painter.current) drawAt(painter.current, beats, next);
    },
    [beats]
  );
  return { ready, show };
}
