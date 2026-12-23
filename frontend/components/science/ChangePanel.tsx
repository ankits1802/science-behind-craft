import type { CSSProperties } from "react";

import { PlatePicture } from "@/components/editorial/Plate";
import { ClothDrawing } from "@/components/science/ClothDrawing";
import { CastDisc, MouldDrawing } from "@/components/science/MouldDrawing";
import { pictureSources } from "@/lib/pictureSources";
import type { ChangeDrawing, ChangeState } from "@/lib/scienceChange";

const PANEL_SIZES = "(min-width: 1024px) 420px, 100vw";

function Drawing({ drawing }: { drawing: ChangeDrawing }) {
  if (drawing.kind === "cloth") return <ClothDrawing drawing={drawing} />;
  if (drawing.kind === "cast-disc") return <CastDisc />;
  return <MouldDrawing drawing={drawing} />;
}

export function ChangePanel({ state, priority = false, decorative = false }: { state: ChangeState; priority?: boolean; decorative?: boolean }) {
  const { picture, drawing } = state;
  if (!picture) return <div className="kv-change-plate">{drawing ? <Drawing drawing={drawing} /> : null}</div>;
  const sources = pictureSources(picture.src, "plate", picture.width);
  return (
    <div className="kv-change-plate" style={picture.focus ? ({ "--focus": picture.focus } as CSSProperties) : undefined}>
      <PlatePicture alt={decorative ? "" : picture.alt} sources={{ ...sources, sizes: PANEL_SIZES }} size={{ width: picture.width, height: picture.height }} priority={priority} className="kv-change-photo" />
      {picture.tint ? <span className="kv-change-tint" aria-hidden /> : null}
    </div>
  );
}
