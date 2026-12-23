import { readFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";

import { CRAFT_PAGE_PATH } from "../lib/craftPageContract";
import { FIELD_VOICES_PATH, type FieldListKind, type PageFieldPhoto, type PageVoice } from "../lib/fieldVoicesContract";
import { MAP_LAYERS_PATH, type MapLayerList } from "../lib/regionContract";
import { CATEGORY_PAGE_PATH, MAP_SPOTS_PATH, type MapSpot, type SoundPage } from "../lib/soundsView";

export type SoundsFixture = {
  pages: Record<string, SoundPage>;
  images: Record<string, PageFieldPhoto[]>;
  quotes: Record<string, PageVoice[]>;
  layers: MapLayerList;
  spots: MapSpot[];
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

export function soundsPages(): Record<string, SoundPage> {
  return Object.fromEntries(Object.entries(soundsFixture().pages).map(([key, page]) => [key.split(":")[1], page]));
}

export function soundsRoutes(): [string, Route][] {
  const fixture = soundsFixture();
  const slugs = new Set([...Object.keys(fixture.images), ...Object.keys(fixture.quotes)]);
  const fieldVoices = [...slugs].map((slug): [string, Route] => [
    `/api${FIELD_VOICES_PATH(slug, "quotes", null).split("?")[0]}`,
    (query) => {
      const kind = query.get("kind") as FieldListKind;
      const quotes = kind === "quotes" ? (fixture.quotes[slug] ?? []) : [];
      const images = kind === "images" ? (fixture.images[slug] ?? []) : [];
      return stored({ schemaVersion: 1, craft: { slug, name: slug, path: `/crafts/${slug}` }, kind, total: quotes.length + images.length, cursor: null, nextCursor: null, quotes, images })(query);
    }
  ]);
  return [
    [`/api${MAP_LAYERS_PATH}`, stored(fixture.layers)],
    [`/api${MAP_SPOTS_PATH}`, stored(fixture.spots)],
    ...Object.entries(fixture.pages).map(([key, page]): [string, Route] => {
      const [kind, slug] = key.split(":");
      return [`/api${kind === "craft" ? CRAFT_PAGE_PATH(slug) : CATEGORY_PAGE_PATH(slug)}`, stored(page)];
    }),
    ...fieldVoices
  ];
}
