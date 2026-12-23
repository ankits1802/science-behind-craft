import { posterUrl } from "@/lib/scans";
import type { ScanPiece } from "@/lib/scansPieces";

const POSTER = { width: 1200, height: 900 };

export function PieceCrop({ piece, eager = false }: { piece: ScanPiece; eager?: boolean }) {
  const [left, top, width, height] = piece.crop;
  return (
    <div className="w-full overflow-hidden" style={{ aspectRatio: `${width} / ${height}` }}>
      <img
        src={posterUrl(piece)}
        alt=""
        width={POSTER.width}
        height={POSTER.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="block h-auto max-w-none"
        style={{
          width: `${(POSTER.width / width) * 100}%`,
          transform: `translate(${(-left / POSTER.width) * 100}%, ${(-top / POSTER.height) * 100}%)`
        }}
      />
    </div>
  );
}
