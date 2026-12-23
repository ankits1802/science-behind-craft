import { useId } from "react";

import type { ChangeDrawing } from "@/lib/scienceChange";

type Mould = Extract<ChangeDrawing, { kind: "wax-mould" | "mirror-mould" }>;

const METAL = "var(--ink-2)";
const CLAY = "color-mix(in srgb, var(--dye-river-soil) 45%, var(--raised))";
const SILVER_GREY = "color-mix(in srgb, black 30%, white)";
const DISC_EDGE = "color-mix(in srgb, black 72%, white)";
const BELL = "M120 96 C168 96 176 140 178 176 C180 200 188 214 194 226 H46 C52 214 60 200 62 176 C64 140 72 96 120 96 Z M120 112 C84 112 80 148 78 178 C76 200 72 214 70 226 H170 C168 214 164 200 162 178 C160 148 156 112 120 112 Z";
const BLOCK = "M28 238 V120 C28 84 60 66 98 62 L84 22 H156 L142 62 C180 66 212 84 212 120 V238 Z";
const FUNNEL = "M92 28 H148 L127 74 V100 H113 V74 Z";

function WaxMould({ stage, hatch, strata }: { stage: Mould["stage"]; hatch: string; strata: string }) {
  if (stage === "out") {
    return (
      <>
        <path d={BELL} fill={METAL} fillRule="evenodd" stroke="var(--ink-1)" strokeWidth="1.4" />
        {["M14 262 L46 240 L66 266 L34 282 Z", "M176 268 L204 238 L230 262 L212 284 Z", "M82 284 L104 256 L136 262 L150 286 Z", "M14 96 L34 74 L46 102 L26 122 Z", "M198 82 L222 70 L228 104 L208 112 Z"].map((d) => (
          <g key={d}>
            <path d={d} fill={CLAY} stroke="var(--ink-1)" strokeWidth="1.2" strokeLinejoin="round" />
            <path d={d} fill={strata} />
          </g>
        ))}
      </>
    );
  }
  const poured = stage === "pour";
  return (
    <>
      <path d={BLOCK} fill={CLAY} stroke="var(--ink-1)" strokeWidth="1.4" strokeLinejoin="round" />
      <path d={BLOCK} fill={strata} />
      <path d={FUNNEL} fill={poured ? METAL : "var(--raised)"} stroke="var(--ink-1)" strokeWidth="1.2" />
      <path d={BELL} fill={poured ? METAL : "var(--raised)"} fillRule="evenodd" stroke="var(--ink-1)" strokeWidth="1.2" />
      {poured ? <path d="M116 0 H125 V34 H116 Z" fill={METAL} /> : <path d={BELL} fill={hatch} fillRule="evenodd" />}
    </>
  );
}

function MirrorMould({ stage, strata }: { stage: Mould["stage"]; strata: string }) {
  if (stage === "out") {
    return (
      <>
        <ellipse cx="124" cy="152" rx="70" ry="92" fill={DISC_EDGE} />
        <ellipse cx="118" cy="150" rx="70" ry="92" fill={SILVER_GREY} stroke="var(--ink-1)" strokeWidth="1.4" />
        <path d="M76 116 q14 -26 42 -34 M82 190 q20 24 48 26" fill="none" stroke={DISC_EDGE} strokeOpacity=".5" strokeWidth="1.2" />
      </>
    );
  }
  const poured = stage === "pour";
  return (
    <g transform={poured ? undefined : "rotate(180 120 150)"}>
      <path d="M64 16 H176 V66 C176 92 146 96 140 112 C156 130 158 252 140 284 H100 C82 252 84 130 100 112 C94 96 64 92 64 66 Z" fill={CLAY} stroke="var(--ink-1)" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M64 16 H176 V66 C176 92 146 96 140 112 C156 130 158 252 140 284 H100 C82 252 84 130 100 112 C94 96 64 92 64 66 Z" fill={strata} />
      <path d="M80 32 H160 V62 C160 78 128 84 125 100 V268 H115 V100 C112 84 80 78 80 62 Z" fill="var(--raised)" stroke="var(--ink-1)" strokeWidth="1.2" />
      {poured ? (
        <path d="M80 56 H160 V62 C160 78 128 84 125 100 V268 H115 V100 C112 84 80 78 80 62 Z" fill={METAL} />
      ) : (
        ["M88 36 l14 2 l-4 14 l-13 -3 Z", "M106 34 l15 5 l-7 12 l-11 -4 Z", "M126 36 l12 -2 l5 13 l-14 4 Z", "M146 36 l11 4 l-3 14 l-10 -5 Z", "M102 56 l12 0 l-1 11 l-11 -2 Z", "M122 55 l14 2 l-5 11 l-10 -3 Z"].map((d) => <path key={d} d={d} fill={METAL} stroke="var(--ink-1)" strokeWidth=".8" />)
      )}
    </g>
  );
}

export function MouldDrawing({ drawing }: { drawing: Mould }) {
  const id = `mould${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg viewBox={drawing.kind === "wax-mould" ? "8 -4 224 296" : "44 4 152 292"} preserveAspectRatio="xMidYMid meet" className="kv-change-art" aria-hidden focusable="false">
      <defs>
        <pattern id={`${id}h`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 3 H6" stroke="var(--ink-2)" strokeWidth="1.2" />
        </pattern>
        <pattern id={`${id}t`} width="12" height="9" patternUnits="userSpaceOnUse">
          <path d="M1 3 H6 M7 7.5 H11" stroke="var(--ink-1)" strokeOpacity=".3" strokeWidth=".9" />
        </pattern>
      </defs>
      {drawing.kind === "wax-mould" ? <WaxMould stage={drawing.stage} hatch={`url(#${id}h)`} strata={`url(#${id}t)`} /> : <MirrorMould stage={drawing.stage} strata={`url(#${id}t)`} />}
    </svg>
  );
}

export function CastDisc() {
  return (
    <svg viewBox="32 40 178 222" preserveAspectRatio="xMidYMid meet" className="kv-change-art" aria-hidden focusable="false">
      <ellipse cx="124" cy="153" rx="78" ry="98" fill={DISC_EDGE} />
      <ellipse cx="118" cy="150" rx="78" ry="98" fill={SILVER_GREY} stroke="var(--ink-1)" strokeWidth="1.4" />
      {[0, 1, 2, 3, 4, 5, 6].map((line) => (
        <path key={line} d={`M${62 + line * 4} ${92 + line * 19} q52 ${line % 2 ? 9 : -9} 98 ${line % 2 ? -4 : 5}`} fill="none" stroke={DISC_EDGE} strokeOpacity=".45" strokeWidth="1.1" />
      ))}
    </svg>
  );
}
