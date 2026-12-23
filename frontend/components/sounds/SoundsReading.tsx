"use client";

import { useMemo } from "react";

import { CitedReading, ListedSources } from "@/components/answer/CitedReading";
import { PlaceSounds } from "@/components/sounds/PlaceSounds";
import { PlayingBar } from "@/components/sounds/PlayingBar";
import { SoundMap } from "@/components/sounds/SoundMap";
import { SoundsHeader } from "@/components/sounds/SoundsHeader";
import { SoundPlayerProvider } from "@/components/sounds/useSoundPlayer";
import { soundNumbers, type SoundsView } from "@/lib/soundsView";

export function SoundsReading({ view }: { view: SoundsView }) {
  const numbers = useMemo(() => soundNumbers(view), [view]);
  return (
    <CitedReading sources={view.sources} numbers={numbers}>
      <SoundPlayerProvider>
        <div className="grid min-w-0 gap-8 pb-section">
          <SoundsHeader view={view} />
          <div className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-start">
            <figure className="grid gap-2 lg:sticky lg:top-20">
              <SoundMap places={view.places} />
              <figcaption className="font-ui text-caption text-ink-3">
                A square is a place with a recording; a dashed circle has generated sounds only. {view.outlineCaption}
              </figcaption>
            </figure>
            <div className="grid min-w-0 gap-10">
              {view.places.map((place, index) => (
                <PlaceSounds key={place.key} place={place} number={index + 1} />
              ))}
            </div>
          </div>
          <ListedSources sources={view.sources} idPrefix="sound-source" />
          <PlayingBar />
        </div>
      </SoundPlayerProvider>
    </CitedReading>
  );
}
