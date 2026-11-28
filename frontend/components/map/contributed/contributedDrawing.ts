import { ringsPath } from "@/components/map/basemap";
import { bordersToPath, project, type Projected } from "@/components/map/projection";
import type { LayerClassName, ServedLayer } from "@/lib/contributedLayers";

export type ContributedDrawing = { lines: string; shapes: string; points: Projected[] };

export const CONTRIBUTED_POINT_PX = 3.2;

const WATER_CLASSES: readonly LayerClassName[] = ["RIVERS", "BASIN_REACHES", "LAKES"];

export function contributedDrawing(layer: ServedLayer): ContributedDrawing {
  const paths = layer.features.flatMap((feature) => feature.paths);
  const geometry = layer.layer.geometry;
  return {
    lines: geometry === "LINE" ? bordersToPath(paths) : "",
    shapes: geometry === "SHAPE" ? ringsPath(paths) : "",
    points: geometry === "POINT" ? paths.map(([[longitude, latitude]]) => project(longitude, latitude)) : []
  };
}

export function strokeTone(layerClass: LayerClassName): string {
  return WATER_CLASSES.includes(layerClass) ? "var(--map-river)" : "var(--chart-series)";
}

export function shapeFill(layerClass: LayerClassName): string {
  return layerClass === "LAKES" ? "var(--map-water)" : "none";
}
