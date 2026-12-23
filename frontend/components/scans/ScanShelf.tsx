import { PieceThumb } from "@/components/scans/PieceThumb";
import { SiteLink } from "@/components/ui/SiteLink";
import { SCANS, byCraft, scanHref, type Scan } from "@/lib/scans";
import { sizeSentence } from "@/lib/scansSizes";

function Card({ scan }: { scan: Scan }) {
  return (
    <li className="min-w-0">
      <SiteLink href={scanHref(scan.piece)} className="group grid gap-2">
        <PieceThumb piece={scan} />
        <span className="font-reading text-body-sm text-indigo underline underline-offset-4">
          {scan.name}
        </span>
        <span className="font-ui text-label text-ink-2">{sizeSentence(scan.size, scan.side)}</span>
        {scan.finish === "plain" ? (
          <span className="font-ui text-caption text-ink-3">Shape only, not its colour</span>
        ) : null}
      </SiteLink>
    </li>
  );
}

export function ScanShelf() {
  return (
    <div className="grid gap-8" data-testid="scan-shelf">
      {byCraft(SCANS).map(([craft, scans]) => (
        <section key={craft} className="grid gap-4">
          <h2 className="m-0 font-headline text-h3 text-ink-1">{craft}</h2>
          <ul className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-8 p-0 md:grid-cols-3 lg:grid-cols-4">
            {scans.map((scan) => (
              <Card key={scan.piece} scan={scan} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
