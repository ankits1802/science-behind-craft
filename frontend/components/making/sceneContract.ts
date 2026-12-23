import type { ComponentType } from "react";

import type { MakingInner, MakingState, MakingSurface } from "@/lib/making";

export type SceneFrame = { from: MakingState; to: MakingState; move: string; share: number };
export type ScenePainter = { draw: (frame: SceneFrame) => void; recolour: () => void };
export type ScenePainterMaker = (canvas: HTMLCanvasElement, size: number, stopped: () => boolean) => Promise<ScenePainter | null>;
export type InnerState = { inner: MakingInner | null; surface: MakingSurface };
export type InnerFrame = { from: InnerState; to: InnerState; share: number };
export type InnerMover = (frame: InnerFrame) => void;
export type SceneWords = { colours: string; inside: string; opening: string; aside: string; note: string; caption: string };
export type MakingScene = {
  words: SceneWords;
  Symbols: ComponentType;
  Still: ComponentType<{ state: MakingState }>;
  Swatch: ComponentType<{ token: string }>;
  Inner: ComponentType<{ inner: MakingInner | null; surface: MakingSurface }>;
  innerMover: (root: HTMLElement) => InnerMover;
  InnerKey: ComponentType<{ inner: MakingInner }>;
  painter: () => Promise<ScenePainterMaker>;
};
