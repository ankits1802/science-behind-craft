import type { MakingInner } from "@/lib/making";
import { FIBRE, FIBRE_MARKS, FIBRE_VIEW, placedMarks, shownMarks, type FibreMark } from "@/lib/makingAjrakhFibre";

const HEXAGON = "M0 -2.6L2.3 -1.3V1.3L0 2.6L-2.3 1.3V-1.3Z";
const TRIANGLE = "M0 -2.7L2.5 1.8H-2.5Z";
const LOZENGE = "M0 -2.7L2.7 0L0 2.7L-2.7 0Z";
const NEIGHBOURS = [
  { x: 4, y: 20 },
  { x: 97, y: 24 },
  { x: 8, y: 92 },
  { x: 94, y: 90 }
] as const;

function MarkShape({ mark }: { mark: FibreMark }) {
  const look = { fill: `var(${FIBRE_MARKS[mark].token})`, stroke: "var(--dye-kut)", strokeWidth: 0.5 };
  if (mark === "tannin") return <path d={HEXAGON} {...look} />;
  if (mark === "iron") return <rect x="-1.7" y="-1.7" width="3.4" height="3.4" {...look} />;
  if (mark === "alum") return <path d={TRIANGLE} {...look} strokeWidth={0.8} />;
  if (mark === "alizarin") return <path d={LOZENGE} {...look} />;
  if (mark === "lime" || mark === "clay") return <ellipse rx="5.4" ry="4.2" {...look} strokeWidth={0.35} />;
  if (mark === "oxygen") {
    return (
      <>
        <circle cx="-1.5" r="1.9" {...look} strokeWidth={0.8} />
        <circle cx="1.5" r="1.9" {...look} strokeWidth={0.8} />
      </>
    );
  }
  return <circle r="2.3" {...look} />;
}

export function FibreLens({ inner }: { inner: MakingInner }) {
  return (
    <svg className="kv-making-fibre" viewBox={`${FIBRE_VIEW.x} ${FIBRE_VIEW.y} ${FIBRE_VIEW.side} ${FIBRE_VIEW.side}`} aria-hidden focusable="false">
      <rect x={FIBRE_VIEW.x} y={FIBRE_VIEW.y} width={FIBRE_VIEW.side} height={FIBRE_VIEW.side} fill="var(--sunk)" />
      {NEIGHBOURS.map((fibre) => (
        <ellipse key={fibre.x} cx={fibre.x} cy={fibre.y} rx={FIBRE.across * 0.72} ry={FIBRE.down * 0.72} fill="var(--dye-cloth)" stroke="var(--rule-strong)" strokeWidth="0.6" />
      ))}
      <ellipse cx={FIBRE.x} cy={FIBRE.y} rx={FIBRE.across} ry={FIBRE.down} fill="var(--dye-cloth)" stroke="var(--dye-kut)" strokeWidth="0.9" />
      <path d={`M${FIBRE.x - 11} ${FIBRE.y}Q${FIBRE.x} ${FIBRE.y - 4} ${FIBRE.x + 11} ${FIBRE.y}`} fill="none" stroke="var(--rule-strong)" strokeWidth="1.6" strokeLinecap="round" />
      {placedMarks(inner.marks).map((placed) => (
        <g key={placed.key} className="kv-making-mark" data-shown={placed.shown} style={{ transform: `translate(${placed.x}px, ${placed.y}px)` }}>
          <MarkShape mark={placed.mark} />
        </g>
      ))}
    </svg>
  );
}

export function FibreKey({ inner }: { inner: MakingInner }) {
  return (
    <ul className="kv-making-key" data-testid="making-inner-key">
      {shownMarks(inner.marks).map((mark) => (
        <li key={mark}>
          <svg viewBox="-6.5 -5 13 10" className="kv-making-glyph" aria-hidden focusable="false">
            <MarkShape mark={mark} />
          </svg>
          {FIBRE_MARKS[mark].name}
        </li>
      ))}
    </ul>
  );
}
