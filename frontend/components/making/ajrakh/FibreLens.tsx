import type { CSSProperties } from "react";

import { FIBRE, FIBRE_LABELS, FIBRE_MARKS, FIBRE_VIEW, markSpot, placedMarks, shownMarks, SLOT_POINTS, type FibreLabel, type FibreMark } from "@/components/making/ajrakh/fibre";
import type { MakingInner, MakingSurface } from "@/lib/making";

const HEXAGON = "M0 -3.4L3 -1.7V1.7L0 3.4L-3 1.7V-1.7Z";
const TRIANGLE = "M0 -3.5L3.2 2.4H-3.2Z";
const LOZENGE = "M0 -3.6L3.6 0L0 3.6L-3.6 0Z";
const TOP = FIBRE.y - FIBRE.down;
const BOTTOM = FIBRE.y + FIBRE.down;
const BODY = `M-2 ${TOP}H${FIBRE.x}A${FIBRE.across} ${FIBRE.down} 0 0 0 ${FIBRE.x} ${BOTTOM}H-2Z`;
const TWISTS = [2, 13, 24] as const;
const CLOSED: CSSProperties = { opacity: 0 };
const HIDDEN: CSSProperties = { display: "none" };

function MarkShape({ mark }: { mark: FibreMark }) {
  const look = { fill: `var(${FIBRE_MARKS[mark].token})`, stroke: "var(--dye-kut)", strokeWidth: 0.6 };
  if (mark === "black") return <ellipse rx="9.4" ry="7.6" fill={look.fill} />;
  if (mark === "ring") return <path d="M0 -4.4L3.8 -2.2V2.2L0 4.4L-3.8 2.2V-2.2Z" fill="none" stroke={look.fill} strokeWidth="1.3" />;
  if (mark === "tannin") return <path d={HEXAGON} {...look} />;
  if (mark === "iron") return <rect x="-2.4" y="-2.4" width="4.8" height="4.8" {...look} />;
  if (mark === "alum") return <path d={TRIANGLE} {...look} strokeWidth={0.9} />;
  if (mark === "alizarin") return <path d={LOZENGE} {...look} />;
  if (mark === "lime" || mark === "clay") return <ellipse rx="6.6" ry="5" {...look} strokeWidth={0.4} />;
  if (mark === "oxygen") {
    return (
      <>
        <circle cx="-1.9" r="2.4" {...look} strokeWidth={0.9} />
        <circle cx="1.9" r="2.4" {...look} strokeWidth={0.9} />
      </>
    );
  }
  return <circle r="3.1" {...look} />;
}

function Thread({ colour }: { colour: string }) {
  return (
    <g data-thread="" style={{ "--thread": colour } as CSSProperties}>
      <path d={BODY} fill="var(--thread)" stroke="var(--dye-kut)" strokeWidth="0.8" />
      {TWISTS.map((x) => (
        <path key={x} d={`M${x} ${TOP}C${x + 14} ${TOP + 18} ${x - 6} ${BOTTOM - 18} ${x + 8} ${BOTTOM}`} fill="none" stroke="var(--dye-kut)" strokeWidth="0.7" strokeOpacity="0.45" />
      ))}
      <ellipse cx={FIBRE.x} cy={FIBRE.y} rx={FIBRE.across} ry={FIBRE.down} fill="var(--thread)" stroke="var(--dye-kut)" strokeWidth="0.8" />
      <ellipse cx={FIBRE.x} cy={FIBRE.y} rx={FIBRE.across - 2.6} ry={FIBRE.down - 2.6} fill="color-mix(in srgb, var(--thread) 24%, var(--dye-cloth))" />
    </g>
  );
}

function leader({ mark, slot, copy }: FibreLabel): string {
  const [x, y] = markSpot(mark, copy);
  return `M${SLOT_POINTS[slot].join(" ")}L${x.toFixed(1)} ${y.toFixed(1)}`;
}

export function FibreLens({ inner, surface }: { inner: MakingInner | null; surface: MakingSurface }) {
  const acts = inner?.acts ?? [];
  const resting = placedMarks(acts, acts.length - 1);
  const there = new Set(resting.filter((placed) => placed.shown > 0).map((placed) => placed.key));
  const shownStyle = ({ mark, copy }: FibreLabel): CSSProperties => (there.has(`${mark}-${copy}`) ? {} : HIDDEN);
  return (
    <div className="kv-making-window" data-inner="" data-large={inner?.large ?? false} style={inner ? undefined : CLOSED}>
      <svg viewBox={`0 0 ${FIBRE_VIEW} ${FIBRE_VIEW}`} aria-hidden focusable="false">
        <Thread colour={`var(--${surface[inner?.part ?? "ground"].token})`} />
        {resting.map((placed) => (
          <g key={placed.key} data-mark={placed.key} style={{ transform: `translate(${placed.x}px, ${placed.y}px)`, ...(placed.shown > 0 ? {} : HIDDEN) }}>
            <MarkShape mark={placed.mark} />
          </g>
        ))}
        {FIBRE_LABELS.map((label) => (
          <path key={label.key} data-label={`${label.key}-line`} d={leader(label)} stroke="var(--dye-kut)" strokeWidth="0.7" style={shownStyle(label)} />
        ))}
      </svg>
      {FIBRE_LABELS.map((label) => (
        <span key={label.key} data-label={label.key} data-slot={label.slot} className="kv-making-label" style={shownStyle(label)}>
          {label.text}
        </span>
      ))}
      <p className="kv-making-place" data-place="">
        {inner?.place ?? ""}
      </p>
    </div>
  );
}

export function FibreKey({ inner }: { inner: MakingInner }) {
  return (
    <ul className="kv-making-key" data-testid="making-inner-key">
      {shownMarks(inner.acts.at(-1) ?? {}).map((mark) => (
        <li key={mark}>
          <svg viewBox="-9.75 -7.5 19.5 15" className="kv-making-glyph" aria-hidden focusable="false">
            <rect x="-9.75" y="-7.5" width="19.5" height="15" fill="var(--dye-cloth)" />
            <MarkShape mark={mark} />
          </svg>
          {FIBRE_MARKS[mark].name}
        </li>
      ))}
    </ul>
  );
}
