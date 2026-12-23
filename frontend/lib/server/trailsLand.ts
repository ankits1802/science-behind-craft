import { decodeRings } from "@/components/map/basemap";
import { cutStill, NO_WATERS } from "@/components/map/mapStillCut";
import { inFrame, rangeLabels, riverLabels } from "@/components/map/placesMapLabels";
import { project } from "@/components/map/projection";
import { RANN_RINGS } from "@/components/map/rannGeometry";
import { decodeRing } from "@/components/map/shapeGeometry";
import { heldLayers } from "@/lib/server/mapStills";
import { heldWaters } from "@/lib/server/waterStills";
import { groundFor } from "@/lib/trailsGround";
import { cameraBox, coverFrame } from "@/lib/trailsMap";
import type { CoverLand, TrailLand } from "@/lib/trailsLandView";
import type { TrailView } from "@/lib/trailsView";
import shapes from "@/public/boundaries/district-shapes.json";
import relief from "@/public/layers/relief.json";
import rivers from "@/public/layers/rivers.json";

const LAND_GRID = 800;
const COVER_GRID = 240;

const kept = new Map<string, unknown>();

async function keptLand<T>(key: string, cut: () => Promise<T>): Promise<T> {
  const found = kept.get(key) as T | undefined;
  if (found) return found;
  const made = await cut();
  kept.set(key, made);
  return made;
}

const landKey = (part: string, view: TrailView) => [part, view.slug, ...view.stops.map((stop) => stop.craft.slug)].join("|");

export function trailLandLabels(view: TrailView) {
  const box = cameraBox(view.stops, view.kind);
  return [...rangeLabels(relief, box), ...riverLabels(rivers, box, [])];
}

export const trailLand = (view: TrailView): Promise<TrailLand> => keptLand(landKey("trail", view), () => cutTrailLand(view));

async function cutTrailLand(view: TrailView): Promise<TrailLand> {
  const box = cameraBox(view.stops, view.kind);
  const ground = groundFor(view.slug);
  const geometry = cutStill(await heldLayers(), box, { physical: ground ? ["rivers"] : ["relief", "rivers"], base: true, district: null, home: [] }, ground ? await heldWaters([box]) : NO_WATERS, LAND_GRID);
  const districts = new Set(view.stops.map((stop) => stop.district));
  return {
    ground,
    still: { ...geometry, lines: ground ? null : geometry.lines, valued: null, district: null },
    labels: trailLandLabels(view),
    salt: decodeRings(RANN_RINGS).some((ring) => ring.some(([longitude, latitude]) => inFrame(box, project(longitude, latitude)))),
    shapes: shapes.districts
      .filter((district) => districts.has(district.lgd))
      .map((district) => ({ lgd: district.lgd, stateLgd: district.stateLgd, rings: district.rings.map(decodeRing), centroid: [district.centroid[0], district.centroid[1]] }))
  };
}

export const coverLand = (view: TrailView): Promise<CoverLand> => keptLand(landKey("cover", view), () => cutCoverLand(view));

async function cutCoverLand(view: TrailView): Promise<CoverLand> {
  const geometry = cutStill(await heldLayers(), coverFrame(view.stops), { physical: [], base: true, district: null, home: [] }, NO_WATERS, COVER_GRID);
  return { still: { ...geometry, lines: null, valued: null, district: null } };
}
