import { readFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";

import { CRAFT_PAGE_PATH } from "../lib/craftPageContract";
import { DISTRICT_CRAFTS_PATH } from "../lib/districtCraftsContract";
import type { TrailDistrictRead, TrailPageRead, TrailPoint } from "../lib/trailsView";

export type TrailsFixture = {
  points: TrailPoint[];
  pages: Record<string, TrailPageRead>;
  districts: Record<string, TrailDistrictRead>;
};

type Answer = { status: number; body: string };
type Route = (query: URLSearchParams) => Answer;

export function trailsFixture(): TrailsFixture {
  return JSON.parse(gunzipSync(readFileSync(join(__dirname, "trailsFixture.json.gz"))).toString("utf8"));
}

export function trailsRoutes(): [string, Route][] {
  const fixture = trailsFixture();
  const stored = (body: unknown): Route => {
    const text = JSON.stringify(body);
    return () => ({ status: 200, body: text });
  };
  return [
    ["/api/map/crafts", stored(fixture.points)],
    ...Object.entries(fixture.pages).map(([slug, page]): [string, Route] => [`/api${CRAFT_PAGE_PATH(slug)}`, stored(page)]),
    ...Object.entries(fixture.districts).map(([lgd, district]): [string, Route] => [`/api${DISTRICT_CRAFTS_PATH(Number(lgd))}`, stored(district)])
  ];
}
