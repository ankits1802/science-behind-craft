import type { MapLabel } from "@/components/map/placesMapLabels";
import type { DistrictShape } from "@/components/map/shapeGeometry";
import type { MapStill } from "@/components/map/timelineMapStill";
import type { GroundPicture } from "@/lib/trailsGround";

export type LandSeen = { classes: number[]; sea: boolean; foreign: boolean; salt: boolean };
export type CoverLand = { still: MapStill; seen: LandSeen };
export type TrailLand = CoverLand & { labels: MapLabel[]; views: LandSeen[]; shapes: DistrictShape[]; ground: GroundPicture | null };
