import type { ReactNode } from "react";

import { CitedReading, ListedSources } from "@/components/answer/CitedReading";
import { CitedFact } from "@/components/scans/CitedFact";
import { listedSourceNumbers } from "@/lib/citations";
import type { PieceReading } from "@/lib/pieceReadings";
import type { Scan } from "@/lib/scans";
import type { CitedPiece, ScanFact } from "@/lib/scansView";

const HEADING = "m-0 font-headline text-h2 text-ink-1";
const NOTE = "m-0 max-w-measure font-ui text-ui text-ink-2";

function headingOf(scan: Scan, reading: PieceReading): string {
  if (reading.material) return `About ${reading.material} in general`;
  return `How ${reading.title ?? scan.craft?.name} is made`;
}

function leadOf(reading: PieceReading): string {
  if (reading.material)
    return `The workshop has not named this piece’s craft or place, so these lines are about ${reading.material} only. None was said of this piece.`;
  return "These lines are about the craft in general, from its published sources. None was said of this piece.";
}

function Facts({ facts }: { facts: readonly ScanFact[] }) {
  return facts.map((fact) => <CitedFact key={fact.id} fact={fact} />);
}

function Steps({ steps }: { steps: CitedPiece["steps"] }) {
  return (
    <ol className="m-0 grid list-none gap-5 p-0">
      {steps.map((step) => (
        <li key={step.title} className="grid gap-2 border-s-2 border-rule ps-4">
          <h3 className="m-0 font-headline text-h3 text-ink-1">{step.title}</h3>
          <Facts facts={step.facts} />
        </li>
      ))}
    </ol>
  );
}

type Props = { scan: Scan; reading: PieceReading; cited: CitedPiece; children: ReactNode };

export function PieceMaking({ scan, reading, cited, children }: Props) {
  if (cited.sources.length === 0) return children;
  return (
    <CitedReading sources={cited.sources} numbers={listedSourceNumbers(cited.sources)}>
      <section
        id="made"
        aria-labelledby="made-title"
        className="grid min-w-0 scroll-mt-24 gap-4"
        data-testid="piece-making"
      >
        <h2 id="made-title" className={HEADING}>
          {headingOf(scan, reading)}
        </h2>
        <p className={NOTE}>{leadOf(reading)}</p>
        <Facts facts={cited.about} />
        <Steps steps={cited.steps} />
        {cited.differ.length > 0 ? (
          <div className="grid gap-2" data-testid="piece-differ">
            <h3 className="m-0 font-headline text-h3 text-ink-1">Other accounts</h3>
            <Facts facts={cited.differ} />
          </div>
        ) : null}
        {scan.craft ? (
          <p className="m-0 font-ui text-ui">
            <a href={`/crafts/${scan.craft.slug}`} className="kv-link">
              Read the whole page on {scan.craft.name}
            </a>
          </p>
        ) : null}
      </section>
      {children}
      <ListedSources sources={cited.sources} idPrefix="scan-source" />
    </CitedReading>
  );
}
