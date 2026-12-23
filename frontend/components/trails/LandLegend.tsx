"use client";

import { FOREIGN_EXTRA, MapLegend, WATER_EXTRA } from "@/components/map/ChoroplethLegend";
import { reliefSteps } from "@/components/map/physical/PhysicalSide";
import { groundSteps, type GroundPicture } from "@/lib/trailsGround";
import type { LandSeen } from "@/lib/trailsLandView";

const RIVER_EXTRA = { key: "rivers", label: "Rivers and streams", fill: "var(--map-river)" };
const RANN_EXTRA = { key: "salt", label: "Salt flat: the Great and Little Rann", fill: "var(--map-salt)", edge: "var(--map-salt-hatch)", dashed: true };

type LandLegendProps = { title: string; seen: LandSeen; ground?: GroundPicture | null; rivers?: boolean };

export function LandLegend({ title, seen, ground = null, rivers = false }: LandLegendProps) {
  const steps = ground ? groundSteps(ground) : reliefSteps().filter((_, at) => seen.classes.includes(at));
  const extras = [...(rivers ? [RIVER_EXTRA] : []), ...(seen.salt ? [RANN_EXTRA] : []), ...(seen.foreign ? [FOREIGN_EXTRA] : []), ...(seen.sea ? [WATER_EXTRA] : [])];
  return <MapLegend title={title} steps={steps} extras={extras} />;
}
