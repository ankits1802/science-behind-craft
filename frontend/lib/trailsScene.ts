import type { MapBox } from "@/components/map/basemap";
import { inFrame, mapLabel, type MapLabel } from "@/components/map/placesMapLabels";
import { project, type Projected } from "@/components/map/projection";
import { CURRENT_PIN_PX, CURRENT_RING_PX, PIN_PX, placeLabels, type Placement } from "@/lib/trailsLabels";
import { spreadBoxes, spreadSpots, within, type Ground } from "@/lib/trailsMap";

export type TrailMapStop = Ground & { key: string; name: string };
export type TrailMapNames = { states: readonly (Ground & { name: string })[]; cities: readonly (Ground & { name: string })[] };
export type SceneRequest = { stops: readonly TrailMapStop[]; frame: MapBox; widthPx: number; current: number; gapPx: number; named: boolean; markBox?: { width: number; height: number }; names?: TrailMapNames; labels?: readonly MapLabel[] };
export type TrailScene = { truth: Projected[]; spots: Projected[]; cities: { name: string; spot: Projected }[]; areas: MapLabel[]; states: MapLabel[]; placements: Map<string, Placement> };

export const stopKey = (key: string) => `stop-${key}`;
export const cityKey = (name: string) => `city-${name}`;

export function trailScene({ stops, frame, widthPx, current, gapPx, named, markBox, names, labels = [] }: SceneRequest): TrailScene {
  const at = (place: Ground) => project(place.longitude, place.latitude);
  const truth = stops.map(at);
  const spots = markBox ? spreadBoxes(truth, frame, markBox, widthPx) : spreadSpots(truth, frame, gapPx, widthPx);
  const cities = names ? names.cities.map((city) => ({ name: city.name, spot: at(city) })).filter((city) => inFrame(frame, city.spot)) : [];
  const states = names
    ? names.states
        .filter((state) => inFrame(frame, at(state)) && !names.cities.some((city) => city.name === state.name))
        .map((state) => mapLabel(`state-${state.name}`, at(state), state.name, { tone: "var(--ink-2)", weight: "semibold" }))
    : [];
  const areas = names ? labels.filter((label) => inFrame(frame, label.at)) : [];
  const shown = spots.map((spot, index) => ({ spot, index })).filter(({ index }) => within(truth[index], frame));
  const placements = names
    ? placeLabels({
        frame,
        widthPx,
        pins: shown.map(({ spot, index }) => {
          const side = (index === current ? CURRENT_RING_PX : PIN_PX) * 2;
          return { at: spot, width: markBox?.width ?? side, height: markBox?.height ?? side };
        }),
        routes: truth.slice(1).map((to, index) => [truth[index], to] as const),
        stops: named ? shown.map(({ spot, index }) => ({ key: stopKey(stops[index].key), text: stops[index].name, at: spot, pin: index === current ? CURRENT_PIN_PX + 5 : PIN_PX, current: index === current })) : [],
        points: cities.map((city) => ({ key: cityKey(city.name), text: city.name, at: city.spot })),
        areas: [...areas, ...states].map((label) => ({ key: label.key, text: label.text, at: label.at, angle: label.angle, lift: label.lift, strong: label.weight !== "normal" }))
      })
    : new Map<string, Placement>();
  return { truth, spots, cities, areas, states, placements };
}
