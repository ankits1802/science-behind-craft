"use client";

import { useId, type RefObject } from "react";

import { PHONE_FILM_MEDIA, STILL_SIZE, stillFile } from "@/components/landing/moments/filmFiles";
import type { MomentStep } from "@/components/landing/moments/resolveMoment";
import type { MomentFilm } from "@/components/landing/moments/useMomentFilm";
import { buttonLook } from "@/components/ui/button";

function Still({ folder, step, alt, first, shown }: { folder: string; step: number; alt: string; first: boolean; shown: boolean }) {
  const [width, height] = STILL_SIZE.desktop;
  return (
    <picture className="kv-moment-still" data-shown={shown ? "" : undefined} aria-hidden={shown ? undefined : true}>
      <source media={PHONE_FILM_MEDIA} srcSet={stillFile(folder, "phone", step)} width={STILL_SIZE.phone[0]} height={STILL_SIZE.phone[1]} />
      <img src={stillFile(folder, "desktop", step)} alt={alt} width={width} height={height} decoding="async" fetchPriority={first ? "high" : undefined} />
    </picture>
  );
}

export function MomentPicture({ folder, steps, film, frame }: { folder: string; steps: readonly MomentStep[]; film: MomentFilm; frame: RefObject<HTMLDivElement | null> }) {
  const rest = steps.length - 1;
  const shown = film.phase === "still" ? film.at : rest;
  return (
    <div ref={frame} className="kv-moment-film" data-testid="moment-film">
      {steps.map((step, index) => (index === rest || film.phase === "still" ? <Still key={step.label} folder={folder} step={index} alt={step.shows} first={index === rest} shown={index === shown} /> : null))}
      {film.phase === "film" && film.src ? <video ref={film.video} className="kv-moment-reel" data-uncovered={film.uncovered ? "" : undefined} src={film.src} muted playsInline preload="none" disablePictureInPicture tabIndex={-1} aria-hidden {...film.events} /> : null}
    </div>
  );
}

export function MomentRail({ name, steps, film }: { name: string; steps: readonly MomentStep[]; film: MomentFilm }) {
  const statusId = useId();
  const current = steps[film.at];
  return (
    <>
      <div className="kv-vat-row">
        <ol className="kv-steps" aria-label={`Steps of ${name}`}>
          {steps.map((step, index) => (
            <li key={step.label} aria-current={index === film.at ? "step" : undefined}>
              <button type="button" className="kv-moment-step" aria-pressed={index === film.at} onClick={() => film.show(index)}>
                <b>{index + 1}</b>
                <span>{step.label}</span>
              </button>
            </li>
          ))}
        </ol>
        <button type="button" onClick={film.toggle} aria-pressed={film.playing} aria-describedby={statusId} {...buttonLook({ variant: "text", size: "sm", className: "kv-moment-play" })}>
          {film.playing ? "Pause" : "Play"}
        </button>
      </div>
      <p className="sr-only" id={statusId} role="status" aria-live={film.playing ? "off" : "polite"}>
        {`${current.label}: ${current.shows}`}
      </p>
    </>
  );
}
