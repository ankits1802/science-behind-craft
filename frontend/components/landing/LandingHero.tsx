"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { useAuth } from "@/components/AuthProvider";
import { SpecimenLabel } from "@/components/editorial/SpecimenLabel";
import { CitedText, useCiteMaps } from "@/components/landing/CitedText";
import { HERO_SPECIMEN, HeroCredit, HeroPhoto } from "@/components/landing/heroPicture";
import type { LandingStat } from "@/components/landing/landingCollection";
import { sourcesInOrder, type LandingContent } from "@/components/landing/landingContent";
import type { HeroMoments } from "@/components/landing/moments/heroMoment";
import { MomentDaysNav } from "@/components/landing/moments/MomentDaysNav";
import { PhotoHero } from "@/components/landing/moments/PhotoHero";
import { useShownMoment } from "@/components/landing/moments/useShownMoment";
import { VAT_PLAYED_KEY, VatSteps } from "@/components/landing/VatSteps";
import { useVatMoment } from "@/components/motion/useVatMoment";
import { ActionGroup } from "@/components/ui/ActionGroup";
import { buttonLook } from "@/components/ui/button";
import { SiteLink } from "@/components/ui/SiteLink";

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

function VatHero({ content, lead, days }: { content: LandingContent; lead: ReactNode; days: ReactNode }) {
  const sources = useMemo(() => sourcesInOrder([content.vat, content.gi], content.sources), [content]);
  const cite = useCiteMaps(sources);
  const host = useRef<HTMLElement | null>(null);
  const shown = usePhotoShown(host);
  const vat = useVatMoment({ autoplayKey: shown ? VAT_PLAYED_KEY : undefined });
  return (
    <section ref={host} className="kv-hero" data-vat-phase={vat.phase} aria-labelledby={HERO_TITLE_ID} data-testid="landing-hero">
      <HeroPhoto priority />
      <div className="vat-tint kv-hero-tint" aria-hidden />
      <div className="kv-hero-scrim" aria-hidden />
      <div className="kv-shell-wrap kv-hero-grid">
        {lead}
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
          {days}
        </div>
      </div>
    </section>
  );
}

const NO_MOMENTS: HeroMoments = { day: 0, slots: [] };

export function LandingHero({ craftCount, content, stats = null, hero = NO_MOMENTS }: { craftCount: number | null; content: LandingContent; stats?: readonly LandingStat[] | null; hero?: HeroMoments }) {
  const shown = useShownMoment(hero.slots, hero.day);
  const moment = shown.slot?.moment ?? null;
  const lead = <HeroText craftCount={craftCount} stats={stats} />;
  const days = <MomentDaysNav shown={shown} />;
  if (moment) return <PhotoHero key={moment.slug} titleId={HERO_TITLE_ID} moment={moment} lead={lead} days={days} />;
  return <VatHero content={content} lead={lead} days={days} />;
}
