import { cache } from "react";

import { CRAFT_PAGE_PATH } from "@/lib/craftPageContract";
import { DISTRICT_CRAFTS_PATH } from "@/lib/districtCraftsContract";
import { STATIC_FETCH_TIMEOUT_MS, craftPageTag } from "@/lib/server/readingPages";
import { publicFetch, type ServerFetchDeps } from "@/lib/server/serverFetch";
import { parseShape, type Shape } from "@/lib/shape";
import { STATIC_PAGE_REVALIDATE_SECONDS } from "@/lib/sitePagesContract";
import { TRAILS, type Trail } from "@/lib/trails";
import { trailDistrictShape, trailPageShape, trailPointsShape, trailView, type TrailView } from "@/lib/trailsView";

export const TRAILS_TAG = "trails";
export const TRAILS_UNAVAILABLE = "The craft trails could not be read";

export async function storedOrAbsent<T>(path: string, shape: Shape<T>, tags: readonly string[], deps?: Partial<ServerFetchDeps>): Promise<T | null> {
  const result = await publicFetch(path, {
    parse: (body) => parseShape(shape, body, "ignore"),
    tags,
    revalidateSeconds: STATIC_PAGE_REVALIDATE_SECONDS,
    deps: { timeoutMs: STATIC_FETCH_TIMEOUT_MS, ...deps }
  });
  if (result.ok) return result.body;
  if (result.status === 404) return null;
  throw new Error(`${TRAILS_UNAVAILABLE}: ${path} ${result.failure}`);
}

export async function readTrail(trail: Trail, deps?: Partial<ServerFetchDeps>): Promise<TrailView | null> {
  const slugs = [...new Set(trail.stops.map((stop) => stop.craft))];
  const lgds = [...new Set(trail.stops.map((stop) => stop.district))];
  const [points, pages, districts] = await Promise.all([
    storedOrAbsent("/map/crafts", trailPointsShape, [TRAILS_TAG], deps),
    Promise.all(slugs.map(async (slug) => [slug, await storedOrAbsent(CRAFT_PAGE_PATH(slug), trailPageShape, [craftPageTag(slug)], deps)] as const)),
    Promise.all(lgds.map(async (lgd) => [lgd, await storedOrAbsent(DISTRICT_CRAFTS_PATH(lgd), trailDistrictShape, [TRAILS_TAG], deps)] as const))
  ]);
  return trailView(trail, { points: points ?? [], pages: new Map(pages), districts: new Map(districts) });
}

export const serverTrail = cache(async (slug: string): Promise<TrailView | null> => {
  const trail = TRAILS.find((one) => one.slug === slug);
  return trail ? readTrail(trail) : null;
});

export async function serverTrails(): Promise<TrailView[]> {
  const read = await Promise.allSettled(TRAILS.map((trail) => serverTrail(trail.slug)));
  const views = read.flatMap((one) => (one.status === "fulfilled" && one.value ? [one.value] : []));
  const failed = read.find((one) => one.status === "rejected");
  if (views.length === 0 && failed) throw failed.reason;
  return views;
}
