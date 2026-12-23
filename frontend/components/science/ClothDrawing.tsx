import { useId } from "react";

import { starPoints } from "@/components/artkit/motifs";
import type { ChangeDrawing, ClothMark } from "@/lib/scienceChange";

type Cloth = Extract<ChangeDrawing, { kind: "cloth" }>;

const ROW_HEIGHT = 74;
const ROWS = 5;
const COLUMN_WIDTH = 78;
const COLUMNS = [-3, -2, -1, 0, 1, 2, 3];
const PETALS = [0, 60, 120, 180, 240, 300];
const FOLDS = [-150, -95, -52, -8, 38, 84, 130, 176, 222, 270, 318, 360];
const DIAGONALS = [
  [-30, -30],
  [30, -30],
  [-30, 30],
  [30, 30]
] as const;
const TRAIL = [
  [-21, -16],
  [-28, -4],
  [-29, 10],
  [-23, 23],
  [-12, 32]
] as const;
const DOTS = [
  [0, -24],
  [-12, -12],
  [12, -12],
  [-24, 0],
  [0, 0],
  [24, 0],
  [-12, 12],
  [12, 12],
  [0, 24]
] as const;

function Shape({ motif, ground }: { motif: ClothMark["motif"]; ground: string }) {
  if (motif === "star") {
    return (
      <>
        <polygon points={starPoints(0, 0, 29, 17)} />
        <polygon points={starPoints(0, 0, 17, 9)} fill={ground} />
        <circle r="5" />
        {DIAGONALS.map(([x, y]) => (
          <circle key={`${x} ${y}`} cx={x} cy={y} r="2.6" />
        ))}
      </>
    );
  }
  if (motif === "paisley") {
    return (
      <>
        <path d="M-3 28 C-25 26 -27 0 -9 -13 C3 -22 16 -20 15 -31 C29 -12 26 25 -3 28 Z" />
        <path d="M-3 21 C-18 19 -19 2 -6 -7 C2 -12 9 -12 13 -17 C18 -2 15 20 -3 21 Z" fill={ground} />
        <path d="M-3 16 C-12 14 -13 4 -4 -2 C2 -5 7 -6 10 -9 C12 2 9 15 -3 16 Z" />
        <circle cx="-1" cy="7" r="2.6" fill={ground} />
        {TRAIL.map(([x, y]) => (
          <circle key={`${x} ${y}`} cx={x} cy={y} r="2.1" />
        ))}
      </>
    );
  }
  return (
    <>
      {PETALS.map((angle) => (
        <g key={angle} transform={`translate(0 -8) rotate(${angle})`}>
          <path d="M0 -4 C9 -9 9 -19 0 -24 C-9 -19 -9 -9 0 -4 Z" />
          <path d="M0 -9 C3 -12 3 -16 0 -19 C-3 -16 -3 -12 0 -9 Z" fill={ground} />
        </g>
      ))}
      <circle cy="-8" r="3.4" />
      <path d="M-1.4 14 H1.4 C1 20 1 26 0 32 C-1 26 -1 20 -1.4 14 Z" />
      <path d="M1 29 C8 28 15 23 18 14 C9 15 2 20 1 29 Z M-1 29 C-8 28 -15 23 -18 14 C-9 15 -2 20 -1 29 Z" />
    </>
  );
}

function Knots({ tied, colour }: { tied: boolean; colour: string }) {
  return (
    <>
      {DOTS.map(([x, y]) => (
        <g key={`${x} ${y}`} transform={`translate(${x} ${y})`}>
          {tied ? (
            <>
              <path d="M-9 0 H9 M0 -9 V9 M-6 -6 L6 6 M6 -6 L-6 6" stroke="var(--ink-1)" strokeOpacity=".35" strokeWidth=".8" />
              <circle r="4.6" fill={colour} stroke="var(--dye-lime-edge)" strokeWidth="2.2" />
              <circle r="5.8" fill="none" stroke="black" strokeOpacity=".5" strokeWidth=".6" />
            </>
          ) : (
            <circle r="4.6" fill="none" stroke={colour} strokeWidth="3.4" />
          )}
        </g>
      ))}
    </>
  );
}

function Mark({ mark, ground }: { mark: ClothMark; ground: string }) {
  if (mark.motif === "cluster") return <Knots tied={mark.style === "knot"} colour={mark.colour ?? ground} />;
  if (mark.style === "unseen") {
    return (
      <g fill="none" stroke="black" strokeOpacity=".5" strokeWidth="1.1" strokeDasharray="3 3">
        <Shape motif={mark.motif} ground="none" />
      </g>
    );
  }
  if (mark.style === "line") {
    return (
      <g fill="none" stroke={mark.colour} strokeWidth="3.6" strokeLinejoin="round">
        <Shape motif={mark.motif} ground="none" />
      </g>
    );
  }
  return (
    <g fill={mark.colour}>
      <Shape motif={mark.motif} ground={ground} />
    </g>
  );
}

export function ClothDrawing({ drawing }: { drawing: Cloth }) {
  const id = `cloth${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const { ground, marks } = drawing;
  return (
    <svg viewBox="0 0 240 300" preserveAspectRatio="xMidYMid slice" className="kv-change-art" aria-hidden focusable="false">
      <defs>
        <pattern id={`${id}w`} width="2.4" height="2.4" patternUnits="userSpaceOnUse">
          <path d="M0 .6 H2.4 M.6 0 V2.4" stroke="black" strokeOpacity=".06" strokeWidth=".5" />
          <path d="M0 1.8 H2.4 M1.8 0 V2.4" stroke="white" strokeOpacity=".09" strokeWidth=".5" />
        </pattern>
        <pattern id={`${id}s`} width="34" height="31" patternUnits="userSpaceOnUse">
          <g fill="var(--dye-mud)" fillOpacity=".8">
            <circle cx="6" cy="8" r="2.6" />
            <circle cx="21" cy="4" r="1.6" />
            <circle cx="28" cy="18" r="2.9" />
            <circle cx="13" cy="24" r="1.9" />
          </g>
        </pattern>
        <linearGradient id={`${id}f`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="black" stopOpacity=".26" />
          <stop offset=".45" stopColor="white" stopOpacity=".12" />
          <stop offset="1" stopColor="black" stopOpacity=".06" />
        </linearGradient>
      </defs>
      <rect x="-240" y="-60" width="720" height="420" fill={ground} />
      {marks.length > 0
        ? Array.from({ length: ROWS }, (_, row) =>
            COLUMNS.map((column) => (
              <g key={`${row} ${column}`} transform={`translate(${120 + (column + (marks.length === 1 && row % 2 ? 0.5 : 0)) * COLUMN_WIDTH} ${2 + row * ROW_HEIGHT})`}>
                <Mark mark={marks[row % marks.length]} ground={ground} />
              </g>
            ))
          )
        : null}
      {drawing.sprinkled ? <rect x="-240" y="-60" width="720" height="420" fill={`url(#${id}s)`} /> : null}
      <rect x="-240" y="-60" width="720" height="420" fill={`url(#${id}w)`} />
      {drawing.hung ? FOLDS.slice(0, -1).map((x, at) => <rect key={x} x={x} y="-60" width={FOLDS[at + 1] - x} height="420" fill={`url(#${id}f)`} />) : null}
    </svg>
  );
}
