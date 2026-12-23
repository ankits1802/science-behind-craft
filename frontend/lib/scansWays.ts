import type { FactAddress } from "@/lib/pieceReadings";
import { factsAt, sourcesOf, type FactPages, type ScanFact } from "@/lib/scansView";
import ways from "@/lib/scansWays.json";
import type { SourceRef } from "@/lib/types";

export type ScanWay = { way: string; title: string; facts: readonly FactAddress[]; pieces: readonly string[] };

export const SCAN_WAYS = ways as unknown as readonly ScanWay[];

export type CitedWay = { way: string; title: string; facts: ScanFact[]; pieces: readonly string[] };

export type CitedWays = { ways: CitedWay[]; sources: SourceRef[] };

export function citedWays(pages: FactPages): CitedWays {
  const cited = SCAN_WAYS.map((one) => ({ ...one, facts: factsAt(one.facts, pages) }));
  const ways = cited.filter((one) => one.facts.length > 0);
  return { ways, sources: sourcesOf(ways.flatMap((one) => one.facts), pages) };
}
