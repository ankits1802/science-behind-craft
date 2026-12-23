import { PieceCrop } from "@/components/scans/PieceCrop";
import { cropShare } from "@/lib/scans";
import type { ScanPiece } from "@/lib/scansPieces";

export function PieceThumb({ piece }: { piece: ScanPiece }) {
  return (
    <span className="flex aspect-square items-center justify-center rounded-plate bg-sunk p-2">
      <span className="block" style={{ width: cropShare(piece) }}>
        <PieceCrop piece={piece} />
      </span>
    </span>
  );
}
