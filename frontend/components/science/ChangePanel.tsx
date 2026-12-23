import type { CSSProperties } from "react";

import { PlatePicture } from "@/components/editorial/Plate";
import { ClothDrawing } from "@/components/science/ClothDrawing";
import { CastDisc, MouldDrawing } from "@/components/science/MouldDrawing";
import { SceneDrawing } from "@/components/science/SceneDrawing";
import { pictureSources } from "@/lib/pictureSources";
import type { ChangeDrawing, ChangeState } from "@/lib/scienceChange";

const WIDE_SIZES = "(min-width: 1024px) 420px, (min-width: 768px) 50vw, 90vw";
const SLIVER_SIZES = "300px";

function Drawing({ drawing, words }: { drawing: ChangeDrawing; words: string }) {
  if (drawing.kind === "cloth") return <ClothDrawing drawing={drawing} />;
  if (drawing.kind === "cast-disc") return <CastDisc />;
  if (drawing.kind === "scene") return <SceneDrawing scene={drawing.scene} filling />;
  if (drawing.kind === "words") return <p className="kv-change-words font-reading text-body text-ink-1">{words}</p>;
  return <MouldDrawing drawing={drawing} />;
}

export function ChangePanel({ state, priority = false, wide = false, decorative = false }: { state: ChangeState; priority?: boolean; wide?: boolean; decorative?: boolean }) {
  const { picture, drawing } = state;
  if (!picture) return <div className="kv-change-plate">{drawing ? <Drawing drawing={drawing} words={state.words} /> : null}</div>;
  const sources = pictureSources(picture.src, "plate", picture.width);
  return (
    <div className="kv-change-plate" style={picture.focus ? ({ "--focus": picture.focus } as CSSProperties) : undefined}>
      <div className="kv-change-layers" data-tinted={picture.tint ? true : undefined}>
        <PlatePicture alt={decorative ? "" : picture.alt} sources={{ ...sources, sizes: wide ? WIDE_SIZES : SLIVER_SIZES }} size={{ width: picture.width, height: picture.height }} priority={priority} className="kv-change-photo" />
        {picture.tint ? <span className="kv-change-tint" aria-hidden /> : null}
      </div>
    </div>
  );
}
