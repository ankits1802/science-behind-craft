"use client";

import { useEffect } from "react";

import { HERO_PICTURE, HeroPhoto } from "@/components/landing/heroPicture";
import { currentVatStep, VAT_STATUS, VAT_STEPS } from "@/components/landing/VatSteps";
import { motionAllowedNow } from "@/components/motion/useMotionAllowed";
import { useVatMoment } from "@/components/motion/useVatMoment";

const START_MS = 1200;

export function VatStage() {
  const { phase, play } = useVatMoment();
  useEffect(() => {
    const start = setTimeout(() => {
      if (motionAllowedNow()) play();
    }, START_MS);
    return () => clearTimeout(start);
  }, [play]);
  const current = currentVatStep(phase);
  return (
    <figure className="kv-exhibit-figure">
      <div className="kv-exhibit-vat" data-vat-phase={phase}>
        <HeroPhoto priority />
        <div className="vat-tint kv-hero-tint" aria-hidden />
      </div>
      <ol className="kv-exhibit-steps" aria-label="What the cloth does after the vat">
        {VAT_STEPS.map((entry) => (
          <li key={entry.step} aria-current={entry.step === current ? "step" : undefined}>
            {entry.label}
          </li>
        ))}
      </ol>
      <p className="sr-only">{VAT_STATUS[phase]}</p>
      <figcaption className="kv-exhibit-credit">{`Photo: ${HERO_PICTURE.author}, ${HERO_PICTURE.licence}, via Wikimedia Commons`}</figcaption>
    </figure>
  );
}
