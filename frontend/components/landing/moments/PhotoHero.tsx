"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";

import { SpecimenLabel } from "@/components/editorial/SpecimenLabel";
import { CitedText, useCiteMaps } from "@/components/landing/CitedText";
import { HERO_SPECIMEN } from "@/components/landing/heroPicture";
import { MomentPicture, MomentRail } from "@/components/landing/moments/MomentPlayer";
import { frameOf, type PhotoMoment } from "@/components/landing/moments/resolveMoment";
import { useMomentSteps } from "@/components/landing/moments/useMomentSteps";
import { TextLink } from "@/components/ui/TextLink";

function playState(ready: boolean, playing: boolean): string {
  if (!ready) return "loading";
  return playing ? "playing" : "ready";
}

export function PhotoHero({ titleId, moment, lead, days }: { titleId: string; moment: PhotoMoment; lead: ReactNode; days: ReactNode }) {
  const cite = useCiteMaps(moment.sources);
  const frame = useRef<HTMLDivElement | null>(null);
  const player = useMomentSteps(moment.steps.length, frame);
  const step = moment.steps[player.at];
  const shape = { "--kv-ratio": frameOf(moment.steps).ratio } as CSSProperties;
  const credit = (
    <>
      Photo:{" "}
      <TextLink href={step.page} external className="font-normal text-inherit">
        {step.credit}
      </TextLink>
    </>
  );
  return (
    <section className="kv-hero" data-moment={moment.slug} data-play={playState(player.ready, player.playing)} aria-labelledby={titleId} data-testid="landing-hero">
      <div className="kv-shell-wrap kv-hero-grid">
        {lead}
        <div className="kv-hero-side">
          <div className="kv-moment-card" style={shape}>
            <div className="kv-moment-plate">
              <MomentPicture steps={moment.steps} player={player} watched={frame} />
              <MomentRail name={moment.name} steps={moment.steps} player={player} />
              <p className="kv-moment-caption font-ui text-caption" data-testid="moment-caption">
                <span className="font-semibold">{[moment.name, moment.place].filter(Boolean).join(" · ")}</span>
                <span>{credit}</span>
              </p>
            </div>
            <SpecimenLabel
              variant="landing"
              onPhoto
              kicker={HERO_SPECIMEN.kicker}
              family={moment.family ?? undefined}
              name={moment.name}
              nameId="landing-specimen"
              sentence={
                <span className="kv-moment-sentences">
                  {moment.sentences.map((sentence) => (
                    <span key={sentence.id} className="kv-moment-sentence" data-current={sentence.id === step.sentenceId ? "" : undefined}>
                      <CitedText sentence={sentence} cite={cite} />
                    </span>
                  ))}
                </span>
              }
              place={moment.place ?? undefined}
              credit={<span className="kv-moment-label-credit">{credit}</span>}
              className="kv-hero-label"
            />
          </div>
          {days}
        </div>
      </div>
    </section>
  );
}
