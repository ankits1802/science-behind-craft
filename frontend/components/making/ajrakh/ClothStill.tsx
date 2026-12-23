import type { CSSProperties } from "react";

import type { MakingState, MakingSurface } from "@/lib/making";
import { BORDER_RULES, BORDER_SHAPES, BORDER_UNITS, CELL_RULE, CELL_SHAPES, CELL_UNITS, CLOTH_UNITS, CORNER_SHIFT, shapePath, type MotifShape } from "@/components/making/ajrakh/cloth";

const CLOTH = "kv-ajrakh-cloth";
const CELL = "kv-ajrakh-cell";
const EDGE = "kv-ajrakh-edge";
const WEAVE = "kv-ajrakh-weave";
const REPEATS = [0, 1, 2] as const;
const TILES = Array.from({ length: CLOTH_UNITS / BORDER_UNITS - 1 }, (_, index) => (index === 0 ? CORNER_SHIFT : index * BORDER_UNITS));
const TURNS = [0, 90, 180, 270] as const;

const partFill = (part: string): string => `var(--part-${part})`;
const partEdge = (part: string): string => `var(--edge-${part})`;

function Motif({ shape }: { shape: MotifShape }) {
  const drawn = { fill: partFill(shape.part), stroke: shape.line > 0 ? partFill("white") : "none", strokeWidth: shape.line };
  const raised = { fill: "none", stroke: partEdge(shape.part), strokeWidth: 0.7 };
  const inner = { ...shape, r: Math.max(0.5, shape.r - shape.line / 2 - 0.8) };
  if (shape.form === "round") {
    return (
      <>
        <circle cx={shape.x} cy={shape.y} r={shape.r} {...drawn} />
        <circle cx={shape.x} cy={shape.y} r={inner.r} {...raised} />
      </>
    );
  }
  return (
    <>
      <path d={shapePath(shape)} {...drawn} />
      <path d={shapePath(inner)} {...raised} />
    </>
  );
}

function CellSymbol() {
  const side = CELL_UNITS - 2 * CELL_RULE.inset;
  return (
    <symbol id={CELL} viewBox={`0 0 ${CELL_UNITS} ${CELL_UNITS}`}>
      <rect x={CELL_RULE.inset} y={CELL_RULE.inset} width={side} height={side} fill="none" stroke={partFill("white")} strokeWidth={CELL_RULE.width} />
      {CELL_SHAPES.map((shape, index) => (
        <Motif key={index} shape={shape} />
      ))}
    </symbol>
  );
}

function EdgeSymbol() {
  const [outer, inner] = BORDER_RULES;
  return (
    <symbol id={EDGE} viewBox={`0 0 ${CLOTH_UNITS} ${CLOTH_UNITS}`}>
      <path d={`M0 0H${CLOTH_UNITS}L${CLOTH_UNITS - BORDER_UNITS} ${BORDER_UNITS}H${BORDER_UNITS}Z`} fill={partFill("red")} />
      <path d={`M${outer.inset} ${outer.inset}H${CLOTH_UNITS - outer.inset}`} stroke={partFill("white")} strokeWidth={outer.width} />
      <path d={`M${inner.inset} ${inner.inset}H${CLOTH_UNITS - inner.inset}`} stroke={partFill("white")} strokeWidth={inner.width} />
      {TILES.map((tile) => (
        <g key={tile} transform={`translate(${tile} 0)`}>
          {BORDER_SHAPES.map((shape, index) => (
            <Motif key={index} shape={shape} />
          ))}
        </g>
      ))}
    </symbol>
  );
}

export function ClothSymbols() {
  const middle = CLOTH_UNITS / 2;
  return (
    <svg className="kv-making-symbols" aria-hidden focusable="false">
      <CellSymbol />
      <EdgeSymbol />
      <pattern id={WEAVE} width="3" height="3" patternUnits="userSpaceOnUse">
        <path d="M0 0.4H3M0.4 0V3" stroke="var(--ink-1)" strokeWidth="0.5" strokeOpacity="0.07" />
      </pattern>
      <symbol id={CLOTH} viewBox={`0 0 ${CLOTH_UNITS} ${CLOTH_UNITS}`}>
        <rect width={CLOTH_UNITS} height={CLOTH_UNITS} fill={partFill("ground")} />
        {REPEATS.flatMap((row) =>
          REPEATS.map((column) => <use key={`${row}-${column}`} href={`#${CELL}`} x={BORDER_UNITS + column * CELL_UNITS} y={BORDER_UNITS + row * CELL_UNITS} width={CELL_UNITS} height={CELL_UNITS} />)
        )}
        {TURNS.map((turn) => (
          <g key={turn} transform={`rotate(${turn} ${middle} ${middle})`}>
            <use href={`#${EDGE}`} width={CLOTH_UNITS} height={CLOTH_UNITS} />
          </g>
        ))}
        <rect width={CLOTH_UNITS} height={CLOTH_UNITS} fill={`url(#${WEAVE})`} />
      </symbol>
    </svg>
  );
}

function surfaceStyle(surface: MakingSurface): CSSProperties {
  return Object.fromEntries(Object.entries(surface).flatMap(([part, paint]) => [[`--part-${part}`, `var(--${paint.token})`], [`--edge-${part}`, paint.raised ? "var(--ink-3)" : "transparent"]])) as CSSProperties;
}

export function ClothSwatch({ token }: { token: string }) {
  return (
    <svg viewBox="0 0 24 24" className="kv-making-swatch" aria-hidden focusable="false">
      <rect width="24" height="24" fill={`var(--${token})`} />
      <path d="M0 6H24M0 12H24M0 18H24M6 0V24M12 0V24M18 0V24" stroke="var(--ink-1)" strokeOpacity="0.16" />
    </svg>
  );
}

export function ClothStill({ state }: { state: MakingState }) {
  return (
    <svg className="kv-making-picture" viewBox={`0 0 ${CLOTH_UNITS} ${CLOTH_UNITS}`} style={surfaceStyle(state.surface)} aria-hidden focusable="false">
      <use href={`#${CLOTH}`} width={CLOTH_UNITS} height={CLOTH_UNITS} />
    </svg>
  );
}
