import type { SVGProps } from "react";

import { SCENES, type SceneBox, type SceneLayer, type SceneName } from "@/lib/scienceScenes";

export const SCENE_WIDTH = 240;
export const SCENE_HEIGHT = 160;
const WHOLE: SceneBox = [0, 0, SCENE_WIDTH, SCENE_HEIGHT];
const STEP_X = 0.7548776662;
const STEP_Y = 0.5698402909;
const ARROW_COATS = [
  { stroke: "var(--raised)", width: 5 },
  { stroke: "var(--ink-1)", width: 1.8 }
] as const;
const EDGE = { stroke: "var(--ink-1)", strokeWidth: 0.9, strokeLinejoin: "round" } as const;

type Specks = Extract<SceneLayer, { kind: "specks" }>;

function placed({ count, box, seed = 0 }: Specks): { x: number; y: number; turn: number }[] {
  const [left, top, width, height] = box ?? WHOLE;
  return Array.from({ length: count }, (_, at) => {
    const step = at + 1 + seed * 7;
    return { x: left + ((0.5 + step * STEP_X) % 1) * width, y: top + ((0.5 + step * STEP_Y) % 1) * height, turn: (step * 47) % 180 };
  });
}

function Speck({ mark, size, ...paint }: { mark: Specks["mark"]; size: number } & SVGProps<SVGElement>) {
  const { fill } = paint;
  if (mark === "ring") return <circle r={size} fill="none" stroke={fill} strokeWidth={size * 0.45} />;
  if (mark === "needle") return <path d={`M${-size * 2} 0 H${size * 2}`} stroke={fill} strokeWidth={size * 0.5} strokeLinecap="round" />;
  if (mark === "plate") return <path d={`M${-size * 1.8} 0 L${-size * 1.4} ${-size * 0.35} H${size * 1.4} L${size * 1.8} 0 L${size * 1.4} ${size * 0.35} H${-size * 1.4} Z`} fill={fill} {...EDGE} />;
  if (mark === "grain") return <path d={`M${-size} ${-size * 0.3} L${-size * 0.3} ${-size} L${size * 0.7} ${-size * 0.8} L${size} ${size * 0.2} L${size * 0.3} ${size} L${-size * 0.7} ${size * 0.8} Z`} fill={fill} {...EDGE} />;
  return <circle r={size} fill={fill} {...EDGE} />;
}

function fibre(top: number, height: number, left: number, width: number): string {
  const quarter = width / 4;
  const sway = height * 0.12;
  const upper = `M${left} ${top} q${quarter / 2} ${-sway} ${quarter} 0 t${quarter} 0 t${quarter} 0 t${quarter} 0`;
  return `${upper} v${height} q${-quarter / 2} ${sway} ${-quarter} 0 t${-quarter} 0 t${-quarter} 0 t${-quarter} 0 Z`;
}

function Atoms({ layer }: { layer: Extract<SceneLayer, { kind: "atoms" }> }) {
  const { rows, size, fills } = layer;
  const pitch = size * 1.8;
  const top = (SCENE_HEIGHT - (rows.length - 1) * pitch) / 2;
  return rows.flatMap((row, down) => {
    const left = (SCENE_WIDTH - (row.length - 1) * size * 2.1) / 2;
    return [...row].map((atom, across) => <circle key={`${down} ${across}`} cx={left + across * size * 2.1} cy={top + down * pitch} r={size} fill={fills[atom]} {...EDGE} />);
  });
}

function Layer({ layer }: { layer: SceneLayer }) {
  if (layer.kind === "fill") {
    const [x, y, width, height] = layer.box ?? WHOLE;
    return <rect x={x} y={y} width={width} height={height} fill={layer.fill} />;
  }
  if (layer.kind === "path") return <path d={layer.d} fill={layer.fill ?? "none"} stroke={layer.stroke ?? "var(--ink-1)"} strokeWidth={layer.width ?? 1.2} strokeDasharray={layer.dash} strokeLinejoin="round" strokeLinecap="round" />;
  if (layer.kind === "atoms") return <Atoms layer={layer} />;
  if (layer.kind === "fibres") {
    const [left, top, width, height] = layer.box ?? WHOLE;
    const pitch = height / layer.rows;
    return Array.from({ length: layer.rows }, (_, row) => <path key={row} d={fibre(top + pitch * row + pitch * 0.14, pitch * 0.72, left, width)} fill={layer.fill} {...EDGE} />);
  }
  if (layer.kind === "arrows") {
    return layer.lines.map(([x1, y1, x2, y2]) => {
      const turn = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
      return (
        <g key={`${x1} ${y1} ${x2} ${y2}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {ARROW_COATS.map(({ stroke, width }) => (
            <g key={stroke} stroke={stroke} strokeWidth={width}>
              <path d={`M${x1} ${y1} L${x2} ${y2}`} />
              <path d="M-7 -4 L0 0 L-7 4" transform={`translate(${x2} ${y2}) rotate(${turn.toFixed(1)})`} />
            </g>
          ))}
        </g>
      );
    });
  }
  return placed(layer).map(({ x, y, turn }, at) => (
    <g key={at} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${layer.level ? 0 : turn})`}>
      <Speck mark={layer.mark} size={layer.size} fill={layer.fill} />
    </g>
  ));
}

export function SceneDrawing({ scene, filling = false }: { scene: SceneName; filling?: boolean }) {
  const layers: readonly SceneLayer[] = SCENES[scene];
  return (
    <svg viewBox={`0 0 ${SCENE_WIDTH} ${SCENE_HEIGHT}`} className={filling ? "kv-change-art" : "kv-scene"} preserveAspectRatio={filling ? "xMidYMid slice" : undefined} aria-hidden focusable="false">
      {layers.map((layer, at) => (
        <Layer key={at} layer={layer} />
      ))}
    </svg>
  );
}
