import type { MapBox } from "@/components/map/basemap";
import { project } from "@/components/map/projection";
import { formatRange } from "@/lib/measure";
import type { RegionDataset } from "@/lib/regionContract";
import file from "@/public/layers/trail-relief.json";

const LOW = "var(--elevation-2)";
const HIGH = "var(--elevation-4)";

export type GroundPicture = (typeof file.pictures)[number];

export const GROUND_DATASETS = file.datasets as unknown as RegionDataset[];
export const GROUND_ATTRIBUTION = `Shaded relief: ${file.datasets[0].attribution}.`;

export function groundFor(slug: string): GroundPicture | null {
  return file.pictures.find((picture) => picture.slug === slug) ?? null;
}

export function groundBox(picture: Pick<GroundPicture, "west" | "south" | "east" | "north">): MapBox {
  const corner = project(picture.west, picture.north);
  const far = project(picture.east, picture.south);
  return { x: corner.x, y: corner.y, width: far.x - corner.x, height: far.y - corner.y };
}

function colour(level: number, top: number): string {
  if (level === 0) return LOW;
  return level === top ? HIGH : `color-mix(in srgb, ${HIGH} ${Math.round((level / top) * 100)}%, ${LOW})`;
}

export function groundSteps(picture: GroundPicture): { label: string; colour: string }[] {
  const { breaks } = picture;
  return picture.classes.map((level) => ({
    label: formatRange(level === 0 ? null : breaks[level - 1], level === breaks.length ? null : breaks[level], "m") ?? "",
    colour: colour(level, breaks.length)
  }));
}
