import { cache } from "react";

import { makingView, type MakingView } from "@/lib/making";
import { stageAfters } from "@/lib/makingRecord";
import { makingScript } from "@/components/making/scripts";
import { checkedCraftPage } from "@/lib/craftPageChecks";
import { CRAFT_PAGE_PATH, craftPageShape } from "@/lib/craftPageContract";
import { craftPageTag, STATIC_FETCH_TIMEOUT_MS } from "@/lib/server/readingPages";
import { bodyOrAbsent, publicFetch } from "@/lib/server/serverFetch";
import { parseShape } from "@/lib/shape";
import { STATIC_PAGE_REVALIDATE_SECONDS } from "@/lib/sitePagesContract";

import { CRAFT_RECORD_UNAVAILABLE } from "../craftRecordPage";

export const madeRecord = cache(async (slug: string): Promise<MakingView | null> => {
  const script = makingScript(slug);
  if (!script) return null;
  const result = await publicFetch(CRAFT_PAGE_PATH(script.slug), {
    parse: (body) => ({ page: checkedCraftPage(parseShape(craftPageShape, body)), afters: stageAfters(body) }),
    tags: [craftPageTag(script.slug)],
    revalidateSeconds: STATIC_PAGE_REVALIDATE_SECONDS,
    deps: { timeoutMs: STATIC_FETCH_TIMEOUT_MS }
  });
  const record = bodyOrAbsent(result, CRAFT_RECORD_UNAVAILABLE);
  return record ? makingView(record.page, script, record.afters) : null;
});
