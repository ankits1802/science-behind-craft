import { cache } from "react";

import { CRAFT_PAGE_PATH } from "@/lib/craftPageContract";
import { REAL_CRAFTS, type RealCraft } from "@/lib/real";
import { realPageShape, realView, type RealView } from "@/lib/realView";
import { STATIC_FETCH_TIMEOUT_MS, craftPageTag } from "@/lib/server/readingPages";
import { bodyOrAbsent, publicFetch, type ServerFetchDeps } from "@/lib/server/serverFetch";
import { parseShape } from "@/lib/shape";
import { STATIC_PAGE_REVALIDATE_SECONDS } from "@/lib/sitePagesContract";

export const REAL_UNAVAILABLE = "The marks of hand work could not be read";

export async function readReal(craft: RealCraft, deps?: Partial<ServerFetchDeps>): Promise<RealView | null> {
  const result = await publicFetch(CRAFT_PAGE_PATH(craft.slug), {
    parse: (body) => parseShape(realPageShape, body, "ignore"),
    tags: [craftPageTag(craft.slug)],
    revalidateSeconds: STATIC_PAGE_REVALIDATE_SECONDS,
    deps: { timeoutMs: STATIC_FETCH_TIMEOUT_MS, ...deps }
  });
  return realView(craft, bodyOrAbsent(result, REAL_UNAVAILABLE) ?? null);
}

export const serverReal = cache(async (slug: string): Promise<RealView | null> => {
  const craft = REAL_CRAFTS.find((one) => one.slug === slug);
  return craft ? readReal(craft) : null;
});

export async function listedReal(read: (craft: RealCraft) => Promise<RealView | null>): Promise<RealView[]> {
  const settled = await Promise.allSettled(REAL_CRAFTS.map(read));
  const failed = settled.filter((one) => one.status === "rejected");
  if (failed.length === REAL_CRAFTS.length) throw failed[0].reason;
  for (const one of failed) console.warn(String(one.reason));
  return settled.flatMap((one) => (one.status === "fulfilled" && one.value ? [one.value] : []));
}

export const serverReals = () => listedReal((craft) => serverReal(craft.slug));
