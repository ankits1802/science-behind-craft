import type { MapBox } from "@/components/map/basemap";
import { project, type Projected } from "@/components/map/projection";
import { MONTH_NAMES } from "@/lib/seasonsView";
import type { TrailKind } from "@/lib/trails";
import { spreadSpots } from "@/lib/trailsMap";
import { climateStops, wettestOnTrail } from "@/lib/trailsYear";
import type { TrailStopView, TrailView } from "@/lib/trailsView";
import type { SourceRef } from "@/lib/types";

export type TrailLeg = { from: TrailStopView; to: TrailStopView; km: number };
export type TrailRow = { number: number; view: TrailView; longest: TrailLeg; states: string[]; wettest: string | null };
export type MadeRow = { made: string; rows: TrailRow[] };

const KINDS: readonly TrailKind[] = ["local", "ideas"];

export function longestLeg(view: TrailView): TrailLeg {
  const legs = view.stops.slice(1).map((to, index) => ({ from: view.stops[index], to, km: to.legKm ?? 0 }));
  return legs.reduce((most, leg) => (leg.km > most.km ? leg : most));
}

export function trailRows(views: readonly TrailView[]): TrailRow[] {
  const ordered = KINDS.flatMap((kind) => views.filter((view) => view.kind === kind));
  return ordered.map((view, index) => {
    const measured = climateStops(view.stops);
    return {
      number: index + 1,
      view,
      longest: longestLeg(view),
      states: [...new Set(view.stops.map((stop) => stop.stateName))],
      wettest: measured.length === view.stops.length ? MONTH_NAMES[wettestOnTrail(measured)] : null
    };
  });
}

export function madeRows(rows: readonly TrailRow[]): MadeRow[] {
  const made = [...new Set(rows.flatMap((row) => row.view.made))];
  return made.map((one) => ({ made: one, rows: rows.filter((row) => row.view.made.includes(one)) }));
}

export const seasonRows = (rows: readonly TrailRow[]) => rows.filter((row) => row.view.stops.every((stop) => stop.season !== null));

export function kmRange(rows: readonly TrailRow[]): { least: number; most: number } {
  const all = rows.map((row) => row.view.totalKm);
  return { least: Math.min(...all), most: Math.max(...all) };
}

const placed = (stop: TrailStopView) => project(stop.longitude, stop.latitude);

export const trailLine = (view: TrailView): Projected[] => view.stops.map(placed);

const roomAt = (spot: Projected, taken: readonly Projected[]) => Math.min(...taken.map((other) => Math.hypot(other.x - spot.x, other.y - spot.y)));

function roomiestStops(rows: readonly TrailRow[]): Projected[] {
  return rows.reduce<Projected[]>((taken, { view }) => {
    const roomiest = trailLine(view).reduce((best, spot) => (roomAt(spot, taken) > roomAt(best, taken) ? spot : best));
    return [...taken, roomiest];
  }, []);
}

export function badgeSpots(rows: readonly TrailRow[], frame: MapBox, gapPx: number, widthPx: number): { at: Projected; spot: Projected }[] {
  const at = roomiestStops(rows);
  return spreadSpots(at, frame, gapPx, widthPx).map((spot, index) => ({ at: at[index], spot }));
}

export function indexSources(views: readonly TrailView[]): SourceRef[] {
  return [...new Map(views.flatMap((view) => view.chooseSources).map((source) => [source.id, source])).values()];
}
