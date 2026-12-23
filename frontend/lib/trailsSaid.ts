import type { Cited, TrailAsk, TrailPart, TrailTelling } from "@/lib/trails";
import type { TrailClaim, TrailPageRead, TrailStopView } from "@/lib/trailsView";
import type { Citation, SourceRef } from "@/lib/types";

export type CitedLine = { text: string; citations: Citation[] };
export type TellingView = { part: TrailPart; title: string | null; claims: TrailClaim[] };
export type AskView = { ask: string; cells: CitedLine[] };

type Claims = ReadonlyMap<string, TrailClaim>;
type Said = { why: readonly CitedLine[]; stops: readonly TrailStopView[]; asks: readonly AskView[]; leaves: readonly CitedLine[] };

export const PART_NAMES: Readonly<Record<TrailPart, string>> = {
  material: "The material",
  makers: "Who makes it",
  work: "The work",
  look: "What to look for",
  place: "The place"
};

export function heldRecord(pages: readonly TrailPageRead[]): { claims: Claims; sources: ReadonlyMap<string, SourceRef> } {
  return {
    claims: new Map(pages.flatMap((page) => page.claims.filter((claim) => claim.citations.length > 0).map((claim) => [claim.id, claim] as const))),
    sources: new Map(pages.flatMap((page) => page.sources.map((source) => [source.id, source] as const)))
  };
}

function saidLine(said: Cited, claims: Claims): CitedLine | null {
  const held = said.claims.flatMap((id) => claims.get(id) ?? []);
  return held.length === said.claims.length ? { text: said.text, citations: held.flatMap((claim) => claim.citations) } : null;
}

export const saidLines = (lines: readonly Cited[], claims: Claims): CitedLine[] => lines.flatMap((line) => saidLine(line, claims) ?? []);

export function saidTelling(tellings: readonly TrailTelling[], claims: Claims): TellingView[] {
  return tellings.flatMap(({ part, title, claims: ids }) => {
    const held = ids.flatMap((id) => claims.get(id) ?? []);
    return held.length > 0 ? [{ part, title: held.length === ids.length ? title : null, claims: held }] : [];
  });
}

export function saidAsks(asks: readonly TrailAsk[], stops: readonly number[], claims: Claims): AskView[] {
  return asks.flatMap(({ ask, cells }) => {
    const held = stops.flatMap((at) => (cells[at] ? (saidLine(cells[at], claims) ?? []) : []));
    return held.length === stops.length ? [{ ask, cells: held }] : [];
  });
}

export function citedSources(lines: readonly { citations: Citation[] }[], sources: ReadonlyMap<string, SourceRef>): SourceRef[] {
  const cited = lines.flatMap((line) => line.citations);
  return [...new Set(cited.map((citation) => citation.sourceId))].flatMap((id) => sources.get(id) ?? []);
}

export function usedSources({ why, stops, asks, leaves }: Said, sources: ReadonlyMap<string, SourceRef>): SourceRef[] {
  const walked = stops.flatMap((stop) => [...(stop.change?.said ?? []), ...stop.see, ...stop.tell.flatMap((telling) => telling.claims), ...(stop.season ? [stop.season.claim] : [])]);
  return citedSources([...why, ...walked, ...asks.flatMap((ask) => ask.cells), ...leaves], sources);
}
