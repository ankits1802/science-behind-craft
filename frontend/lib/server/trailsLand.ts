import { cache } from "react";

import { decodeRings } from "@/components/map/basemap";
import { cutStill, NO_WATERS } from "@/components/map/mapStillCut";
import { inFrame, rangeLabels, riverLabels } from "@/components/map/placesMapLabels";
import { project } from "@/components/map/projection";
import { RANN_RINGS } from "@/components/map/rannGeometry";
import { decodeRing } from "@/components/map/shapeGeometry";
import { heldLayers } from "@/lib/server/mapStills";
import { cameraBox, coverFrame } from "@/lib/trailsMap";
import type { CoverLand, TrailLand } from "@/lib/trailsLandView";
import type { TrailView } from "@/lib/trailsView";
import shapes from "@/public/boundaries/district-shapes.json";
import relief from "@/public/layers/relief.json";
import rivers from "@/public/layers/rivers.json";

const LAND_GRID = 1_100;
const COVER_GRID = 240;

export const trailLand = cache(async (view: TrailView): Promise<TrailLand> => {
  const box = cameraBox(view.stops, view.kind);
  const geometry = cutStill(await heldLayers(), box, { physical: ["relief", "rivers"], base: true, district: null, home: [] }, NO_WATERS, LAND_GRID);
  const districts = new Set(view.stops.map((stop) => stop.district));
  return {
    still: { ...geometry, valued: null, district: null },
    labels: [...rangeLabels(relief, box), ...riverLabels(rivers, box, [])],
    salt: decodeRings(RANN_RINGS).some((ring) => ring.some(([longitude, latitude]) => inFrame(box, project(longitude, latitude)))),
    shapes: shapes.districts
      .filter((district) => districts.has(district.lgd))
      .map((district) => ({ lgd: district.lgd, stateLgd: district.stateLgd, rings: district.rings.map(decodeRing), centroid: [district.centroid[0], district.centroid[1]] }))
  };
});

export async function coverLand(view: TrailView): Promise<CoverLand> {
  const geometry = cutStill(await heldLayers(), coverFrame(view.stops), { physical: [], base: true, district: null, home: [] }, NO_WATERS, COVER_GRID);
  return { still: { ...geometry, lines: null, valued: null, district: null } };
}
