import { cache } from "react";

import { CRAFT_PAGE_PATH } from "@/lib/craftPageContract";
import { DISTRICT_CRAFTS_PATH } from "@/lib/districtCraftsContract";
import { STATIC_FETCH_TIMEOUT_MS, craftPageTag } from "@/lib/server/readingPages";
import { PUBLIC_REVALIDATE_SECONDS, bodyOrAbsent, partOrAbsent, publicFetch, type ServerFetchDeps } from "@/lib/server/serverFetch";
import { parseShape, type Shape } from "@/lib/shape";
import { STATIC_PAGE_REVALIDATE_SECONDS } from "@/lib/sitePagesContract";
import { TRAILS, type Trail } from "@/lib/trails";
import { TOWNS } from "@/lib/trailPlaces";
import { trailDistrictShape, trailPageShape, trailPointsShape, trailView, type TrailView } from "@/lib/trailsView";

export const TRAILS_TAG = "trails";
export const TRAILS_UNAVAILABLE = "The craft trails could not be read";
const MAP_CRAFTS_PATH = "/map/crafts";

function stored<T>(path: string, shape: Shape<T>, tags: readonly string[], revalidateSeconds: number, deps?: Partial<ServerFetchDeps>) {
  return publicFetch(path, { parse: (body) => parseShape(shape, body, "ignore"), tags, revalidateSeconds, deps: { timeoutMs: STATIC_FETCH_TIMEOUT_MS, ...deps } });
}

export async function readTrail(trail: Trail, deps?: Partial<ServerFetchDeps>): Promise<TrailView | null> {
  const slugs = [...new Set(trail.stops.map((stop) => stop.craft))];
  const lgds = [...new Set(trail.stops.map((stop) => TOWNS[stop.town].district))];
  const [points, pages, districts] = await Promise.all([
    stored(MAP_CRAFTS_PATH, trailPointsShape, [TRAILS_TAG], PUBLIC_REVALIDATE_SECONDS, deps).then((result) => bodyOrAbsent(result, TRAILS_UNAVAILABLE)),
    Promise.all(
      slugs.map(async (slug) => {
        const result = await stored(CRAFT_PAGE_PATH(slug), trailPageShape, [craftPageTag(slug)], STATIC_PAGE_REVALIDATE_SECONDS, deps);
        return [slug, bodyOrAbsent(result, TRAILS_UNAVAILABLE)] as const;
      })
    ),
    Promise.all(
      lgds.map(async (lgd) => {
        const read = (seconds: number) => stored(DISTRICT_CRAFTS_PATH(lgd), trailDistrictShape, [TRAILS_TAG], seconds, deps);
        return [lgd, await partOrAbsent(read, { revalidateSeconds: PUBLIC_REVALIDATE_SECONDS, unavailable: TRAILS_UNAVAILABLE })] as const;
      })
    )
  ]);
  if (!points) throw new Error(`${TRAILS_UNAVAILABLE}: ${MAP_CRAFTS_PATH} is not there`);
  return trailView(trail, { points, pages: new Map(pages), districts: new Map(districts) });
}

export const serverTrail = cache(async (slug: string): Promise<TrailView | null> => {
  const trail = TRAILS.find((one) => one.slug === slug);
  return trail ? readTrail(trail) : null;
});

export async function listedTrails(read: (trail: Trail) => Promise<TrailView | null>): Promise<TrailView[]> {
  const settled = await Promise.allSettled(TRAILS.map(read));
  const failed = settled.filter((one) => one.status === "rejected");
  if (failed.length === TRAILS.length) throw failed[0].reason;
  for (const one of failed) console.warn(String(one.reason));
  return settled.flatMap((one) => (one.status === "fulfilled" && one.value ? [one.value] : []));
}

export const serverTrails = () => listedTrails((trail) => serverTrail(trail.slug));
