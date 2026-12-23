import { ScanHandoff } from "@/components/scans/ScanHandoff";
import { ScanViewer } from "@/components/scans/ScanViewer";
import { ToScale } from "@/components/scans/ToScale";
import { SiteLink } from "@/components/ui/SiteLink";
import { neighbours, scanHref, type Scan } from "@/lib/scans";
import { sizeSentence, type ScanSize } from "@/lib/scansSizes";

const LINK = "text-indigo underline underline-offset-4 hover:text-indigo-hover";

function Origin({ scan }: { scan: Scan }) {
  if (scan.craft) {
    return (
      <p className="m-0 font-ui text-ui text-ink-2">
        <SiteLink href={`/crafts/${scan.craft.slug}`} className={LINK}>
          {scan.craft.name}
        </SiteLink>
        , as the Centre’s workshop records it.
      </p>
    );
  }
  return (
    <p className="m-0 font-ui text-ui text-ink-2">
      {scan.source ? "An openly licensed scan by its maker." : "From the Centre’s workshops."}
    </p>
  );
}

function Estimate({ size }: { size: ScanSize }) {
  const [low, high] = size.rangeCm;
  return (
    <details className="border-t border-rule pt-3 font-ui text-ui text-ink-2">
      <summary className="min-h-target cursor-pointer text-indigo">How we estimated the size</summary>
      <div className="grid gap-2 pt-2">
        <p className="m-0">{size.reasoning}</p>
        <p className="m-0">
          Our range: {low === high ? `${low}` : `${low} to ${high}`} cm. The scan keeps the piece’s
          proportions, not its size.
        </p>
        <p className="m-0">{size.comparables.length === 1 ? "One comparable:" : "Compared with:"}</p>
        <ul className="m-0 grid gap-1 ps-5">
          {size.comparables.map((comparable) => (
            <li key={comparable.url}>
              <a href={comparable.url} className={LINK} rel="noreferrer">
                {comparable.what}
              </a>
              : {comparable.size}
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}

function Neighbours({ piece }: { piece: string }) {
  const { previous, next } = neighbours(piece);
  return (
    <nav
      aria-label="More pieces"
      className="flex flex-wrap justify-between gap-4 border-t border-rule pt-4 font-ui text-ui"
    >
      <SiteLink href={scanHref(previous.piece)} className={LINK}>
        Before: {previous.name}
      </SiteLink>
      <SiteLink href={scanHref(next.piece)} className={LINK}>
        Next: {next.name}
      </SiteLink>
    </nav>
  );
}

export function ScanPiecePage({ scan }: { scan: Scan }) {
  return (
    <article className="grid min-w-0 gap-6 pb-section">
      <header className="grid gap-2 pt-6">
        <p className="kicker">
          <SiteLink href="/scans" className={LINK}>
            Hold it in your room
          </SiteLink>
        </p>
        <h1 className="m-0 font-headline text-h2 text-ink-1">{scan.name}</h1>
        <Origin scan={scan} />
      </header>
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:grid-rows-[auto_1fr] lg:gap-x-6">
        <div className="grid min-w-0 gap-3 lg:col-start-2 lg:row-start-1">
          <p className="m-0 font-headline text-h3 text-ink-1" data-testid="scan-size">
            {sizeSentence(scan.size)}
          </p>
          <ScanHandoff key={scan.piece} scan={scan} />
        </div>
        <div className="min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <ScanViewer key={scan.piece} piece={scan} />
        </div>
        <div className="grid min-w-0 gap-4 lg:col-start-2 lg:row-start-2">
          <ToScale scan={scan} />
          <Estimate size={scan.size} />
        </div>
      </div>
      <Neighbours piece={scan.piece} />
    </article>
  );
}
