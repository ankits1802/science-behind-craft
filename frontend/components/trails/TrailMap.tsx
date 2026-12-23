import type { ReactNode } from "react";

import { viewBoxOf, type MapBox } from "@/components/map/basemap";
import { IndiaMapBase } from "@/components/map/IndiaMap";
import { LABEL_FONT, LABEL_HALO, LabelScale, MapAt, MapLabelLayer, PlacedLabels } from "@/components/map/MapLabelLayer";
import { StillLines, StillNeighbours, StillRelief, StillRivers, StillStates } from "@/components/map/MapStillLayers";
import { inFrame, mapLabel } from "@/components/map/placesMapLabels";
import { project, type Projected } from "@/components/map/projection";
import type { CoverLand, TrailLand } from "@/lib/trailsLandView";
import { crowded, labelSides, spreadBoxes, spreadSpots, within, type Ground, type LabelSide } from "@/lib/trailsMap";
import { cn } from "@/lib/utils";

export type TrailMapStop = Ground & { key: string; name: string };

const STATE_MARGIN = 0.15;
const CITY_EDGE = 0.75;

export type TrailMarkProps = { index: number; stop: TrailMapStop };
export type TrailMapNames = { states: readonly (Ground & { name: string })[]; cities: readonly (Ground & { name: string })[] };

function Land({ land }: { land: CoverLand | TrailLand }) {
  const { still } = land;
  return (
    <>
      {still.neighbours ? <StillNeighbours still={still} d={still.neighbours} /> : null}
      {still.relief ? <StillRelief still={still} bands={still.relief} /> : null}
      {still.lines ? <StillLines still={still} d={still.lines} /> : null}
      {still.rivers ? <StillRivers still={still} rivers={still.rivers} lakes={still.lakes} /> : null}
    </>
  );
}

function Named({ frame, land, names, stops }: { frame: MapBox; land: TrailLand; names: TrailMapNames; stops: readonly Projected[] }) {
  const at = (place: Ground) => project(place.longitude, place.latitude);
  const clear = { ...frame, x: frame.x + frame.width * STATE_MARGIN, width: frame.width * (1 - 2 * STATE_MARGIN) };
  const covered = (spot: Projected) => stops.some((stop) => Math.abs(stop.x - spot.x) < frame.width * 0.3 && Math.abs(stop.y - spot.y) < frame.width * 0.07);
  const states = names.states.filter((state) => inFrame(clear, at(state)) && !covered(at(state)) && !names.cities.some((city) => city.name === state.name)).map((state) => mapLabel(`state-${state.name}`, at(state), state.name, { tone: "var(--ink-2)", weight: "semibold" }));
  const cities = names.cities.filter((city) => inFrame(frame, at(city)));
  return (
    <>
      <PlacedLabels frame={frame} labels={land.labels.filter((label) => inFrame(frame, label.at))} testId="trail-land-labels" />
      <PlacedLabels frame={frame} labels={states} testId="trail-state-labels" />
      {cities.map((city) => {
        const spot = at(city);
        const before = spot.x > frame.x + frame.width * CITY_EDGE || crowded(spot, stops, frame, "start");
        return (
          <MapAt key={city.name} frame={frame} at={spot} testId="trail-city">
            <rect x={-3} y={-3} width={6} height={6} fill="var(--map-label)" stroke="var(--map-label-halo)" strokeWidth={1.5} />
            <text x={before ? -8 : 8} textAnchor={before ? "end" : "start"} dominantBaseline="central" fill="var(--map-label)" stroke="var(--map-label-halo)" strokeWidth={LABEL_HALO} strokeLinejoin="round" paintOrder="stroke" className="font-ui" style={{ fontSize: LABEL_FONT }} data-map-label="">
              {city.name}
            </text>
          </MapAt>
        );
      })}
    </>
  );
}

export function TrailMap({ stops, frame, current = -1, gapPx = 26, widthPx, mark, markBox, named = false, land, names, className }: { stops: readonly TrailMapStop[]; frame: MapBox; current?: number; gapPx?: number; widthPx?: number; mark?: (props: TrailMarkProps) => ReactNode; markBox?: { width: number; height: number }; named?: boolean; land?: CoverLand | TrailLand; names?: TrailMapNames; className?: string }) {
  const truth: Projected[] = stops.map((stop) => project(stop.longitude, stop.latitude));
  const spots = markBox && widthPx ? spreadBoxes(truth, frame, markBox, widthPx) : spreadSpots(truth, frame, gapPx, widthPx);
  const sides = labelSides(spots, frame);
  const unit = frame.width / 420;
  return (
    <div className={cn("relative", className)}>
      <svg viewBox={viewBoxOf(frame)} className="block h-auto w-full rounded-plate" aria-hidden="true" focusable="false">
        <IndiaMapBase
          frame={frame}
          underlay={land ? <Land land={land} /> : undefined}
          states={land?.still.states ? <StillStates still={land.still} d={land.still.states} /> : land ? null : undefined}
        />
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
        {land && names && "labels" in land ? (
          <>
            <Named frame={frame} land={land} names={names} stops={spots} />
            <LabelScale frame={frame} />
          </>
        ) : null}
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
