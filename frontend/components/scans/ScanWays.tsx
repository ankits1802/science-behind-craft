import { CitedReading, ListedSources } from "@/components/answer/CitedReading";
import { CitedFact } from "@/components/scans/CitedFact";
import { CITED_HEADING, CITED_LEAD, CitedNotice } from "@/components/scans/CitedNotice";
import { PieceCrop } from "@/components/scans/PieceCrop";
import { SiteLink } from "@/components/ui/SiteLink";
import { listedSourceNumbers } from "@/lib/citations";
import { cropShare, scanByPiece, scanHref, type Scan } from "@/lib/scans";
import type { CitedWay, CitedWays } from "@/lib/scansWays";

export const WAYS_TITLE = "Start from the craft or the material";

function WayPiece({ scan }: { scan: Scan }) {
  return (
    <li>
      <SiteLink href={scanHref(scan.piece)} className="flex min-h-target items-center gap-3">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-control bg-sunk p-1">
          <span className="block" style={{ width: cropShare(scan) }}>
            <PieceCrop piece={scan} />
          </span>
        </span>
        <span className="font-ui text-ui text-indigo underline underline-offset-4">{scan.name}</span>
      </SiteLink>
    </li>
  );
}

function Way({ way }: { way: CitedWay }) {
  return (
    <li className="grid min-w-0 gap-4 border-t border-rule pt-4 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-8">
      <div className="grid content-start gap-2">
        <h3 className="m-0 font-headline text-h3 text-ink-1">{way.title}</h3>
        {way.facts.map((fact) => (
          <CitedFact key={fact.id} fact={fact} />
        ))}
      </div>
      <ul className="m-0 grid list-none content-start gap-2 p-0">
        {way.pieces.map((piece) => {
          const scan = scanByPiece(piece);
          return scan ? <WayPiece key={piece} scan={scan} /> : null;
        })}
      </ul>
    </li>
  );
}

export function ScanWays({ cited }: { cited: CitedWays }) {
  if (cited.ways.length === 0) return <CitedNotice id="ways" title={WAYS_TITLE} state="missing" />;
  return (
    <CitedReading sources={cited.sources} numbers={listedSourceNumbers(cited.sources)}>
      <section
        id="ways"
        aria-labelledby="ways-title"
        className="grid min-w-0 scroll-mt-24 gap-4"
        data-testid="scan-ways"
      >
        <h2 id="ways-title" className={CITED_HEADING}>
          {WAYS_TITLE}
        </h2>
        <p className={CITED_LEAD}>
          The cited lines are about each craft or material in general, not about these pieces. Pieces whose craft the
          workshop has not named are set beside their material only.
        </p>
        <ol className="m-0 grid list-none gap-6 p-0">
          {cited.ways.map((way) => (
            <Way key={way.way} way={way} />
          ))}
        </ol>
      </section>
      <ListedSources sources={cited.sources} idPrefix="scan-source" />
    </CitedReading>
  );
}
