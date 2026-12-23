import type { MapBox } from "@/components/map/basemap";
import { WHOLE_MAP } from "@/components/map/layout";
import { project, type Projected } from "@/components/map/projection";

export const MAP_ASPECT = 0.9;
export const NOMINAL_PX = 420;
export const OVERVIEW_SHARE = 0.2;
export const LEG_SHARE = 0.14;
export const STOP_SHARE = 0.1;
export const GAUGE_ROOM = 0.16;
const PADDING = 0.2;
const PASSES = 40;

export type Ground = { latitude: number; longitude: number };

export function frameFor(points: readonly Ground[], minShare: number, whole: number, aspect: number = MAP_ASPECT): MapBox {
  const spots = points.map((point) => project(point.longitude, point.latitude));
  const xs = spots.map((spot) => spot.x);
  const ys = spots.map((spot) => spot.y);
  const spanX = Math.max(...xs) - Math.min(...xs);
  const spanY = Math.max(...ys) - Math.min(...ys);
  const width = Math.max(Math.max(spanX, spanY / aspect) * (1 + 2 * PADDING), whole * minShare);
  const height = width * aspect;
  return { x: (Math.max(...xs) + Math.min(...xs) - width) / 2, y: (Math.max(...ys) + Math.min(...ys) - height) / 2, width, height };
}

export function legPoints<T>(stops: readonly T[], current: number): readonly T[] {
  if (current < 0) return stops;
  return stops.slice(Math.max(0, current - 1), current + 1);
}

export function spreadSpots(spots: readonly Projected[], frame: MapBox, gapPx: number, widthPx: number = NOMINAL_PX): Projected[] {
  const gap = (gapPx * frame.width) / widthPx;
  const placed = spots.map((spot) => ({ x: spot.x, y: spot.y }));
  for (let pass = 0; pass < PASSES; pass += 1) {
    let moved = false;
    for (let first = 0; first < placed.length; first += 1) {
      for (let second = first + 1; second < placed.length; second += 1) {
        const a = placed[first];
        const b = placed[second];
        const distance = Math.hypot(b.x - a.x, b.y - a.y);
        if (distance >= gap - 0.01) continue;
        const [ux, uy] = distance > 0 ? [(b.x - a.x) / distance, (b.y - a.y) / distance] : [1, 0];
        const push = (gap - distance) / 2;
        a.x -= ux * push;
        a.y -= uy * push;
        b.x += ux * push;
        b.y += uy * push;
        moved = true;
      }
    }
    if (!moved) break;
  }
  return placed;
}

export function eased(progress: number): number {
  return progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
}

export function between(from: MapBox, to: MapBox, share: number): MapBox {
  const at = (a: number, b: number) => a + (b - a) * share;
  return { x: at(from.x, to.x), y: at(from.y, to.y), width: at(from.width, to.width), height: at(from.height, to.height) };
}

export type LabelSide = "start" | "end";

const LABEL_REACH = 0.3;
const LABEL_BAND = 0.07;

export function crowded(spot: Projected, others: readonly Projected[], frame: MapBox, side: LabelSide): boolean {
  const way = side === "start" ? 1 : -1;
  return others.some((one) => {
    const along = (one.x - spot.x) * way;
    return along > 0 && along < frame.width * LABEL_REACH && Math.abs(one.y - spot.y) < frame.width * LABEL_BAND;
  });
}

export function labelSides(spots: readonly Projected[], frame: MapBox): LabelSide[] {
  return spots.map((spot, index) => {
    const share = (spot.x - frame.x) / frame.width;
    if (share > 0.7) return "end";
    if (share < 0.3) return "start";
    const others = spots.filter((_, other) => other !== index);
    if (others.length === 0) return "start";
    const after = crowded(spot, others, frame, "start");
    if (after !== crowded(spot, others, frame, "end")) return after ? "end" : "start";
    const nearest = others.reduce((best, one) => (Math.hypot(one.x - spot.x, one.y - spot.y) < Math.hypot(best.x - spot.x, best.y - spot.y) ? one : best));
    return nearest.x > spot.x ? "end" : "start";
  });
}

export function withHeadroom(frame: MapBox, share: number = GAUGE_ROOM): MapBox {
  return { x: frame.x, y: frame.y - frame.height * share, width: frame.width, height: frame.height * (1 + share) };
}

export function within(spot: Projected, frame: MapBox): boolean {
  return spot.x >= frame.x && spot.x <= frame.x + frame.width && spot.y >= frame.y && spot.y <= frame.y + frame.height;
}

export function spreadBoxes(spots: readonly Projected[], frame: MapBox, boxPx: { width: number; height: number }, widthPx: number): Projected[] {
  const width = (boxPx.width * frame.width) / widthPx;
  const height = (boxPx.height * frame.width) / widthPx;
  const placed = spots.map((spot) => ({ x: spot.x, y: spot.y }));
  for (let pass = 0; pass < PASSES; pass += 1) {
    let moved = false;
    for (let first = 0; first < placed.length; first += 1) {
      for (let second = first + 1; second < placed.length; second += 1) {
        const a = placed[first];
        const b = placed[second];
        const across = Math.abs(b.x - a.x);
        if (across >= width - 0.01 || Math.abs(b.y - a.y) >= height) continue;
        const push = ((width - across) / 2) * (b.x >= a.x ? 1 : -1);
        a.x -= push;
        b.x += push;
        moved = true;
      }
    }
    if (!moved) break;
  }
  return placed;
}

export const WALK_SHARES = {
  local: { overview: 0.04, leg: 0.02, stop: 0.018 },
  ideas: { overview: OVERVIEW_SHARE, leg: LEG_SHARE, stop: STOP_SHARE }
} as const;
export const YEAR_SHARE = 0.3;
export const COVER_ASPECT = 1.75;

export type WalkKind = keyof typeof WALK_SHARES;

export function walkFrame(stops: readonly Ground[], current: number, kind: WalkKind): MapBox {
  const shares = WALK_SHARES[kind];
  const share = current < 0 ? shares.overview : current === 0 ? shares.stop : shares.leg;
  return frameFor(legPoints(stops, current), share, WHOLE_MAP.width);
}

export function yearFrame(stops: readonly Ground[]): MapBox {
  return withHeadroom(frameFor(stops, YEAR_SHARE, WHOLE_MAP.width, 1));
}

export function coverFrame(stops: readonly Ground[]): MapBox {
  return frameFor(stops, OVERVIEW_SHARE, WHOLE_MAP.width, COVER_ASPECT);
}

export function unionBox(boxes: readonly MapBox[]): MapBox {
  const x = Math.min(...boxes.map((box) => box.x));
  const y = Math.min(...boxes.map((box) => box.y));
  return { x, y, width: Math.max(...boxes.map((box) => box.x + box.width)) - x, height: Math.max(...boxes.map((box) => box.y + box.height)) - y };
}

export function cameraBox(stops: readonly Ground[], kind: WalkKind): MapBox {
  const walked = [-1, ...stops.keys()].map((current) => walkFrame(stops, current, kind));
  return unionBox(kind === "local" ? walked : [...walked, yearFrame(stops)]);
}
