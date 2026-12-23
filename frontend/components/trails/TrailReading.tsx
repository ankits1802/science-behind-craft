"use client";

import { useMemo } from "react";

import { CitedReading, ListedSources } from "@/components/answer/CitedReading";
import { rightsAnchor } from "@/components/trails/TrailPhoto";
import { TrailWalk, stopAnchor } from "@/components/trails/TrailWalk";
import { TrailYear } from "@/components/trails/TrailYear";
import { TextLink } from "@/components/ui/TextLink";
import type { TrailLand } from "@/lib/trailsLandView";
import { TRAILS_PATH, kmText, trailNumbers, type TrailView } from "@/lib/trailsView";

export function TrailReading({ view, land }: { view: TrailView; land: TrailLand }) {
  const numbers = useMemo(() => trailNumbers(view), [view]);
  const rights = view.stops.filter((stop) => stop.picture?.rights);
  return (
    <div className="grid min-w-0 gap-10 pb-section">
      <CitedReading sources={view.sources} numbers={numbers}>
        <TrailWalk
          view={view}
          land={land}
          lead={
            <header className="grid gap-3 pt-6">
              <div className="justify-self-start">
                <TextLink href={TRAILS_PATH} standalone>
                  All craft trails
                </TextLink>
              </div>
              <p className="kicker">
                {view.stops.length} stops · {kmText(view.totalKm)} in straight lines
              </p>
              <h1 className="max-w-[18ch] font-headline text-h1 text-ink-1">{view.title}</h1>
              <p className="max-w-[54ch] font-reading text-lede text-ink-2">{view.idea}</p>
              <p className="flex flex-wrap gap-x-6 gap-y-1 font-ui text-ui print:hidden">
                <a href={`#${stopAnchor(0)}`} className="kv-link pointer-coarse:min-h-11">
                  Start in {view.stops[0].town}
                </a>
                <a href="#trail-year" className="kv-link pointer-coarse:min-h-11">
                  See the year
                </a>
              </p>
            </header>
          }
        />
        <TrailYear view={view} land={land} />
        <ListedSources sources={view.sources} idPrefix="trail-source" />
        {rights.length > 0 ? (
          <section aria-labelledby="trail-rights-h" className="grid gap-2 border-t border-rule pt-4">
            <h2 id="trail-rights-h" className="font-ui text-label font-semibold text-ink-2">
              Photographs from the Centre&rsquo;s field record
            </h2>
            <ul className="grid gap-2 font-ui text-caption text-ink-3">
              {rights.map((stop) => (
                <li key={stop.craft.slug} id={rightsAnchor(stop.craft.slug)}>
                  {stop.craft.name}: {stop.picture?.rights}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </CitedReading>
    </div>
  );
}
