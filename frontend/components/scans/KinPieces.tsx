import { PieceThumb } from "@/components/scans/PieceThumb";
import { SiteLink } from "@/components/ui/SiteLink";
import { UNNAMED_GROUP, scanByPiece, scanHref, type Scan } from "@/lib/scans";

function originOf(scan: Scan): string {
  return scan.craft?.name ?? (scan.source ? "Openly licensed scan" : UNNAMED_GROUP);
}

export function KinPieces({ kin }: { kin: readonly string[] }) {
  const scans = kin.flatMap((piece) => scanByPiece(piece) ?? []);
  return (
    <section id="kin" aria-labelledby="kin-title" className="grid min-w-0 scroll-mt-24 gap-4" data-testid="kin-pieces">
      <h2 id="kin-title" className="m-0 font-headline text-h2 text-ink-1">
        Pieces to compare it with
      </h2>
      <ul className="m-0 grid list-none grid-cols-2 gap-4 p-0 md:grid-cols-4">
        {scans.map((scan) => (
          <li key={scan.piece} className="min-w-0">
            <SiteLink href={scanHref(scan.piece)} className="grid gap-2">
              <PieceThumb piece={scan} />
              <span className="font-reading text-body-sm text-indigo underline underline-offset-4">{scan.name}</span>
              <span className="font-ui text-caption text-ink-2">{originOf(scan)}</span>
            </SiteLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
