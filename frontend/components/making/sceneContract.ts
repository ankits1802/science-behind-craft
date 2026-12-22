import type { ComponentType } from "react";

import type { MakingInner, MakingMove, MakingSurface } from "@/lib/making";

export type SceneFrame = { from: MakingSurface; to: MakingSurface; move: MakingMove; share: number };
export type ScenePainter = { draw: (frame: SceneFrame) => void; recolour: () => void };
export type ScenePainterMaker = (canvas: HTMLCanvasElement, size: number, stopped: () => boolean) => Promise<ScenePainter | null>;
export type MakingScene = {
  Symbols: ComponentType;
  Still: ComponentType<{ surface: MakingSurface }>;
  Inner: ComponentType<{ inner: MakingInner }>;
  InnerKey: ComponentType<{ inner: MakingInner }>;
  painter: () => Promise<ScenePainterMaker>;
};
