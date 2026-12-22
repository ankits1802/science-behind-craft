"use client";

import { useMemo, useRef } from "react";

import { MapSourceLine } from "@/components/map/MapSourceLine";
import { useMotionAllowed } from "@/components/motion/useMotionAllowed";
import { PictureCredit, TrailImage } from "@/components/trails/TrailPhoto";
import { TrailMap } from "@/components/trails/TrailMap";
import { TrailSentence } from "@/components/trails/TrailSentence";
import { useTrailStop } from "@/components/trails/useTrailStop";
import { useTween } from "@/components/trails/useTween";
import { SiteLink } from "@/components/ui/SiteLink";
import { TextLink } from "@/components/ui/TextLink";
import { LEG_SHARE, OVERVIEW_SHARE, STOP_SHARE, frameFor, legPoints } from "@/lib/trailsMap";
import { kmText, type TrailStopView, type TrailView } from "@/lib/trailsView";
import { WHOLE_MAP } from "@/components/map/layout";

export const stopAnchor = (index: number) => `stop-${index + 1}`;

function StopStep({ stop, index, stops }: { stop: TrailStopView; index: number; stops: readonly TrailStopView[] }) {
  const next = stops[index + 1];
  const where = [stop.place, stop.districtName === stop.place ? null : `${stop.districtName} district`, stop.stateName || null].filter(Boolean).join(", ");
  return (
    <div className="grid min-w-0 content-center gap-4">
      <p className="kicker">
        Stop {index + 1} of {stops.length}
        {stop.legKm === null ? "" : ` · ${kmText(stop.legKm)} in a straight line from ${stops[index - 1].districtName}`}
      </p>
      <div>
        <h2 className="font-headline text-h2 text-ink-1">{stop.craft.name}</h2>
        <p className="mt-1 font-ui text-label text-ink-3">{where}</p>
      </div>
      {stop.picture ? (
        <figure className="grid gap-2">
          <TrailImage picture={stop.picture} sizes="(min-width: 1024px) 40vw, 100vw" priority={index === 0} className="kv-trail-photo border border-rule" />
          <figcaption className="font-reading text-figcaption italic text-ink-2">
            {stop.picture.caption}{" "}
            <span className="font-ui text-caption not-italic text-ink-3">
              <PictureCredit picture={stop.picture} anchor={stop.craft.slug} />
            </span>
          </figcaption>
        </figure>
      ) : null}
      <div className="grid gap-3 font-reading text-body text-ink-1">
        {stop.see.map((claim) => (
          <TrailSentence key={claim.id} claim={claim} />
        ))}
      </div>
      {stop.season ? (
        <div className="grid gap-1 border-s-2 border-ink-1 ps-4" data-testid="trail-season">
          <p className="font-ui text-ui font-semibold text-ink-1">{stop.season.tag}</p>
          <TrailSentence claim={stop.season.claim} className="font-reading text-body-sm text-ink-2" />
        </div>
      ) : null}
      {stop.curated ? null : <p className="font-ui text-label text-ink-3">This craft has a short page.</p>}
      <p className="flex flex-wrap items-center gap-x-6 gap-y-2 font-ui text-ui">
        <SiteLink href={stop.craft.path} className="kv-link pointer-coarse:min-h-11">
          Read about {stop.craft.name}
        </SiteLink>
        <span className="kv-trail-onward">
          <TextLink href={next ? `#${stopAnchor(index + 1)}` : "#trail-year"} standalone>
            {next ? `Next: ${next.districtName}` : "The year on this trail"}
          </TextLink>
        </span>
      </p>
    </div>
  );
}

export function TrailWalk({ view }: { view: TrailView }) {
  const map = useRef<HTMLDivElement | null>(null);
  const { hold, current } = useTrailStop(map);
  const moving = useMotionAllowed();
  const shown = moving ? current : -1;
  const mapStops = useMemo(() => view.stops.map((stop) => ({ key: stop.craft.slug, name: stop.districtName, latitude: stop.latitude, longitude: stop.longitude })), [view.stops]);
  const target = useMemo(() => frameFor(legPoints(mapStops, shown), shown < 0 ? OVERVIEW_SHARE : shown === 0 ? STOP_SHARE : LEG_SHARE, WHOLE_MAP.width), [mapStops, shown]);
  const frame = useTween(target, moving);

  return (
    <section className="kv-trail-walk" aria-label="The trail, stop by stop">
      <div ref={map} className="kv-trail-map" data-testid="trail-map" data-current={shown}>
        <div className="kv-trail-map-inner">
          <TrailMap stops={mapStops} frame={frame} current={shown} named />
          <nav aria-label="Stops" className="flex flex-wrap items-center gap-2 print:hidden">
            {view.stops.map((stop, index) => (
              <a key={stop.craft.slug} href={`#${stopAnchor(index)}`} className="kv-trail-jump" aria-current={index === shown ? "step" : undefined}>
                <span aria-hidden="true">{index + 1}</span>
                <span className="kv-trail-jump-name">{stop.districtName}</span>
                <span className="sr-only">, stop {index + 1}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>
      <ol className="kv-trail-steps">
        {view.stops.map((stop, index) => (
          <li
            key={stop.craft.slug}
            id={stopAnchor(index)}
            ref={(node) => hold(index, node)}
            tabIndex={-1}
            className="kv-trail-step"
            data-testid="trail-stop"
          >
            <StopStep stop={stop} index={index} stops={view.stops} />
          </li>
        ))}
      </ol>
      <p className="kv-trail-note font-ui text-caption text-ink-3">
        Lines join district points in trail order; they are not roads. <MapSourceLine caption={view.boundaryCaption} counts={false} />
      </p>
    </section>
  );
}
