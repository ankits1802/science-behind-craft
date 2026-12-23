"use client";

import { useRef, type ReactNode } from "react";

import { SpecimenLabel } from "@/components/editorial/SpecimenLabel";
import { CitedText, useCiteMaps } from "@/components/landing/CitedText";
import { HERO_SPECIMEN } from "@/components/landing/heroPicture";
import { MomentPicture, MomentRail } from "@/components/landing/moments/MomentPlayer";
import type { FilmMoment } from "@/components/landing/moments/resolveMoment";
import { useMomentFilm, type MomentFilm } from "@/components/landing/moments/useMomentFilm";
import type { FilmCredit } from "@/components/landing/moments/momentList";
import { TextLink } from "@/components/ui/TextLink";

function playState({ phase, playing, uncovered }: MomentFilm): string {
  if (phase !== "film") return phase === "still" ? "still" : "loading";
  if (playing) return "playing";
  return uncovered ? "ready" : "loading";
}

function CreditLine({ film: { credit, source } }: { film: FilmCredit }) {
  if (!source) return credit;
  return (
    <TextLink href={source} external className="font-normal text-inherit">
      {credit}
    </TextLink>
  );
}

export function FilmHero({ titleId, moment, lead, days }: { titleId: string; moment: FilmMoment; lead: (rail: ReactNode) => ReactNode; days: ReactNode }) {
  const cite = useCiteMaps(moment.sources);
  const frame = useRef<HTMLDivElement | null>(null);
  const video = useRef<HTMLVideoElement | null>(null);
  const film = useMomentFilm(moment.folder, moment.steps, { frame, video });
  const step = moment.steps[film.at];
  const rail = <MomentRail name={moment.name} steps={moment.steps} film={film} />;
  return (
    <section className="kv-hero" data-moment={moment.slug} data-play={playState(film)} aria-labelledby={titleId} data-testid="landing-hero">
      <MomentPicture folder={moment.folder} steps={moment.steps} film={film} frame={frame} video={video} />
      <div className="kv-hero-scrim" aria-hidden />
      <div className="kv-shell-wrap kv-hero-grid">
        {lead(
          <div className="kv-moment-strip" data-testid="moment-strip">
            <p className="font-ui text-caption font-semibold">{moment.name}</p>
            {rail}
          </div>
        )}
        <div className="kv-hero-side">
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
            steps={<div className="kv-moment-rail">{rail}</div>}
            gi={moment.gi ? <CitedText sentence={moment.gi} cite={cite} /> : undefined}
            place={moment.place ?? undefined}
            credit={<CreditLine film={moment.film} />}
            className="kv-hero-label"
          />
          {days}
        </div>
      </div>
    </section>
  );
}
