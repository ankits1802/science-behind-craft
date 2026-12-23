import { citationShape, sourceRefShape } from "@/lib/answerShapes";
import { factAddresses, type FactAddress, type PieceReading } from "@/lib/pieceReadings";
import { boolean, list, object, optional, text, type Shape } from "@/lib/shape";
import type { Citation, SourceRef } from "@/lib/types";

export type ScanFact = {
  id: string;
  text: string;
  level: string;
  sourcesDiffer?: boolean;
  citations: Citation[];
};

export type ScanFactPage = { claims: ScanFact[]; sources: SourceRef[] };

export type FactPages = ReadonlyMap<string, ScanFactPage>;

export type CitedPiece = {
  about: ScanFact[];
  steps: { title: string; facts: ScanFact[] }[];
  differ: ScanFact[];
  sources: SourceRef[];
};

export const scanFactPageShape: Shape<ScanFactPage> = object<ScanFactPage>({
  claims: list(
    object<ScanFact>({ id: text, text, level: text, sourcesDiffer: optional(boolean), citations: list(citationShape) })
  ),
  sources: list(sourceRefShape)
});

export const craftOf = (address: FactAddress): string => address.split("#")[0];
const claimOf = (address: FactAddress): string => address.split("#")[1];

export function craftsOf(addresses: readonly FactAddress[]): string[] {
  return [...new Set(addresses.map(craftOf))];
}

export function factsAt(addresses: readonly FactAddress[], pages: FactPages): ScanFact[] {
  return addresses.flatMap((address) => {
    const fact = pages.get(craftOf(address))?.claims.find((claim) => claim.id === claimOf(address));
    return fact && fact.level !== "HYPOTHESIS" && fact.citations.length > 0 ? [fact] : [];
  });
}

export function sourcesOf(facts: readonly ScanFact[], pages: FactPages): SourceRef[] {
  const listed = new Map([...pages.values()].flatMap((page) => page.sources).map((source) => [source.id, source]));
  const cited = new Set(facts.flatMap((fact) => fact.citations.map((citation) => citation.sourceId)));
  return [...cited].flatMap((id) => listed.get(id) ?? []);
}

export function citedPiece(reading: PieceReading, pages: FactPages): CitedPiece {
  const steps = reading.steps
    .map((step) => ({ title: step.title, facts: factsAt(step.facts, pages) }))
    .filter((step) => step.facts.length > 0);
  return {
    about: factsAt(reading.about, pages),
    steps,
    differ: factsAt(reading.differ, pages),
    sources: sourcesOf(factsAt(factAddresses(reading), pages), pages)
  };
}
