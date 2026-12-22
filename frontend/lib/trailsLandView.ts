import type { MapLabel } from "@/components/map/placesMapLabels";
import type { DistrictShape } from "@/components/map/shapeGeometry";
import type { MapStill } from "@/components/map/timelineMapStill";

export type CoverLand = { still: MapStill };
export type TrailLand = CoverLand & { labels: MapLabel[]; salt: boolean; shapes: DistrictShape[] };
