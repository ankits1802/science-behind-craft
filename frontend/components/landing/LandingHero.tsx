"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { useAuth } from "@/components/AuthProvider";
import { SpecimenLabel } from "@/components/editorial/SpecimenLabel";
import { CitedText, useCiteMaps } from "@/components/landing/CitedText";
import { HERO_SPECIMEN, HeroCredit, HeroPhoto } from "@/components/landing/heroPicture";
import type { LandingStat } from "@/components/landing/landingCollection";
import type { LandingContent } from "@/components/landing/landingContent";
import { MomentDaysNav } from "@/components/landing/moments/MomentDaysNav";
import { FilmHero } from "@/components/landing/moments/FilmHero";
import { useShown } from "@/components/landing/moments/ShownMomentProvider";
import { VAT_PLAYED_KEY, VatSteps } from "@/components/landing/VatSteps";
import { useVatMoment } from "@/components/motion/useVatMoment";
import { ActionGroup } from "@/components/ui/ActionGroup";
import { buttonLook } from "@/components/ui/button";
import { SiteLink } from "@/components/ui/SiteLink";
import { EXPLORE_PATH } from "@/lib/exploreDoors";

export const HERO_TITLE_ID = "landing-title";

export const ATLAS_HREF = "/crafts";
export const ACCESS_LINE = "Reading is open to everyone.";
export const ACCESS_LINK = "Request access to ask questions and contribute";

export const WAYS_LINK = "Choose your way in";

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

function WaysLine() {
  return (
    <p className="kv-hero-access font-ui text-label">
      <SiteLink href={EXPLORE_PATH} className="kv-hero-access-link inline-flex items-center pointer-coarse:min-h-11">
        {WAYS_LINK}
      </SiteLink>
    </p>
  );
}

function HeroActions() {
  const { user } = useAuth();
  if (user) {
    return (
      <>
        <ActionGroup align="start" className="kv-hero-actions">
          <SiteLink href="/ask" {...buttonLook({ variant: "primary", onPhoto: true })}>
            Start asking
          </SiteLink>
          <SiteLink href={ATLAS_HREF} {...buttonLook({ variant: "quiet", onPhoto: true })}>
            Explore the crafts
          </SiteLink>
        </ActionGroup>
        <WaysLine />
      </>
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
      <WaysLine />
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

function HeroText({ craftCount, stats, strip }: { craftCount: number | null; stats: readonly LandingStat[] | null; strip?: ReactNode }) {
  return (
    <div className="kv-hero-in kv-on-photo">
      {strip}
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

export function LandingHero({ craftCount, content, stats = null }: { craftCount: number | null; content: LandingContent; stats?: readonly LandingStat[] | null }) {
  const shown = useShown();
  const moment = shown?.slot?.moment ?? null;
  const days = shown ? <MomentDaysNav shown={shown} /> : null;
  if (moment) return <FilmHero key={moment.slug} titleId={HERO_TITLE_ID} moment={moment} lead={(strip) => <HeroText craftCount={craftCount} stats={stats} strip={strip} />} days={days} />;
  return <VatHero content={content} lead={<HeroText craftCount={craftCount} stats={stats} />} days={days} />;
}
