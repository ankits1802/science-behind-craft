"use client";

import type { ReactNode } from "react";

import { SpecimenLabel } from "@/components/editorial/SpecimenLabel";
import { CitedText, useCiteMaps } from "@/components/landing/CitedText";
import { HERO_SPECIMEN } from "@/components/landing/heroPicture";
import { MomentPicture, MomentRail } from "@/components/landing/moments/MomentPlayer";
import type { PhotoMoment } from "@/components/landing/moments/resolveMoment";
import { useMomentSteps } from "@/components/landing/moments/useMomentSteps";
import { TextLink } from "@/components/ui/TextLink";

export function PhotoHero({ titleId, moment, lead, days }: { titleId: string; moment: PhotoMoment; lead: ReactNode; days: ReactNode }) {
  const cite = useCiteMaps(moment.sources);
  const player = useMomentSteps(moment.steps.length);
  const step = moment.steps[player.at];
  return (
    <section className="kv-hero" data-moment={moment.slug} aria-labelledby={titleId} data-testid="landing-hero">
      <div className="kv-shell-wrap kv-hero-grid">
        {lead}
        <div className="kv-hero-side">
          <MomentPicture steps={moment.steps} frame={moment.frame} player={player} />
          <SpecimenLabel
            variant="landing"
            onPhoto
            kicker={HERO_SPECIMEN.kicker}
            family={moment.family ?? undefined}
            name={moment.name}
            nameId="landing-specimen"
            sentence={<CitedText sentence={moment.sentence} cite={cite} />}
            steps={<MomentRail name={moment.name} steps={moment.steps} player={player} />}
            place={moment.place ?? undefined}
            credit={
              <>
                Photo:{" "}
                <TextLink href={step.page} external className="font-normal text-inherit">
                  {step.credit}
                </TextLink>
              </>
            }
            className="kv-hero-label"
          />
          {days}
        </div>
      </div>
    </section>
  );
}
