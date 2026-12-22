"use client";

import { useEffect, useRef, useState } from "react";

import { useAuth } from "@/components/AuthProvider";
import { SpecimenLabel } from "@/components/editorial/SpecimenLabel";
import { CitedText, useCiteMaps } from "@/components/landing/CitedText";
import { HERO_SPECIMEN, HeroCredit, HeroPhoto } from "@/components/landing/heroPicture";
import type { LandingStat } from "@/components/landing/landingCollection";
import type { LandingContent } from "@/components/landing/landingContent";
import { MomentDaysNav } from "@/components/landing/moments/MomentDaysNav";
import type { MomentDays } from "@/components/landing/moments/momentLinks";
import { MomentPicture, MomentRail } from "@/components/landing/moments/MomentPlayer";
import type { PhotoMoment } from "@/components/landing/moments/resolveMoment";
import { useMomentSteps } from "@/components/landing/moments/useMomentSteps";
import { VAT_PLAYED_KEY, VatSteps } from "@/components/landing/VatSteps";
import { useVatMoment } from "@/components/motion/useVatMoment";
import { ActionGroup } from "@/components/ui/ActionGroup";
import { buttonLook } from "@/components/ui/button";
import { SiteLink } from "@/components/ui/SiteLink";
import { TextLink } from "@/components/ui/TextLink";

export const HERO_TITLE_ID = "landing-title";

export const ATLAS_HREF = "/crafts";
export const ACCESS_LINE = "Reading is open to everyone.";
export const ACCESS_LINK = "Request access to ask questions and contribute";

export function fieldsLine(craftCount: number | null): string {
  const reach = craftCount === null ? "India’s crafts" : `${craftCount.toLocaleString("en-IN")} ${craftCount === 1 ? "craft" : "crafts"}`;
  return `Sixteen fields across ${reach}, from materials and chemistry to ecology, history, design and policy. Every sentence opens to its source’s own words.`;
}

function usePhotoShown(host: React.RefObject<HTMLElement | null>): boolean {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const image = host.current?.querySelector("img");
    if (!image) return;
    if (image.complete) {
      setShown(true);
      return;
    }
    const done = () => setShown(true);
    image.addEventListener("load", done, { once: true });
    return () => image.removeEventListener("load", done);
  }, [host]);
  return shown;
}

function HeroActions() {
  const { user } = useAuth();
  if (user) {
    return (
      <ActionGroup align="start" className="kv-hero-actions">
        <SiteLink href="/ask" {...buttonLook({ variant: "primary", onPhoto: true })}>
          Start asking
        </SiteLink>
        <SiteLink href={ATLAS_HREF} {...buttonLook({ variant: "quiet", onPhoto: true })}>
          Explore the crafts
        </SiteLink>
      </ActionGroup>
    );
  }
  return (
    <>
      <ActionGroup align="start" className="kv-hero-actions">
        <SiteLink href={ATLAS_HREF} {...buttonLook({ variant: "primary", onPhoto: true })}>
          Explore the crafts
        </SiteLink>
        <SiteLink href="/login" {...buttonLook({ variant: "quiet", onPhoto: true })}>
          Sign in
        </SiteLink>
      </ActionGroup>
      <p className="kv-hero-access font-ui text-label">
        {ACCESS_LINE}{" "}
        <SiteLink href="/signup" className="kv-hero-access-link">
          {ACCESS_LINK}
        </SiteLink>
      </p>
    </>
  );
}

function HeroLedger({ stats }: { stats: readonly LandingStat[] }) {
  return (
    <dl className="kv-hero-ledger" data-testid="landing-stats">
      {stats.map((stat) => (
        <div key={stat.key} data-testid="landing-stat">
          <dt>{stat.label}</dt>
          <dd>{stat.value.toLocaleString("en-IN")}</dd>
        </div>
      ))}
    </dl>
  );
}

function HeroText({ craftCount, stats }: { craftCount: number | null; stats: readonly LandingStat[] | null }) {
  return (
    <div className="kv-hero-in kv-on-photo">
      <p className="kicker kv-hero-kicker">Science behind craft</p>
      <h1 id={HERO_TITLE_ID} className="kv-hero-title font-headline text-hero lining-nums">
        The science in India’s crafts, <em>sourced to the sentence.</em>
      </h1>
      <p className="kv-hero-dek font-reading text-lede">{fieldsLine(craftCount)}</p>
      <HeroActions />
      {stats?.length ? <HeroLedger stats={stats} /> : null}
    </div>
  );
}

type HeroProps = { craftCount: number | null; content: LandingContent; stats: readonly LandingStat[] | null; days: MomentDays | null };

function VatHero({ craftCount, content, stats, days }: HeroProps) {
  const cite = useCiteMaps(content.sources);
  const host = useRef<HTMLElement | null>(null);
  const shown = usePhotoShown(host);
  const vat = useVatMoment({ autoplayKey: shown ? VAT_PLAYED_KEY : undefined });
  return (
    <section ref={host} className="kv-hero" data-vat-phase={vat.phase} aria-labelledby={HERO_TITLE_ID} data-testid="landing-hero">
      <HeroPhoto priority />
      <div className="vat-tint kv-hero-tint" aria-hidden />
      <div className="kv-hero-scrim" aria-hidden />
      <div className="kv-shell-wrap kv-hero-grid">
        <HeroText craftCount={craftCount} stats={stats} />
        <div className="kv-hero-side">
          <SpecimenLabel
            variant="landing"
            onPhoto
            kicker={HERO_SPECIMEN.kicker}
            family={content.family ?? undefined}
            name={content.name}
            nameId="landing-specimen"
            sentence={content.vat ? <CitedText sentence={content.vat} cite={cite} /> : undefined}
            steps={<VatSteps phase={vat.phase} onPlay={vat.play} />}
            gi={content.gi ? <CitedText sentence={content.gi} cite={cite} /> : undefined}
            place={content.place ?? undefined}
            credit={<HeroCredit />}
            className="kv-hero-label"
          />
          {days ? <MomentDaysNav days={days} /> : null}
        </div>
      </div>
    </section>
  );
}

function PhotoHero({ craftCount, stats, days, moment }: Omit<HeroProps, "content"> & { moment: PhotoMoment }) {
  const cite = useCiteMaps(moment.sources);
  const player = useMomentSteps(moment.steps.length);
  const step = moment.steps[player.at];
  return (
    <section className="kv-hero" data-moment={moment.slug} aria-labelledby={HERO_TITLE_ID} data-testid="landing-hero">
      <div className="kv-shell-wrap kv-hero-grid">
        <HeroText craftCount={craftCount} stats={stats} />
        <div className="kv-hero-side">
          <MomentPicture steps={moment.steps} player={player} />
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
          {days ? <MomentDaysNav days={days} /> : null}
        </div>
      </div>
    </section>
  );
}

export function LandingHero({ craftCount, content, stats = null, moment = null, days = null }: { craftCount: number | null; content: LandingContent; stats?: readonly LandingStat[] | null; moment?: PhotoMoment | null; days?: MomentDays | null }) {
  if (moment) return <PhotoHero key={moment.slug} craftCount={craftCount} stats={stats} days={days} moment={moment} />;
  return <VatHero craftCount={craftCount} content={content} stats={stats} days={days} />;
}
