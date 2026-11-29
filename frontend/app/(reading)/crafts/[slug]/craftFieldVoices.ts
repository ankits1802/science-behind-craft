import { cache } from "react";

import { FIELD_VOICES_PATH, fieldVoicesListShape, type FieldListKind, type FieldVoicesList } from "@/lib/fieldVoicesContract";
import type { FieldVoicesFirst } from "@/lib/fieldVoicesView";
import { craftPageTag, STATIC_FETCH_TIMEOUT_MS } from "@/lib/server/readingPages";
import { partOrAbsent, publicFetch } from "@/lib/server/serverFetch";
import { parseShape } from "@/lib/shape";
import { STATIC_PAGE_REVALIDATE_SECONDS } from "@/lib/sitePagesContract";

export const FIELD_VOICES_UNAVAILABLE = "The craft's field voices could not be read";

async function firstPage(slug: string, kind: FieldListKind): Promise<FieldVoicesList | null> {
  const read = (revalidateSeconds: number) =>
    publicFetch(FIELD_VOICES_PATH(slug, kind, null), {
      parse: (body) => parseShape(fieldVoicesListShape, body),
      tags: [craftPageTag(slug)],
      revalidateSeconds,
      deps: { timeoutMs: STATIC_FETCH_TIMEOUT_MS }
    });
  return partOrAbsent(read, { revalidateSeconds: STATIC_PAGE_REVALIDATE_SECONDS, unavailable: FIELD_VOICES_UNAVAILABLE });
}

export const craftFieldVoices = cache(async (slug: string): Promise<FieldVoicesFirst | null> => {
  const [quotes, images] = await Promise.all([firstPage(slug, "quotes"), firstPage(slug, "images")]);
  return quotes && images ? { quotes, images } : null;
});
