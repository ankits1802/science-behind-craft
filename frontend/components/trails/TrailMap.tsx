import type { ReactNode } from "react";

import { viewBoxOf, type MapBox } from "@/components/map/basemap";
import { IndiaMapBase } from "@/components/map/IndiaMap";
import { LABEL_FONT, LABEL_HALO, LabelScale, MapAt, MapLabelLayer, PlacedLabels } from "@/components/map/MapLabelLayer";
import { StillLines, StillNeighbours, StillRelief, StillRivers, StillStates, StillWatersLines } from "@/components/map/MapStillLayers";
import type { MapLabel } from "@/components/map/placesMapLabels";
import { TrailGround } from "@/components/trails/TrailGround";
import { CURRENT_PIN_PX, CURRENT_RING_PX, NARROWEST_PX, PIN_PX, type Placement } from "@/lib/trailsLabels";
import type { CoverLand, TrailLand } from "@/lib/trailsLandView";
import { within } from "@/lib/trailsMap";
import { cityKey, stopKey, trailScene, type TrailMapNames, type TrailMapStop, type TrailScene } from "@/lib/trailsScene";
import { cn } from "@/lib/utils";

export type TrailMarkProps = { index: number; stop: TrailMapStop };
export type { TrailMapNames, TrailMapStop };

function Land({ land }: { land: CoverLand | TrailLand }) {
  const { still } = land;
  const ground = "ground" in land ? land.ground : null;
  return (
    <>
      {still.neighbours ? <StillNeighbours still={still} d={still.neighbours} /> : null}
      {ground ? <TrailGround picture={ground} /> : still.relief ? <StillRelief still={still} bands={still.relief} /> : null}
      {still.lines ? <StillLines still={still} d={still.lines} /> : null}
      {still.waters ? <StillWatersLines box={still.box} grid={still.grid} waters={still.waters} /> : null}
      {still.rivers ? <StillRivers still={still} rivers={still.rivers} lakes={still.lakes} /> : null}
    </>
  );
}

function Named({ frame, scene }: { frame: MapBox; scene: TrailScene }) {
  const kept = (label: MapLabel) => scene.placements.has(label.key);
  return (
    <>
      <PlacedLabels frame={frame} labels={scene.areas.filter(kept)} testId="trail-land-labels" />
      <PlacedLabels frame={frame} labels={scene.states.filter(kept)} testId="trail-state-labels" />
      {scene.cities.map((city) => {
        const placement = scene.placements.get(cityKey(city.name));
        return placement ? (
          <MapAt key={city.name} frame={frame} at={city.spot} testId="trail-city">
            <rect x={-3} y={-3} width={6} height={6} fill="var(--map-label)" stroke="var(--map-label-halo)" strokeWidth={1.5} />
            <PlacedText placement={placement} text={city.name} />
          </MapAt>
        ) : null;
      })}
    </>
  );
}

function PlacedText({ placement, text, strong = false }: { placement: Placement; text: string; strong?: boolean }) {
  return (
    <text x={placement.dx} y={placement.dy} textAnchor={placement.anchor} dominantBaseline="central" fill="var(--map-label)" stroke="var(--map-label-halo)" strokeWidth={LABEL_HALO} strokeLinejoin="round" paintOrder="stroke" className={cn("font-ui", strong && "font-semibold")} style={{ fontSize: LABEL_FONT }} data-map-label="">
      {text}
    </text>
  );
}

export function TrailMap({ stops, frame, settled = frame, current = -1, gapPx = 26, widthPx = NARROWEST_PX, mark, markBox, named = false, land, names, className }: { stops: readonly TrailMapStop[]; frame: MapBox; settled?: MapBox; current?: number; gapPx?: number; widthPx?: number; mark?: (props: TrailMarkProps) => ReactNode; markBox?: { width: number; height: number }; named?: boolean; land?: CoverLand | TrailLand; names?: TrailMapNames; className?: string }) {
  const lettered = land && "labels" in land ? names : undefined;
  const request = { stops, widthPx, current, gapPx, named, markBox, names: lettered, labels: land && "labels" in land ? land.labels : undefined };
  const placing = trailScene({ ...request, frame: settled });
  const scene = frame === settled ? placing : { ...trailScene({ ...request, frame }), placements: placing.placements };
  const { truth, spots } = scene;
  const unit = frame.width / 420;
  return (
    <div className={cn("relative", className)}>
      <svg viewBox={viewBoxOf(frame)} className="block h-auto w-full rounded-plate" aria-hidden="true" focusable="false">
        <IndiaMapBase
          frame={frame}
          coast={land && "ground" in land && land.ground?.water ? null : undefined}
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
        {lettered ? (
          <>
            <Named frame={frame} scene={scene} />
            <LabelScale frame={frame} />
          </>
        ) : null}
        {spots.map((spot, index) =>
          within(truth[index], frame) ? (
            <MapAt key={stops[index].key} frame={frame} at={spot}>
              {mark ? mark({ index, stop: stops[index] }) : <TrailPin number={index + 1} current={index === current} name={named ? stops[index].name : null} placement={scene.placements.get(stopKey(stops[index].key))} />}
            </MapAt>
          ) : null
        )}
      </MapLabelLayer>
    </div>
  );
}

export function TrailPin({ number, current = false, name = null, placement }: { number: number; current?: boolean; name?: string | null; placement?: Placement }) {
  return (
    <g data-testid="trail-pin" data-current={current ? "" : undefined}>
      {current ? <circle r={CURRENT_RING_PX} fill="none" stroke="var(--map-selection)" strokeWidth={2} /> : null}
      <circle r={current ? CURRENT_PIN_PX : PIN_PX} fill={current ? "var(--map-label)" : "var(--map-marker)"} stroke="var(--map-marker-ring)" strokeWidth={1.5} />
      <text textAnchor="middle" dominantBaseline="central" fill={current ? "var(--map-label-halo)" : "var(--map-label)"} className="font-ui font-semibold [font-variant-numeric:lining-nums_tabular-nums]" style={{ fontSize: LABEL_FONT }} data-map-label="">
        {number}
      </text>
      {name && placement ? <PlacedText placement={placement} text={name} strong={current} /> : null}
    </g>
  );
}
