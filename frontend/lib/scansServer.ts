import { cache } from "react";

import { CRAFT_PAGE_PATH } from "@/lib/craftPageContract";
import { factAddresses, pieceReading, type FactAddress } from "@/lib/pieceReadings";
import { citedPiece, craftsOf, scanFactPageShape, type CitedPiece, type FactPages, type ScanFactPage } from "@/lib/scansView";
import { craftPageTag } from "@/lib/server/readingPages";
import { partOrAbsent, publicFetch, type ServerFetchDeps } from "@/lib/server/serverFetch";
import { parseShape } from "@/lib/shape";
import { SCAN_WAYS, citedWays, type CitedWays } from "@/lib/scansWays";
import { STATIC_PAGE_REVALIDATE_SECONDS } from "@/lib/sitePagesContract";

const UNAVAILABLE = "The facts beside a scan could not be read";

function readFacts(slug: string, deps?: Partial<ServerFetchDeps>): Promise<ScanFactPage | null> {
  const read = (revalidateSeconds: number) =>
    publicFetch(CRAFT_PAGE_PATH(slug), {
      parse: (body) => parseShape(scanFactPageShape, body, "ignore"),
      tags: [craftPageTag(slug)],
      revalidateSeconds,
      deps
    });
  return partOrAbsent(read, {
    revalidateSeconds: STATIC_PAGE_REVALIDATE_SECONDS,
    unavailable: `${UNAVAILABLE}: ${slug}`
  });
}

export async function readFactPages(
  addresses: readonly FactAddress[],
  deps?: Partial<ServerFetchDeps>
): Promise<FactPages> {
  const read = await Promise.all(
    craftsOf(addresses).map(async (slug) => [slug, await readFacts(slug, deps)] as const)
  );
  return new Map(read.flatMap(([slug, page]) => (page ? [[slug, page] as const] : [])));
}

export const serverPiece = cache(async (piece: string): Promise<CitedPiece> => {
  const reading = pieceReading(piece);
  return citedPiece(reading, await readFactPages(factAddresses(reading)));
});

export const serverWays = cache(
  async (): Promise<CitedWays> => citedWays(await readFactPages(SCAN_WAYS.flatMap((one) => one.facts)))
);
