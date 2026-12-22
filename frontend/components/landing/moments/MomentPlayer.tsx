"use client";

import { useId, type CSSProperties, type RefObject } from "react";

import { PlatePicture } from "@/components/editorial/Plate";
import { frameOf, type MomentStep } from "@/components/landing/moments/resolveMoment";
import type { MomentSteps } from "@/components/landing/moments/useMomentSteps";
import { buttonLook } from "@/components/ui/button";

const SIZES = "(min-width: 1024px) 600px, 100vw";

function lightAt({ x, y, width, height }: NonNullable<MomentStep["focus"]>): CSSProperties {
  return { insetInlineStart: `${x}%`, insetBlockStart: `${y}%`, width: `${width}%`, height: `${height}%` };
}

export function MomentPicture({ steps, player, watched }: { steps: readonly MomentStep[]; player: MomentSteps; watched: RefObject<HTMLDivElement | null> }) {
  const current = steps[player.at];
  const rest = steps[steps.length - 1];
  const pictures = [...new Map(steps.map((step) => [step.src, step])).values()];
  const { ratio, width } = frameOf(steps);
  return (
    <div ref={watched} className="kv-moment-frame" style={{ aspectRatio: ratio, maxInlineSize: width }}>
      {pictures.map((step) => {
        const shown = step.src === current.src;
        if (!player.armed && step.src !== rest.src) return null;
        return (
          <div key={step.src} className="kv-moment-layer" data-shown={shown ? "" : undefined} aria-hidden={shown ? undefined : true}>
            <PlatePicture alt={step.alt} sources={{ src: step.src, largest: step.src, sizes: SIZES }} priority />
          </div>
        );
      })}
      {current.focus ? (
        <span className="kv-moment-light" style={lightAt(current.focus)} aria-hidden>
          <b>{player.at + 1}</b>
        </span>
      ) : null}
    </div>
  );
}

export function MomentRail({ name, steps, player }: { name: string; steps: readonly MomentStep[]; player: MomentSteps }) {
  const statusId = useId();
  const current = steps[player.at];
  return (
    <div className="kv-moment-rail">
      <div className="kv-vat-row">
        <ol className="kv-steps" aria-label={`Steps of ${name}`}>
          {steps.map((step, index) => (
            <li key={step.label} aria-current={index === player.at ? "step" : undefined}>
              <button type="button" className="kv-moment-step" aria-pressed={index === player.at} onClick={() => player.show(index)}>
                <b>{index + 1}</b>
                <span>{step.label}</span>
              </button>
            </li>
          ))}
        </ol>
        <button type="button" onClick={player.toggle} aria-pressed={player.playing} aria-describedby={statusId} {...buttonLook({ variant: "text", size: "sm" })}>
          {player.playing ? "Pause" : "Play"}
        </button>
      </div>
      <p className="sr-only" id={statusId} role="status" aria-live={player.playing ? "off" : "polite"}>
        {`${current.label}: ${current.alt}`}
      </p>
    </div>
  );
}
