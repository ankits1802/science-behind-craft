import { LeaveAsDocument } from "@/components/scans/LeaveAsDocument";
import { KinPieces } from "@/components/scans/KinPieces";
import { CitedPart } from "@/components/scans/CitedPart";
import { PieceGap } from "@/components/scans/PieceGap";
import { MakingNotice, PieceMaking } from "@/components/scans/PieceMaking";
import { ScanHandoff } from "@/components/scans/ScanHandoff";
import { ScanViewer } from "@/components/scans/ScanViewer";
import { SeenParts } from "@/components/scans/SeenParts";
import { ToScale } from "@/components/scans/ToScale";
import { SiteLink } from "@/components/ui/SiteLink";
import { TextLink } from "@/components/ui/TextLink";
import type { Arrival } from "@/lib/arrival";
import { factAddresses, pieceReading, type PieceReading } from "@/lib/pieceReadings";
import { isSized, isUnnamed, neighbours, poseNote, scanHref, type Scan } from "@/lib/scans";
import { sizeSentence, type ScanSize } from "@/lib/scansSizes";
import type { CitedPiece } from "@/lib/scansView";

const LINK = "text-indigo underline underline-offset-4 hover:text-indigo-hover";

function Origin({ scan }: { scan: Scan }) {
  if (scan.craft) {
    return (
      <p className="m-0 font-ui text-ui text-ink-2">
        <a href={`/crafts/${scan.craft.slug}`} className={LINK}>
          {scan.craft.name}
        </a>
        , as the Centre’s workshop records it.
      </p>
    );
  }
  return (
    <p className="m-0 font-ui text-ui text-ink-2">
      {scan.source
        ? "An openly licensed 3D scan; who scanned it is credited below."
        : "From the Centre’s workshops."}
    </p>
  );
}

function Comparables({ size }: { size: ScanSize }) {
  return (
    <>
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
      <p className="m-0">Where a listing gives one figure, we read it as the side we name.</p>
    </>
  );
}

function Estimate({ scan }: { scan: Scan }) {
  return (
    <details className="border-t border-rule pt-3 font-ui text-ui text-ink-2">
      <summary className="min-h-target cursor-pointer text-indigo">
        {scan.size ? "How we estimated the size" : "Why no size is given"}
      </summary>
      <div className="grid gap-2 pt-2">
        <p className="m-0">
          {scan.size?.reasoning ??
            "We could open no comparable that matches its proportions, so we give no size and no camera."}
        </p>
        {isUnnamed(scan) ? (
          <p className="m-0">Compared for size only; the workshop has not named this piece’s craft.</p>
        ) : null}
        <p className="m-0">The scan keeps the piece’s proportions, not its size.</p>
        {scan.size ? <Comparables size={scan.size} /> : null}
      </div>
    </details>
  );
}

function Size({ scan }: { scan: Scan }) {
  const notes = [poseNote(scan), scan.note].filter(Boolean).join(" ");
  return (
    <div className="grid gap-3 lg:col-start-2 lg:row-start-1">
      <p className="m-0 font-headline text-h3 text-ink-1" data-testid="scan-size">
        {sizeSentence(scan.size, scan.side)}
      </p>
      {notes ? <p className="m-0 font-ui text-ui text-ink-2">{notes}</p> : null}
      {isSized(scan) ? <ScanHandoff key={scan.piece} scan={scan} /> : null}
    </div>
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

function Contents({ reading }: { reading: PieceReading }) {
  const made = reading.material ? `About ${reading.material}` : "How the craft is made";
  return (
    <nav aria-label="On this page" className="border-t border-rule pt-4 font-ui text-ui" data-testid="piece-contents">
      <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0">
        <li>
          <a href="#look" className={LINK}>
            What to look for
          </a>
        </li>
        {factAddresses(reading).length > 0 ? (
          <li>
            <a href="#made" className={LINK}>
              {made}
            </a>
          </li>
        ) : null}
        <li>
          <a href="#kin" className={LINK}>
            Pieces to compare
          </a>
        </li>
      </ul>
    </nav>
  );
}

function Making({ scan, reading, cited }: { scan: Scan; reading: PieceReading; cited: Arrival<CitedPiece> }) {
  const kin = <KinPieces kin={reading.kin} />;
  return (
    <CitedPart
      arrival={cited}
      waiting={
        <MakingNotice scan={scan} reading={reading} state="waiting">
          {kin}
        </MakingNotice>
      }
      draw={(facts) => (
        <PieceMaking scan={scan} reading={reading} cited={facts}>
          {kin}
        </PieceMaking>
      )}
    />
  );
}

export function ScanPiecePage({ scan, cited }: { scan: Scan; cited: Arrival<CitedPiece> }) {
  const reading = pieceReading(scan.piece);
  return (
    <article className="grid min-w-0 gap-8 pb-section">
      <LeaveAsDocument />
      <header className="grid gap-2 pt-6">
        <TextLink href="/scans" standalone className="justify-self-start">
          All the scans
        </TextLink>
        <h1 className="m-0 font-headline text-h2 text-ink-1">{scan.name}</h1>
        <Origin scan={scan} />
      </header>
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:grid-rows-[auto_1fr] lg:gap-x-6">
        <Size scan={scan} />
        <div className="min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <ScanViewer key={scan.piece} piece={scan} />
        </div>
        <div className="grid min-w-0 gap-4 lg:col-start-2 lg:row-start-2">
          {isSized(scan) ? <ToScale scan={scan} /> : null}
          <Estimate scan={scan} />
        </div>
      </div>
      <Contents reading={reading} />
      <SeenParts scan={scan} reading={reading} />
      {factAddresses(reading).length === 0 ? <PieceGap gap={reading.gap} /> : null}
      <Making scan={scan} reading={reading} cited={cited} />
      <Neighbours piece={scan.piece} />
    </article>
  );
}
