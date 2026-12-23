import { PieceCrop } from "@/components/scans/PieceCrop";
import { everydayObject, widthCm, type SizedScan } from "@/lib/scans";
import { sizeSentence } from "@/lib/scansSizes";

const GAP_CM = 4;
const LEAST_FRAME_CM = 40;
const MOST_PX_PER_CM = 14;

export function ToScale({ scan }: { scan: SizedScan }) {
  const object = everydayObject(scan.size.cm);
  const view = scan.rests === "stands" ? "To scale." : "Seen from above, lying flat, to scale.";
  const pieceWidth = widthCm(scan);
  const frame = Math.max(LEAST_FRAME_CM, pieceWidth + object.widthCm + GAP_CM);
  const share = (cm: number) => `${(cm / frame) * 100}%`;
  return (
    <figure className="m-0 grid gap-2" data-testid="to-scale">
      <div
        role="img"
        aria-label={`${scan.name}. ${sizeSentence(scan.size, scan.side)}. Beside this: ${object.name}`}
        className="rounded-plate bg-sunk p-4"
      >
        <div
          className="mx-auto flex items-end justify-center border-b border-ink-3"
          style={{ maxWidth: `${frame * MOST_PX_PER_CM}px`, columnGap: share(GAP_CM) }}
        >
          <div className="shrink-0" style={{ width: share(pieceWidth) }}>
            <PieceCrop piece={scan} eager />
          </div>
          <div
            className="grid shrink-0 place-items-center rounded-control border-2 border-ink-2 bg-raised font-ui text-caption text-ink-2"
            style={{ width: share(object.widthCm), aspectRatio: `${object.widthCm} / ${object.heightCm}` }}
          >
            {object.label}
          </div>
        </div>
      </div>
      <figcaption className="font-ui text-caption text-ink-3">
        {view} {object.name}.
      </figcaption>
    </figure>
  );
}
