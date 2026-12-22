import type { SceneFrame, ScenePainter, ScenePainterMaker } from "@/components/making/sceneContract";
import type { MakingMove, MakingSurface } from "@/lib/making";
import { paintCloth, rasterRows, type ClothField, type PartColour, type RasterMaps, type Rgb, type WovenCloth } from "@/lib/makingClothRaster";

const FIELD_OF_MOVE: Readonly<Record<MakingMove, ClothField>> = { still: "soak", soak: "soak", turn: "soak", rinse: "soak", rise: "rise", fall: "fall", stamp: "stamp" };
const SLICE_MS = 8;
const LIFT = 0.34;
const RIPPLES = 5;

type Ink = { line: string; paper: string };

function nextTask(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

async function slicedMaps(cloth: WovenCloth, size: number, stopped: () => boolean): Promise<RasterMaps | null> {
  const rows = rasterRows(cloth, size);
  let sliceEnds = performance.now() + SLICE_MS;
  for (;;) {
    const row = rows.next();
    if (row.done) return row.value;
    if (performance.now() < sliceEnds) continue;
    await nextTask();
    if (stopped()) return null;
    sliceEnds = performance.now() + SLICE_MS;
  }
}

function tokenReader(context: CanvasRenderingContext2D): (token: string) => string {
  const styles = getComputedStyle(document.documentElement);
  return (token) => {
    context.fillStyle = styles.getPropertyValue(`--${token}`).trim();
    return String(context.fillStyle);
  };
}

function rgbOf(context: CanvasRenderingContext2D, colour: string): Rgb {
  context.fillStyle = colour;
  context.fillRect(0, 0, 1, 1);
  const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;
  return [red, green, blue];
}

function drawBlock(context: CanvasRenderingContext2D, cloth: WovenCloth, share: number, ink: Ink): void {
  const prints = cloth.repeats * cloth.repeats;
  const at = share * prints;
  const print = Math.min(prints - 1, Math.floor(at));
  const lift = Math.abs(2 * (at - print) - 1);
  const scale = context.canvas.width / cloth.units;
  const side = ((cloth.units - 2 * cloth.border) / cloth.repeats) * scale;
  const x = cloth.border * scale + (print % cloth.repeats) * side;
  const y = cloth.border * scale + Math.floor(print / cloth.repeats) * side - lift * side * LIFT;
  const depth = side * 0.16;
  context.save();
  context.globalAlpha = 1 - lift * 0.55;
  context.fillStyle = ink.paper;
  context.strokeStyle = ink.line;
  context.lineWidth = Math.max(1, scale);
  context.fillRect(x, y - depth, side, side + depth);
  context.strokeRect(x, y - depth, side, side + depth);
  context.strokeRect(x, y - depth, side, side);
  context.beginPath();
  context.roundRect(x + side * 0.3, y + side * 0.28, side * 0.4, side * 0.22, side * 0.08);
  context.stroke();
  context.restore();
}

function drawRipples(context: CanvasRenderingContext2D, share: number, ink: Ink): void {
  const size = context.canvas.width;
  context.save();
  context.strokeStyle = ink.paper;
  context.lineWidth = size / 160;
  context.globalAlpha = 0.5 * Math.sin(Math.PI * share);
  for (let ripple = 0; ripple < RIPPLES; ripple += 1) {
    const x = ((ripple / RIPPLES + share * 0.8) % 1) * size;
    context.beginPath();
    for (let y = 0; y <= size; y += size / 40) context.lineTo(x + Math.sin(y / (size / 14) + ripple * 2) * size * 0.018, y);
    context.stroke();
  }
  context.restore();
}

function drawTurned(context: CanvasRenderingContext2D, cloth: HTMLCanvasElement, share: number): void {
  const size = context.canvas.width;
  const width = Math.max(0.015, Math.abs(Math.cos(Math.PI * share)));
  context.setTransform(width, 0, 0, 1, (size * (1 - width)) / 2, 0);
  context.drawImage(cloth, 0, 0);
  context.setTransform(1, 0, 0, 1, 0, 0);
}

function sizedCanvas(canvas: HTMLCanvasElement, size: number): CanvasRenderingContext2D | null {
  canvas.width = size;
  canvas.height = size;
  return canvas.getContext("2d");
}

function painterOf(cloth: WovenCloth, parts: readonly string[], maps: RasterMaps, contexts: { shown: CanvasRenderingContext2D; woven: CanvasRenderingContext2D }): ScenePainter {
  const { shown, woven } = contexts;
  const image = woven.createImageData(maps.size, maps.size);
  let colours = new Map<string, Rgb>();
  let ink: Ink = { line: "", paper: "" };
  const colourOf = (token: string): Rgb => {
    const held = colours.get(token) ?? rgbOf(woven, tokenReader(woven)(token));
    colours.set(token, held);
    return held;
  };
  const coloured = (surface: MakingSurface): PartColour[] => parts.map((part) => ({ rgb: colourOf(surface[part].token), raised: surface[part].raised }));
  const recolour = () => {
    colours = new Map();
    const read = tokenReader(woven);
    ink = { line: read("ink-1"), paper: read("ground") };
  };
  recolour();
  return {
    recolour,
    draw({ from, to, move, share }: SceneFrame) {
      paintCloth(image.data, maps, { from: coloured(from), to: coloured(to), field: FIELD_OF_MOVE[move], share });
      woven.putImageData(image, 0, 0);
      shown.clearRect(0, 0, maps.size, maps.size);
      drawTurned(shown, woven.canvas, move === "turn" ? share : 0);
      if (share <= 0 || share >= 1) return;
      if (move === "stamp") drawBlock(shown, cloth, share, ink);
      if (move === "rinse") drawRipples(shown, share, ink);
    }
  };
}

export function clothPainter(cloth: WovenCloth, parts: readonly string[]): ScenePainterMaker {
  return async (canvas, size, stopped) => {
    const maps = await slicedMaps(cloth, size, stopped);
    if (!maps || stopped()) return null;
    const shown = sizedCanvas(canvas, size);
    const woven = sizedCanvas(document.createElement("canvas"), size);
    return shown && woven ? painterOf(cloth, parts, maps, { shown, woven }) : null;
  };
}
