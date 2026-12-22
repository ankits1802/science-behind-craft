"use client";

import { useId } from "react";

import { PlatePicture } from "@/components/editorial/Plate";
import type { MomentStep } from "@/components/landing/moments/resolveMoment";
import type { MomentSteps } from "@/components/landing/moments/useMomentSteps";
import { TextLink } from "@/components/ui/TextLink";

const SIZES = "(min-width: 1024px) 560px, 100vw";

export function MomentPicture({ steps, frame, player }: { steps: readonly MomentStep[]; frame: string; player: MomentSteps }) {
  return (
    <div className="kv-moment-frame" style={{ aspectRatio: frame }}>
      {steps.map((step, index) => {
        const shown = index === player.at;
        if (!shown && !player.armed) return null;
        return (
          <div key={step.src} className="kv-moment-layer" data-shown={shown ? "" : undefined} aria-hidden={shown ? undefined : true}>
            <PlatePicture alt={step.alt} sources={{ src: step.src, largest: step.src, sizes: SIZES }} priority={!player.armed} />
          </div>
        );
      })}
    </div>
  );
}

export function MomentRail({ name, steps, player }: { name: string; steps: readonly MomentStep[]; player: MomentSteps }) {
  const statusId = useId();
  const current = steps[player.at];
  return (
    <>
      <div className="kv-vat-row">
        <ol className="kv-steps" aria-label={`Steps of ${name}`}>
          {steps.map((step, index) => (
            <li key={step.src} aria-current={index === player.at ? "step" : undefined}>
              <button type="button" className="kv-moment-step" aria-pressed={index === player.at} onClick={() => player.show(index)}>
                <b>{index + 1}</b>
                <span>{step.label}</span>
              </button>
            </li>
          ))}
        </ol>
        <TextLink onClick={player.play} describedBy={statusId} className="kv-vat-again">
          Play
        </TextLink>
      </div>
      <p className="sr-only" id={statusId} role="status">
        {`${current.label}: ${current.alt}`}
      </p>
    </>
  );
}
