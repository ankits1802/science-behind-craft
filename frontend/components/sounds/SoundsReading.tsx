"use client";

import { useMemo } from "react";

import { CitedReading, ListedSources } from "@/components/answer/CitedReading";
import { SoundHeard } from "@/components/sounds/SoundHeard";
import { SoundIndex } from "@/components/sounds/SoundIndex";
import { SoundMap } from "@/components/sounds/SoundMap";
import { SoundStage } from "@/components/sounds/SoundStage";
import { SoundsHeader } from "@/components/sounds/SoundsHeader";
import { SoundPlayerProvider } from "@/components/sounds/useSoundPlayer";
import { soundNumbers, type SoundsView } from "@/lib/soundsView";

export function SoundsReading({ view }: { view: SoundsView }) {
  const numbers = useMemo(() => soundNumbers(view), [view]);
  return (
    <CitedReading sources={view.sources} numbers={numbers}>
      <SoundPlayerProvider first={view.places[0]?.sounds[0]?.id ?? ""}>
        <div className="grid min-w-0 gap-3 pb-section sm:gap-8">
          <SoundsHeader view={view} />
          <div className="grid min-w-0 gap-3 lg:grid-cols-2 lg:items-start lg:gap-8">
            <figure className="mx-auto grid w-full max-w-[17rem] gap-1 sm:max-w-[24rem] lg:max-w-[min(100%,calc((100dvh-19rem)*0.9))]">
              <SoundMap places={view.places} />
              <figcaption className="font-ui text-caption text-ink-3">{view.outlineCaption}</figcaption>
            </figure>
            {view.places.length > 0 ? <SoundStage view={view} /> : null}
          </div>
          <SoundIndex places={view.places} />
          <SoundHeard groups={view.heard} />
          <ListedSources sources={view.sources} idPrefix="sound-source" />
        </div>
      </SoundPlayerProvider>
    </CitedReading>
  );
}
