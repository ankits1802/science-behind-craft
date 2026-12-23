import { checkedCraftPage } from "@/lib/craftPageChecks";
import { CRAFT_PAGE_PATH, craftPageShape, type CraftPage } from "@/lib/craftPageContract";
import type { StageAfters } from "@/lib/making";
import { stageAfters } from "@/lib/makingRecord";
import { craftPageTag, STATIC_FETCH_TIMEOUT_MS } from "@/lib/server/readingPages";
import { bodyOrAbsent, publicFetch } from "@/lib/server/serverFetch";
import { parseShape } from "@/lib/shape";
import { STATIC_PAGE_REVALIDATE_SECONDS } from "@/lib/sitePagesContract";

export type CraftPageWithAfters = { page: CraftPage; afters: StageAfters };

export async function craftPageWithAfters(slug: string, unavailable: string): Promise<CraftPageWithAfters | null> {
  const result = await publicFetch(CRAFT_PAGE_PATH(slug), {
    parse: (body) => ({ page: checkedCraftPage(parseShape(craftPageShape, body)), afters: stageAfters(body) }),
    tags: [craftPageTag(slug)],
    revalidateSeconds: STATIC_PAGE_REVALIDATE_SECONDS,
    deps: { timeoutMs: STATIC_FETCH_TIMEOUT_MS }
  });
  return bodyOrAbsent(result, unavailable);
}
