import { ClothDrawing } from "@/components/science/ClothDrawing";
import { CastDisc, MouldDrawing } from "@/components/science/MouldDrawing";
import { pictureSources } from "@/lib/pictureSources";
import type { ChangeDrawing, ChangeState } from "@/lib/scienceChange";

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
    <div className="kv-change-plate">
      <img
        src={sources.src}
        srcSet={sources.srcSet}
        sizes="(min-width: 1024px) 420px, 100vw"
        width={picture.width}
        height={picture.height}
        alt={decorative ? "" : picture.alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="kv-change-art"
        style={picture.focus ? { objectPosition: picture.focus } : undefined}
      />
      {picture.tint ? <span className="kv-change-tint" aria-hidden /> : null}
    </div>
  );
}
