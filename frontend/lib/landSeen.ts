import type { MapBox } from "@/components/map/basemap";
import type { StillLayers } from "@/components/map/mapStillCut";
import type { Projected } from "@/components/map/projection";
import { clippedRing } from "@/components/map/stillGeometry";
import type { LandSeen } from "@/lib/trailsLandView";

const ACROSS = 40;

type Rings = readonly (readonly Projected[])[];

function reaches(ring: readonly Projected[], frame: MapBox): boolean {
  const xs = ring.map((point) => point.x);
  const ys = ring.map((point) => point.y);
  const least = (values: number[]) => values.reduce((low, value) => Math.min(low, value), Infinity);
  const most = (values: number[]) => values.reduce((high, value) => Math.max(high, value), -Infinity);
  return least(xs) <= frame.x + frame.width && most(xs) >= frame.x && least(ys) <= frame.y + frame.height && most(ys) >= frame.y;
}

export function covers(rings: Rings, at: Projected): boolean {
  let inside = false;
  for (const ring of rings) {
    ring.forEach((point, index) => {
      const before = ring[(index + ring.length - 1) % ring.length];
      if (point.y > at.y !== before.y > at.y && at.x < ((before.x - point.x) * (at.y - point.y)) / (before.y - point.y) + point.x) inside = !inside;
    });
  }
  return inside;
}

const inView = (rings: Rings, frame: MapBox) => rings.filter((ring) => reaches(ring, frame)).map((ring) => clippedRing(ring, frame));

function samples(frame: MapBox): Projected[] {
  const step = frame.width / ACROSS;
  const down = Math.floor(frame.height / step);
  return Array.from({ length: ACROSS * down }, (_, index) => ({ x: frame.x + ((index % ACROSS) + 0.5) * step, y: frame.y + (Math.floor(index / ACROSS) + 0.5) * step }));
}

export function landSeen(layers: Pick<StillLayers, "relief" | "neighbours">, frame: MapBox, salt: boolean): LandSeen {
  const bands = layers.relief.map((rings) => inView(rings, frame));
  const abroad = inView(layers.neighbours, frame);
  const classes = new Set<number>();
  let sea = false;
  let foreign = false;
  for (const at of samples(frame)) {
    const highest = bands.reduce((found, rings, index) => ((index === 0 || found >= 0) && covers(rings, at) ? index : found), -1);
    if (highest >= 0) classes.add(highest);
    else if (covers(abroad, at)) foreign = true;
    else sea = true;
  }
  return { classes: [...classes].sort((a, b) => a - b), sea, foreign, salt };
}

export function allSeen(views: readonly LandSeen[]): LandSeen {
  return {
    classes: [...new Set(views.flatMap((view) => view.classes))].sort((a, b) => a - b),
    sea: views.some((view) => view.sea),
    foreign: views.some((view) => view.foreign),
    salt: views.some((view) => view.salt)
  };
}
