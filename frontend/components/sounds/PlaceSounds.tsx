"use client";

import { MakerWords } from "@/components/sounds/MakerWords";
import { SoundCard } from "@/components/sounds/SoundCard";
import { placeAnchor, type SoundPlace } from "@/lib/soundsView";

export function PlaceSounds({ place, number }: { place: SoundPlace; number: number }) {
  const heading = `${placeAnchor(place.key)}-h`;
  return (
    <section id={placeAnchor(place.key)} aria-labelledby={heading} className="grid scroll-mt-20 gap-4 border-t border-ink-1 pt-4" data-testid="sound-place">
      <header className="grid gap-1">
        <h2 id={heading} tabIndex={-1} className="font-headline text-h2 text-ink-1">
          <span className="me-3 text-ink-3 [font-variant-numeric:lining-nums]">{number}</span>
          {place.name}
        </h2>
        <p className="font-ui text-label text-ink-3">{place.region}</p>
      </header>
      <ul className="grid min-w-0 gap-4 xl:grid-cols-2">
        {place.sounds.map((sound) => (
          <SoundCard key={sound.id} sound={sound} place={place.name} />
        ))}
      </ul>
      {place.words.map((words) => (
        <MakerWords key={words.itemId} words={words} />
      ))}
    </section>
  );
}
