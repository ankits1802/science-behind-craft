import { readFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";

import { CRAFT_PAGE_PATH } from "../lib/craftPageContract";
import { FIELD_VOICES_PATH, type FieldListKind, type PageFieldPhoto, type PageVoice } from "../lib/fieldVoicesContract";
import { MAP_LAYERS_PATH, type MapLayerList } from "../lib/regionContract";
import { CATEGORY_PAGE_PATH, type SoundPage } from "../lib/soundsView";

export type SoundsFixture = {
  pages: Record<string, SoundPage>;
  images: Record<string, PageFieldPhoto[]>;
  quotes: Record<string, PageVoice[]>;
  layers: MapLayerList;
};

type Answer = { status: number; body: string };
type Route = (query: URLSearchParams) => Answer;

export function soundsFixture(): SoundsFixture {
  return JSON.parse(gunzipSync(readFileSync(join(__dirname, "soundsFixture.json.gz"))).toString("utf8"));
}

function stored(body: unknown): Route {
  const text = JSON.stringify(body);
  return () => ({ status: 200, body: text });
}

export function soundsRoutes(): [string, Route][] {
  const fixture = soundsFixture();
  const slugs = new Set([...Object.keys(fixture.images), ...Object.keys(fixture.quotes)]);
  const fieldVoices = [...slugs].map((slug): [string, Route] => [
    `/api${FIELD_VOICES_PATH(slug, "quotes", null).split("?")[0]}`,
    (query) => {
      const kind = query.get("kind") as FieldListKind;
      return stored({ nextCursor: null, quotes: kind === "quotes" ? (fixture.quotes[slug] ?? []) : [], images: kind === "images" ? (fixture.images[slug] ?? []) : [] })(query);
    }
  ]);
  return [
    [`/api${MAP_LAYERS_PATH}`, stored(fixture.layers)],
    ...Object.entries(fixture.pages).map(([key, page]): [string, Route] => {
      const [kind, slug] = key.split(":");
      return [`/api${kind === "craft" ? CRAFT_PAGE_PATH(slug) : CATEGORY_PAGE_PATH(slug)}`, stored(page)];
    }),
    ...fieldVoices
  ];
}
