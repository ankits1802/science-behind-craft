import { cache } from "react";

import { CRAFT_PAGE_PATH } from "@/lib/craftPageContract";
import { REAL_CRAFTS } from "@/lib/real";
import { REAL_GUIDE } from "@/lib/realGuide";
import { guideSlugs, realGuideView, type RealGuideView } from "@/lib/realGuideView";
import type { RealCraft } from "@/lib/realTypes";
import { realPageShape, realView, type RealPageRead, type RealView } from "@/lib/realView";
import { STATIC_FETCH_TIMEOUT_MS, craftPageTag } from "@/lib/server/readingPages";
import { bodyOrAbsent, publicFetch } from "@/lib/server/serverFetch";
import { parseShape } from "@/lib/shape";
import { STATIC_PAGE_REVALIDATE_SECONDS } from "@/lib/sitePagesContract";

export const REAL_UNAVAILABLE = "The marks of hand work could not be read";

const serverRealPage = cache(async (slug: string): Promise<RealPageRead | null> => {
  const result = await publicFetch(CRAFT_PAGE_PATH(slug), {
    parse: (body) => parseShape(realPageShape, body, "ignore"),
    tags: [craftPageTag(slug)],
    revalidateSeconds: STATIC_PAGE_REVALIDATE_SECONDS,
    deps: { timeoutMs: STATIC_FETCH_TIMEOUT_MS }
  });
  return bodyOrAbsent(result, REAL_UNAVAILABLE) ?? null;
});

export const serverReal = cache(async (slug: string): Promise<RealView | null> => {
  const craft = REAL_CRAFTS.find((one) => one.slug === slug);
  return craft ? realView(craft, await serverRealPage(slug)) : null;
});

export async function listedReal(read: (craft: RealCraft) => Promise<RealView | null>): Promise<RealView[]> {
  const settled = await Promise.allSettled(REAL_CRAFTS.map(read));
  const failed = settled.filter((one) => one.status === "rejected");
  if (failed.length === REAL_CRAFTS.length) throw failed[0].reason;
  for (const one of failed) console.warn(String(one.reason));
  return settled.flatMap((one) => (one.status === "fulfilled" && one.value ? [one.value] : []));
}

export async function readPages(slugs: readonly string[], read: (slug: string) => Promise<RealPageRead | null>): Promise<Map<string, RealPageRead>> {
  const settled = await Promise.allSettled(slugs.map(async (slug) => [slug, await read(slug)] as const));
  return new Map(
    settled.flatMap((one) => {
      if (one.status === "rejected") return [];
      const [slug, page] = one.value;
      return page ? [[slug, page] as const] : [];
    })
  );
}

export async function serverRealIndex(): Promise<{ crafts: RealView[]; guide: RealGuideView }> {
  const crafts = await listedReal((craft) => serverReal(craft.slug));
  return { crafts, guide: realGuideView(REAL_GUIDE, await readPages(guideSlugs(REAL_GUIDE), serverRealPage), crafts) };
}
