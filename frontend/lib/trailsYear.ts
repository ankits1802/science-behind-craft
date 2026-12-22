import { MONTH_NAMES, rainText } from "@/lib/seasonsView";
import type { TrailStopView } from "@/lib/trailsView";

export const FINDING_FLOOR = 60;
export const HEAT_STEPS = [18, 22, 26, 29, 32] as const;
export const HEAT_LABELS = ["under 18", "18–22", "22–26", "26–29", "29–32", "32 and over"] as const;

export type ClimateStop = TrailStopView & { climate: NonNullable<TrailStopView["climate"]> };

export function climateStops(stops: readonly TrailStopView[]): ClimateStop[] {
  return stops.filter((stop): stop is ClimateStop => stop.climate !== null);
}

export function climateRows(stops: readonly ClimateStop[]): ClimateStop[][] {
  return [...new Set(stops.map((stop) => stop.district))].map((district) => stops.filter((stop) => stop.district === district));
}

export function heatStep(temperature: number): number {
  const found = HEAT_STEPS.findIndex((step) => temperature < step);
  return (found < 0 ? HEAT_STEPS.length : found) + 1;
}

export function mostRain(stops: readonly ClimateStop[]): number {
  return Math.max(1, ...stops.flatMap((stop) => stop.climate.rain));
}

export function wettestOnTrail(stops: readonly ClimateStop[]): number {
  const totals = MONTH_NAMES.map((_, month) => stops.reduce((total, stop) => total + stop.climate.rain[month], 0));
  return totals.indexOf(Math.max(...totals));
}

export function readingText(stop: ClimateStop, month: number): string {
  return `${Math.round(stop.climate.temperature[month])} °C · ${rainText(stop.climate.rain[month])}`;
}

export function yearFinding(stops: readonly ClimateStop[]): string | null {
  const shares = stops.flatMap((stop) => stop.climate.monsoonShare ?? []);
  if (shares.length !== stops.length || shares.length === 0) return null;
  const low = Math.floor(Math.min(...shares) * 100);
  return low < FINDING_FLOOR ? null : `At ${stops.length === 1 ? "these stops" : "every stop"}, at least ${low}% of the year's rain falls between June and September`;
}
