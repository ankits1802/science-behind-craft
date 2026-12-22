import type { ReactNode } from "react";

import { viewBoxOf, type MapBox } from "@/components/map/basemap";
import { IndiaMapBase } from "@/components/map/IndiaMap";
import { LABEL_FONT, LABEL_HALO, MapAt, MapLabelLayer } from "@/components/map/MapLabelLayer";
import { project, type Projected } from "@/components/map/projection";
import { labelSides, spreadBoxes, spreadSpots, within, type Ground, type LabelSide } from "@/lib/trailsMap";
import { cn } from "@/lib/utils";

export type TrailMapStop = Ground & { key: string; name: string };

export type TrailMarkProps = { index: number; stop: TrailMapStop };

export function TrailMap({ stops, frame, current = -1, gapPx = 26, widthPx, mark, markBox, named = false, className }: { stops: readonly TrailMapStop[]; frame: MapBox; current?: number; gapPx?: number; widthPx?: number; mark?: (props: TrailMarkProps) => ReactNode; markBox?: { width: number; height: number }; named?: boolean; className?: string }) {
  const truth: Projected[] = stops.map((stop) => project(stop.longitude, stop.latitude));
  const spots = markBox && widthPx ? spreadBoxes(truth, frame, markBox, widthPx) : spreadSpots(truth, frame, gapPx, widthPx);
  const sides = labelSides(spots, frame);
  const unit = frame.width / 420;
  return (
    <div className={cn("relative", className)}>
      <svg viewBox={viewBoxOf(frame)} className="block h-auto w-full rounded-plate" aria-hidden="true" focusable="false">
        <IndiaMapBase frame={frame} />
        {truth.slice(1).map((to, index) => {
          const from = truth[index];
          const reached = current < 0 || index < current;
          return (
            <g key={stops[index + 1].key} fill="none" strokeLinecap="round">
              <path d={`M${from.x} ${from.y}L${to.x} ${to.y}`} stroke="var(--map-label)" strokeWidth={1.2 * unit} strokeDasharray={`${unit} ${4 * unit}`} />
              <path d={`M${from.x} ${from.y}L${to.x} ${to.y}`} stroke="var(--map-label)" strokeWidth={2.5 * unit} pathLength={1} strokeDasharray="1 2" strokeDashoffset={reached ? 0 : 1} className="kv-trail-join" data-reached={reached ? "" : undefined} />
            </g>
          );
        })}
        {spots.map((spot, index) => (
          <g key={stops[index].key}>
            <line x1={truth[index].x} y1={truth[index].y} x2={spot.x} y2={spot.y} stroke="var(--map-marker-ring)" strokeWidth={unit} />
            <circle cx={truth[index].x} cy={truth[index].y} r={2.5 * unit} fill="var(--map-marker-ring)" />
          </g>
        ))}
      </svg>
      <MapLabelLayer>
        {spots.map((spot, index) =>
          within(truth[index], frame) ? (
            <MapAt key={stops[index].key} frame={frame} at={spot}>
              {mark ? mark({ index, stop: stops[index] }) : <TrailPin number={index + 1} current={index === current} name={named ? stops[index].name : null} side={sides[index]} />}
            </MapAt>
          ) : null
        )}
      </MapLabelLayer>
    </div>
  );
}

export function TrailPin({ number, current = false, name = null, side = "start" }: { number: number; current?: boolean; name?: string | null; side?: LabelSide }) {
  const radius = current ? 14 : 11;
  return (
    <g data-testid="trail-pin" data-current={current ? "" : undefined}>
      {current ? <circle r={19} fill="none" stroke="var(--map-selection)" strokeWidth={2} /> : null}
      <circle r={radius} fill={current ? "var(--map-label)" : "var(--map-marker)"} stroke="var(--map-marker-ring)" strokeWidth={1.5} />
      <text textAnchor="middle" dominantBaseline="central" fill={current ? "var(--map-label-halo)" : "var(--map-label)"} className="font-ui font-semibold [font-variant-numeric:lining-nums_tabular-nums]" style={{ fontSize: LABEL_FONT }} data-map-label="">
        {number}
      </text>
      {name ? (
        <text x={(side === "start" ? 1 : -1) * (radius + (current ? 9 : 5))} textAnchor={side} dominantBaseline="central" fill="var(--map-label)" stroke="var(--map-label-halo)" strokeWidth={LABEL_HALO} strokeLinejoin="round" paintOrder="stroke" className={cn("font-ui", current && "font-semibold")} style={{ fontSize: LABEL_FONT }} data-map-label="">
          {name}
        </text>
      ) : null}
    </g>
  );
}
