import { decodeRings, type MapBox } from "@/components/map/basemap";
import { cutStill, NO_WATERS } from "@/components/map/mapStillCut";
import { inFrame, rangeLabels, riverLabels } from "@/components/map/placesMapLabels";
import { project } from "@/components/map/projection";
import { RANN_RINGS } from "@/components/map/rannGeometry";
import { decodeRing } from "@/components/map/shapeGeometry";
import { heldLayers } from "@/lib/server/mapStills";
import { heldWaters } from "@/lib/server/waterStills";
import { groundFor } from "@/lib/trailsGround";
import { allSeen, landSeen } from "@/lib/landSeen";
import { cameraBox, coverFrame, walkFrame, yearFrame } from "@/lib/trailsMap";
import type { CoverLand, LandSeen, TrailLand } from "@/lib/trailsLandView";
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

const rannIn = (box: MapBox) => decodeRings(RANN_RINGS).some((ring) => ring.some(([longitude, latitude]) => inFrame(box, project(longitude, latitude))));

async function seenIn(box: MapBox): Promise<LandSeen> {
  return landSeen(await heldLayers(), box, rannIn(box));
}

async function cutTrailLand(view: TrailView): Promise<TrailLand> {
  const box = cameraBox(view.stops, view.kind);
  const ground = groundFor(view.slug);
  const geometry = cutStill(await heldLayers(), box, { physical: ground ? ["rivers"] : ["relief", "rivers"], base: true, district: null, home: [] }, ground ? await heldWaters([box]) : NO_WATERS, LAND_GRID);
  const views = await Promise.all([-1, ...view.stops.keys()].map((current) => seenIn(walkFrame(view.stops, current, view.kind))));
  const districts = new Set(view.stops.map((stop) => stop.district));
  return {
    ground,
    still: { ...geometry, lines: ground ? null : geometry.lines, valued: null, district: null },
    labels: trailLandLabels(view),
    views,
    seen: allSeen(ground ? views : [...views, await seenIn(yearFrame(view.stops))]),
    shapes: shapes.districts
      .filter((district) => districts.has(district.lgd))
      .map((district) => ({ lgd: district.lgd, stateLgd: district.stateLgd, rings: district.rings.map(decodeRing), centroid: [district.centroid[0], district.centroid[1]] }))
  };
}

export const coverLand = (view: TrailView): Promise<CoverLand> => keptLand(landKey("cover", view), () => cutCoverLand(view));

async function cutCoverLand(view: TrailView): Promise<CoverLand> {
  const frame = coverFrame(view.stops);
  const geometry = cutStill(await heldLayers(), frame, { physical: ["relief"], base: true, district: null, home: [] }, NO_WATERS, COVER_GRID);
  return { still: { ...geometry, lines: null, valued: null, district: null }, seen: await seenIn(frame) };
}
