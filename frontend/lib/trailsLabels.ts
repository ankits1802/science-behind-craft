import type { MapBox } from "@/components/map/basemap";
import { scaleBar } from "@/components/map/mapDistance";
import type { Projected } from "@/components/map/projection";

export const LABEL_PX = 12;
export const NARROWEST_PX = 300;
export const PIN_PX = 11;
export const CURRENT_PIN_PX = 14;
export const CURRENT_RING_PX = 19;

const EM = 0.6;
const STRONG_EM = 0.65;
const LINE_PX = LABEL_PX + 4;
const HALO_PX = 4;
const MARGIN_PX = 2;
const STOP_GAPS = [3, 10, 18, 28, 40];
const POINT_GAPS = [6, 12];
const MARK_PX = 8;
const LIFT_EM = -0.55;
const SCALE_LEFT = 8;
const SCALE_HEIGHT = 40;
const SCALE_END = 22;

export type Anchor = "start" | "middle" | "end";
export type Rect = { left: number; top: number; right: number; bottom: number };
export type Placement = { dx: number; dy: number; anchor: Anchor; box: Rect };
export type Named = { key: string; text: string; at: Projected };
export type AreaName = Named & { angle: number; lift: boolean; strong: boolean };
export type Pin = { at: Projected; width: number; height: number };
export type Scene = { frame: MapBox; widthPx: number; pins: readonly Pin[]; routes: readonly (readonly [Projected, Projected])[]; stops: readonly (Named & { pin: number; current: boolean })[]; points: readonly Named[]; areas: readonly AreaName[] };

type Segment = readonly [Projected, Projected];

export function textWidth(text: string, strong: boolean): number {
  return text.length * LABEL_PX * (strong ? STRONG_EM : EM) + HALO_PX;
}

export function overlap(a: Rect, b: Rect): number {
  return Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
}

export function crosses([from, to]: Segment, box: Rect): boolean {
  let enter = 0;
  let leave = 1;
  const sides: [number, number][] = [
    [from.x - to.x, from.x - box.left],
    [to.x - from.x, box.right - from.x],
    [from.y - to.y, from.y - box.top],
    [to.y - from.y, box.bottom - from.y]
  ];
  for (const [rate, room] of sides) {
    if (rate === 0) {
      if (room < 0) return false;
      continue;
    }
    const at = room / rate;
    if (rate < 0) enter = Math.max(enter, at);
    else leave = Math.min(leave, at);
    if (enter > leave) return false;
  }
  return true;
}

const centred = (at: Projected, width: number, height: number): Rect => ({ left: at.x - width / 2, top: at.y - height / 2, right: at.x + width / 2, bottom: at.y + height / 2 });

function placed(at: Projected, dx: number, dy: number, anchor: Anchor, width: number): Placement {
  const left = at.x + dx - (anchor === "start" ? 0 : anchor === "end" ? width : width / 2);
  return { dx, dy, anchor, box: { left, top: at.y + dy - LINE_PX / 2, right: left + width, bottom: at.y + dy + LINE_PX / 2 } };
}

function around(at: Projected, radius: number, width: number, gaps: readonly number[]): Placement[] {
  return gaps.flatMap((gap) => {
    const out = radius + gap;
    const over = out + LINE_PX / 2;
    const slant = out * 0.7;
    return [
      placed(at, out, 0, "start", width),
      placed(at, -out, 0, "end", width),
      placed(at, 0, over, "middle", width),
      placed(at, 0, -over, "middle", width),
      placed(at, slant, -slant - 3, "start", width),
      placed(at, slant, slant + 3, "start", width),
      placed(at, -slant, -slant - 3, "end", width),
      placed(at, -slant, slant + 3, "end", width)
    ];
  });
}

export function scalePx(frame: MapBox, widthPx: number): Rect {
  const bar = scaleBar(frame);
  const height = widthPx * (frame.height / frame.width);
  return { left: SCALE_LEFT, top: height - SCALE_HEIGHT, right: SCALE_END + Math.max((bar.length / frame.width) * widthPx, textWidth(`${bar.km} km`, false)), bottom: height };
}

export function placeLabels(scene: Scene): Map<string, Placement> {
  const { frame, widthPx } = scene;
  const heightPx = widthPx * (frame.height / frame.width);
  const px = (at: Projected) => ({ x: ((at.x - frame.x) / frame.width) * widthPx, y: ((at.y - frame.y) / frame.height) * heightPx });
  const inside = (box: Rect) => box.left >= MARGIN_PX && box.top >= MARGIN_PX && box.right <= widthPx - MARGIN_PX && box.bottom <= heightPx - MARGIN_PX;
  const taken: Rect[] = [scalePx(frame, widthPx), ...scene.pins.map((pin) => centred(px(pin.at), pin.width, pin.height))];
  const routes = scene.routes.map(([from, to]) => [px(from), px(to)] as const);
  const clear = (box: Rect) => inside(box) && taken.every((other) => overlap(box, other) === 0);
  const open = (box: Rect) => clear(box) && !routes.some((route) => crosses(route, box));
  const made = new Map<string, Placement>();
  const keep = (key: string, placement: Placement) => {
    made.set(key, placement);
    taken.push(placement.box);
  };

  for (const stop of [...scene.stops].sort((a, b) => Number(b.current) - Number(a.current))) {
    const choices = around(px(stop.at), stop.pin, textWidth(stop.text, stop.current), STOP_GAPS);
    const found = choices.find((choice) => open(choice.box)) ?? choices.find((choice) => clear(choice.box));
    if (found) keep(stop.key, found);
  }
  for (const point of scene.points) {
    const at = px(point.at);
    const mark = centred(at, MARK_PX, MARK_PX);
    if (!clear(mark)) continue;
    const found = around(at, MARK_PX / 2, textWidth(point.text, false), POINT_GAPS).find((choice) => open(choice.box));
    if (!found) continue;
    taken.push(mark);
    keep(point.key, found);
  }
  for (const area of scene.areas) {
    const turn = (area.angle * Math.PI) / 180;
    const lift = area.lift ? LIFT_EM * LABEL_PX : 0;
    const centre = px(area.at);
    const middle = { x: centre.x - Math.sin(turn) * lift, y: centre.y + Math.cos(turn) * lift };
    const width = textWidth(area.text, area.strong);
    const box = centred(middle, Math.abs(Math.cos(turn)) * width + Math.abs(Math.sin(turn)) * LINE_PX, Math.abs(Math.sin(turn)) * width + Math.abs(Math.cos(turn)) * LINE_PX);
    if (open(box)) keep(area.key, { dx: 0, dy: 0, anchor: "middle", box });
  }
  return made;
}
