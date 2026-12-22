import type { ComponentType } from "react";

import type { MakingInner, MakingState } from "@/lib/making";

export type SceneFrame = { from: MakingState; to: MakingState; move: string; share: number };
export type ScenePainter = { draw: (frame: SceneFrame) => void; recolour: () => void };
export type ScenePainterMaker = (canvas: HTMLCanvasElement, size: number, stopped: () => boolean) => Promise<ScenePainter | null>;
export type SceneWords = { colours: string; inside: string; lens: string; aside: string; note: string };
export type MakingScene = {
  words: SceneWords;
  Symbols: ComponentType;
  Still: ComponentType<{ state: MakingState }>;
  Swatch: ComponentType<{ token: string }>;
  Inner: ComponentType<{ inner: MakingInner }>;
  InnerKey: ComponentType<{ inner: MakingInner }>;
  painter: () => Promise<ScenePainterMaker>;
};
