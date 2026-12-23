"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { IndiaLocator, locatorLabel } from "@/components/map/IndiaLocator";
import { useMotionAllowed } from "@/components/motion/useMotionAllowed";
import { TrailKey } from "@/components/trails/TrailKey";
import { TrailMap } from "@/components/trails/TrailMap";
import { TrailWhy } from "@/components/trails/TrailSections";
import { stopAnchor, TrailStep } from "@/components/trails/TrailStep";
import { useTrailStop } from "@/components/trails/useTrailStop";
import { useTween } from "@/components/trails/useTween";
import { GROUND_ATTRIBUTION } from "@/lib/trailsGround";
import { NARROWEST_PX } from "@/lib/trailsLabels";
import type { TrailLand } from "@/lib/trailsLandView";
import { walkFrame } from "@/lib/trailsMap";
import type { TrailView } from "@/lib/trailsView";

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
          <TrailKey view={view} land={land} seen={land.views[shown + 1]} className="kv-trail-key-beside" />
        </div>
      </div>
      <TrailWhy view={view} />
      <ol className="kv-trail-steps">
        {view.stops.map((stop, index) => (
          <li
            key={stop.craft.slug}
            id={stopAnchor(index)}
            ref={(node) => hold(index, node)}
            className="kv-trail-step"
            data-testid="trail-stop"
          >
            <TrailStep stop={stop} index={index} stops={view.stops} />
          </li>
        ))}
      </ol>
      <TrailKey view={view} land={land} seen={land.seen} className="kv-trail-key-after" />
    </section>
  );
}
