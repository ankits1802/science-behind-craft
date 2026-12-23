import type { ReactNode } from "react";

import { CitedReading, ListedSources } from "@/components/answer/CitedReading";
import { CitedFact } from "@/components/scans/CitedFact";
import { CITED_HEADING, CITED_LEAD, CitedNotice } from "@/components/scans/CitedNotice";
import { PieceGap } from "@/components/scans/PieceGap";
import { listedSourceNumbers } from "@/lib/citations";
import { factAddresses, type PieceReading } from "@/lib/pieceReadings";
import type { Scan } from "@/lib/scans";
import type { CitedPiece, ScanFact } from "@/lib/scansView";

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
    <ol className="m-0 grid list-none gap-x-8 gap-y-5 p-0 lg:grid-cols-2">
      {steps.map((step) => (
        <li key={step.title} className="grid content-start gap-2 border-s-2 border-rule ps-4">
          <h3 className="m-0 font-headline text-h3 text-ink-1">{step.title}</h3>
          <Facts facts={step.facts} />
        </li>
      ))}
    </ol>
  );
}

function Differ({ facts }: { facts: readonly ScanFact[] }) {
  if (facts.length === 0) return null;
  return (
    <div className="grid gap-2" data-testid="piece-differ">
      <h3 className="m-0 font-headline text-h3 text-ink-1">Where accounts differ</h3>
      <Facts facts={facts} />
    </div>
  );
}

function CraftLink({ scan }: { scan: Scan }) {
  if (!scan.craft) return null;
  return (
    <p className="m-0 font-ui text-ui">
      <a href={`/crafts/${scan.craft.slug}`} className="kv-link">
        Read the whole page on {scan.craft.name}
      </a>
    </p>
  );
}

type NoticeProps = { scan: Scan; reading: PieceReading; state: "waiting" | "missing"; children: ReactNode };

export function MakingNotice({ scan, reading, state, children }: NoticeProps) {
  if (factAddresses(reading).length === 0) return children;
  return (
    <>
      <CitedNotice id="made" title={headingOf(scan, reading)} state={state}>
        <CraftLink scan={scan} />
      </CitedNotice>
      {children}
    </>
  );
}

type Props = { scan: Scan; reading: PieceReading; cited: CitedPiece; children: ReactNode };

export function PieceMaking({ scan, reading, cited, children }: Props) {
  if (cited.sources.length === 0)
    return (
      <MakingNotice scan={scan} reading={reading} state="missing">
        {children}
      </MakingNotice>
    );
  return (
    <CitedReading sources={cited.sources} numbers={listedSourceNumbers(cited.sources)}>
      <section
        id="made"
        aria-labelledby="made-title"
        className="grid min-w-0 scroll-mt-24 gap-4"
        data-testid="piece-making"
      >
        <h2 id="made-title" className={CITED_HEADING}>
          {headingOf(scan, reading)}
        </h2>
        <p className={CITED_LEAD}>{leadOf(reading)}</p>
        <PieceGap gap={reading.gap} />
        <Facts facts={cited.about} />
        <Steps steps={cited.steps} />
        <Differ facts={cited.differ} />
        <CraftLink scan={scan} />
      </section>
      {children}
      <ListedSources sources={cited.sources} idPrefix="scan-source" />
    </CitedReading>
  );
}
