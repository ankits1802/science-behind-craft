import { PieceCrop } from "@/components/scans/PieceCrop";
import { everydayObject, widthCm, type Scan } from "@/lib/scans";

const GAP_CM = 4;
const LEAST_FRAME_CM = 40;
const MOST_PX_PER_CM = 14;

export function ToScale({ scan }: { scan: Scan }) {
  const object = everydayObject(scan.size.heightCm);
  const pieceWidth = widthCm(scan);
  const frame = Math.max(LEAST_FRAME_CM, pieceWidth + object.widthCm + GAP_CM);
  const share = (cm: number) => `${(cm / frame) * 100}%`;
  return (
    <figure className="m-0 grid gap-2" data-testid="to-scale">
      <div role="img" aria-label={`${scan.name}, about ${scan.size.heightCm} cm tall, beside this: ${object.name}`} className="rounded-plate bg-sunk p-4">
        <div className="mx-auto flex items-end justify-center border-b border-rule-strong" style={{ maxWidth: `${frame * MOST_PX_PER_CM}px`, columnGap: share(GAP_CM) }}>
          <div className="shrink-0" style={{ width: share(pieceWidth) }}>
            <PieceCrop piece={scan} eager />
          </div>
          <div className="shrink-0 rounded-control border-2 border-ink-2 bg-raised" style={{ width: share(object.widthCm), aspectRatio: `${object.widthCm} / ${object.heightCm}` }} />
        </div>
      </div>
      <figcaption className="font-ui text-caption text-ink-3">To scale. {object.name}.</figcaption>
    </figure>
  );
}
