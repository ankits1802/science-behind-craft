"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { IndiaLocator, locatorLabel } from "@/components/map/IndiaLocator";
import { useMotionAllowed } from "@/components/motion/useMotionAllowed";
import { PictureCredit, TrailImage } from "@/components/trails/TrailPhoto";
import { TrailKey } from "@/components/trails/TrailKey";
import { TrailMap } from "@/components/trails/TrailMap";
import { TrailSentence } from "@/components/trails/TrailSentence";
import { useTrailStop } from "@/components/trails/useTrailStop";
import { useTween } from "@/components/trails/useTween";
import { SiteLink } from "@/components/ui/SiteLink";
import { TextLink } from "@/components/ui/TextLink";
import { GROUND_ATTRIBUTION } from "@/lib/trailsGround";
import { NARROWEST_PX } from "@/lib/trailsLabels";
import type { TrailLand } from "@/lib/trailsLandView";
import { walkFrame } from "@/lib/trailsMap";
import { kmText, type TrailStopView, type TrailView } from "@/lib/trailsView";

export const stopAnchor = (index: number) => `stop-${index + 1}`;

function StopStep({ stop, index, stops }: { stop: TrailStopView; index: number; stops: readonly TrailStopView[] }) {
  const next = stops[index + 1];
  const where = [stop.town, stop.districtName === stop.town ? null : `${stop.districtName} district`, stop.stateName].filter(Boolean).join(", ");
  return (
    <div className="grid min-w-0 content-start gap-4">
      <p className="kicker">
        Stop {index + 1} of {stops.length}
        {stop.legKm === null ? "" : ` · ${kmText(stop.legKm)} in a straight line from ${stops[index - 1].town}`}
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
            {next ? `Next: ${next.town}` : "The year on this trail"}
          </TextLink>
        </span>
      </p>
    </div>
  );
}

function useWidth() {
  const box = useRef<HTMLDivElement | null>(null);
  const [width, setWidth] = useState(NARROWEST_PX);
  useEffect(() => {
    const node = box.current;
    if (!node) return;
    const watch = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width) || NARROWEST_PX));
    watch.observe(node);
    return () => watch.disconnect();
  }, []);
  return [box, width] as const;
}

export function TrailWalk({ view, land, lead }: { view: TrailView; land: TrailLand; lead: ReactNode }) {
  const [drawnBox, drawnWidth] = useWidth();
  const map = useRef<HTMLDivElement | null>(null);
  const { hold, current } = useTrailStop(map);
  const moving = useMotionAllowed();
  const shown = moving ? current : -1;
  const mapStops = useMemo(() => view.stops.map((stop) => ({ key: stop.craft.slug, name: stop.town, latitude: stop.latitude, longitude: stop.longitude })), [view.stops]);
  const target = useMemo(() => walkFrame(mapStops, shown, view.kind), [mapStops, shown, view.kind]);
  const places = view.stops.map((stop) => ({ name: stop.town, stateName: stop.stateName }));
  const names = useMemo(() => ({ states: view.states, cities: view.cities }), [view.states, view.cities]);
  const frame = useTween(target, moving);

  return (
    <section className="kv-trail-walk" aria-label="The trail, stop by stop">
      <div className="kv-trail-lead">{lead}</div>
      <div ref={map} className="kv-trail-map" data-testid="trail-map" data-current={shown}>
        <div className="kv-trail-map-inner">
          <div ref={drawnBox} className="min-w-0">
            <TrailMap stops={mapStops} frame={frame} settled={target} current={shown} widthPx={drawnWidth} named land={land} names={names} />
            {land.ground ? <p className="mt-1 font-ui text-caption text-ink-3" data-testid="trail-ground-credit">{GROUND_ATTRIBUTION}</p> : null}
          </div>
          <div className="flex items-center justify-between gap-3">
            <nav aria-label="Stops" className="flex flex-wrap items-center gap-2 print:hidden">
              {view.stops.map((stop, index) => (
                <a key={stop.craft.slug} href={`#${stopAnchor(index)}`} className="kv-trail-jump" aria-current={index === shown ? "step" : undefined}>
                  <span aria-hidden="true">{index + 1}</span>
                  <span className="kv-trail-jump-name">{stop.town}</span>
                  <span className="sr-only">, stop {index + 1}</span>
                </a>
              ))}
            </nav>
            <div className="w-14 shrink-0">
              <IndiaLocator marked={land.shapes} frame={null} label={locatorLabel(places)} />
            </div>
          </div>
          <TrailKey view={view} land={land} className="kv-trail-key-beside" />
        </div>
      </div>
      <ol className="kv-trail-steps">
        {view.stops.map((stop, index) => (
          <li
            key={stop.craft.slug}
            id={stopAnchor(index)}
            ref={(node) => hold(index, node)}
            className="kv-trail-step"
            data-testid="trail-stop"
          >
            <StopStep stop={stop} index={index} stops={view.stops} />
          </li>
        ))}
      </ol>
      <TrailKey view={view} land={land} className="kv-trail-key-after" />
    </section>
  );
}
