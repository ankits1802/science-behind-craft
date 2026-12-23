import type { SceneFrame, ScenePainter, ScenePainterMaker } from "@/components/making/sceneContract";
import { blockAt, turnedPose } from "@/components/making/woven/clothMoves";
import { paintCloth, rasterRows, type ClothField, type PartColour, type RasterMaps, type Rgb, type Spread, type WovenCloth } from "@/components/making/woven/clothRaster";
import { BLOCK_DEPTH, blockPixels } from "@/components/making/woven/printingBlock";
import type { MakingSurface } from "@/lib/making";

const FIELD_OF_MOVE: Readonly<Record<string, ClothField>> = { rise: "rise", fall: "fall", stamp: "stamp" };
const UNMAKING = "unmake";
const WOOD = "plate-wood";
const SHADOW = "dye-kut";
const SLICE_MS = 8;
const WET_BAND = 0.42;
const WETNESS = 0.42;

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

function sizedCanvas(canvas: HTMLCanvasElement, width: number, height = width): CanvasRenderingContext2D | null {
  canvas.width = width;
  canvas.height = height;
  return canvas.getContext("2d");
}

function colourReader(context: CanvasRenderingContext2D): (token: string) => Rgb {
  const styles = getComputedStyle(document.documentElement);
  const read = new Map<string, Rgb>();
  return (token) => {
    const known = read.get(token);
    if (known) return known;
    context.fillStyle = styles.getPropertyValue(`--${token}`).trim();
    context.fillRect(0, 0, 1, 1);
    const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;
    read.set(token, [red, green, blue]);
    return [red, green, blue];
  };
}

function blockPicture(side: number, wood: Rgb): HTMLCanvasElement | null {
  const { width, height, data } = blockPixels(side, wood);
  const context = sizedCanvas(document.createElement("canvas"), width, height);
  if (!context) return null;
  const image = context.createImageData(width, height);
  image.data.set(data);
  context.putImageData(image, 0, 0);
  return context.canvas;
}

function drawBlock(context: CanvasRenderingContext2D, cloth: WovenCloth, share: number, { picture, dark }: { picture: HTMLCanvasElement; dark: Rgb }): void {
  const { x, y, side, lift, shown } = blockAt(cloth, context.canvas.width, share);
  context.save();
  context.globalAlpha = shown;
  context.shadowColor = `rgb(${dark.join(" ")})`;
  context.shadowBlur = side * (0.05 + lift * 0.22);
  context.shadowOffsetX = side * lift * 0.12;
  context.shadowOffsetY = side * (0.02 + lift * 0.3);
  context.drawImage(picture, x, y - side * BLOCK_DEPTH, side, side * (1 + BLOCK_DEPTH));
  context.restore();
}

function drawWater(context: CanvasRenderingContext2D, share: number, dark: Rgb): void {
  const size = context.canvas.width;
  const middle = size * (share * (1 + WET_BAND) - WET_BAND / 2);
  const reach = (size * WET_BAND) / 2;
  const tint = (strength: number) => `rgb(${dark.join(" ")} / ${strength})`;
  const band = context.createLinearGradient(0, middle - reach, size * 0.12, middle + reach);
  band.addColorStop(0, tint(0));
  band.addColorStop(0.72, tint(WETNESS));
  band.addColorStop(1, tint(0));
  context.save();
  context.globalCompositeOperation = "source-atop";
  context.fillStyle = band;
  context.fillRect(0, 0, size, size);
  context.restore();
}

function painterOf(cloth: WovenCloth, parts: readonly string[], maps: RasterMaps, contexts: { shown: CanvasRenderingContext2D; probe: CanvasRenderingContext2D }): ScenePainter {
  const { shown, probe } = contexts;
  const image = shown.createImageData(maps.size, maps.size);
  const blockSide = Math.round(blockAt(cloth, maps.size, 0).side);
  let colourOf = colourReader(probe);
  let block = blockPicture(blockSide, colourOf(WOOD));
  const coloured = (surface: MakingSurface): PartColour[] => parts.map((part) => ({ rgb: colourOf(surface[part].token), raised: surface[part].raised }));
  const spreadOf = (move: string): Spread => (move === UNMAKING ? { fades: cloth.fades } : { field: FIELD_OF_MOVE[move] ?? "soak" });
  let painted = "";
  const paint = ({ from, to, move, share }: SceneFrame) => {
    const same = parts.every((part) => from.surface[part].token === to.surface[part].token && from.surface[part].raised === to.surface[part].raised);
    const shares = same ? 0 : share;
    const wanted = JSON.stringify([from.surface, to.surface, move, shares]);
    if (wanted === painted) return;
    paintCloth(image.data, maps, { from: coloured(from.surface), to: coloured(to.surface), spread: spreadOf(move), share: shares });
    painted = wanted;
  };
  return {
    recolour() {
      painted = "";
      colourOf = colourReader(probe);
      block = blockPicture(blockSide, colourOf(WOOD));
    },
    draw(frame: SceneFrame) {
      const { move, share } = frame;
      paint(frame);
      shown.putImageData(image, 0, 0);
      const between = share > 0 && share < 1;
      shown.canvas.style.transform = between && move === "turn" ? turnedPose(share, shown.canvas.clientWidth) : "";
      if (between && move === "stamp" && block) drawBlock(shown, cloth, share, { picture: block, dark: colourOf(SHADOW) });
      if (between && move === "rinse") drawWater(shown, share, colourOf(SHADOW));
    }
  };
}

export function clothPainter(cloth: WovenCloth, parts: readonly string[]): ScenePainterMaker {
  return async (canvas, size, stopped) => {
    const maps = await slicedMaps(cloth, size, stopped);
    if (!maps || stopped()) return null;
    const shown = sizedCanvas(canvas, size);
    const probe = sizedCanvas(document.createElement("canvas"), 1);
    return shown && probe ? painterOf(cloth, parts, maps, { shown, probe }) : null;
  };
}
