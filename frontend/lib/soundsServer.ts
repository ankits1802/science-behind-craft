import { cache } from "react";

import { CRAFT_PAGE_PATH } from "@/lib/craftPageContract";
import { FIELD_VOICES_PATH, fieldVoicesListShape, type FieldListKind, type FieldVoicesList } from "@/lib/fieldVoicesContract";
import { photosOf, quotesOf } from "@/lib/fieldVoicesView";
import { STATIC_FETCH_TIMEOUT_MS, craftPageTag } from "@/lib/server/readingPages";
import { PUBLIC_REVALIDATE_SECONDS, partOrAbsent, publicFetch, type ServerFetchDeps } from "@/lib/server/serverFetch";
import { parseShape, type Shape } from "@/lib/shape";
import { MAP_LAYERS_PATH, mapLayerListShape } from "@/lib/regionContract";
import { GENERATED_CLIPS, type SoundSource } from "@/lib/soundsClips";
import { HEARD_GROUPS, heardSource } from "@/lib/soundsHeard";
import { CATEGORY_PAGE_PATH, MAP_SPOTS_PATH, mapSpotsShape, pageKey, soundPageShape, soundsView, type SoundPage, type SoundsView } from "@/lib/soundsView";
import { MAKER_WORDS } from "@/lib/soundsWords";

export const SOUNDS_TAG = "sounds";
export const SOUNDS_UNAVAILABLE = "The sounds of the workshop could not be read";
const FIELD_PAGE_LIMIT = 6;

function part<T>(path: string, shape: Shape<T>, options: { tag: string; seconds: number }, deps?: Partial<ServerFetchDeps>): Promise<T | null> {
  const read = (revalidateSeconds: number) =>
    publicFetch(path, { parse: (body) => parseShape(shape, body, "ignore"), tags: [options.tag], revalidateSeconds, deps: { timeoutMs: STATIC_FETCH_TIMEOUT_MS, ...deps } });
  return partOrAbsent(read, { revalidateSeconds: options.seconds, unavailable: `${SOUNDS_UNAVAILABLE}: ${path}` });
}

function sourcePage(source: SoundSource, deps?: Partial<ServerFetchDeps>): Promise<SoundPage | null> {
  if (source.kind === "craft") return part(CRAFT_PAGE_PATH(source.slug), soundPageShape, { tag: craftPageTag(source.slug), seconds: PUBLIC_REVALIDATE_SECONDS }, deps);
  return part(CATEGORY_PAGE_PATH(source.slug), soundPageShape, { tag: SOUNDS_TAG, seconds: PUBLIC_REVALIDATE_SECONDS }, deps);
}

type Wanted = { slug: string; itemId: string };

function fieldPage(slug: string, kind: FieldListKind, cursor: string | null, deps?: Partial<ServerFetchDeps>) {
  return part(FIELD_VOICES_PATH(slug, kind, cursor), fieldVoicesListShape, { tag: craftPageTag(slug), seconds: PUBLIC_REVALIDATE_SECONDS }, deps);
}

async function listed<T extends { itemId: string }>(read: (page: FieldVoicesList) => T[], kind: FieldListKind, wanted: readonly Wanted[], deps?: Partial<ServerFetchDeps>): Promise<Map<string, T>> {
  const slugs = [...new Set(wanted.map((one) => one.slug))];
  const found = await Promise.all(
    slugs.map(async (slug) => {
      const ids = new Set(wanted.filter((one) => one.slug === slug).map((one) => one.itemId));
      const entries: T[] = [];
      let cursor: string | null = null;
      for (let number = 0; number < FIELD_PAGE_LIMIT && entries.length < ids.size; number += 1) {
        const page: FieldVoicesList | null = await fieldPage(slug, kind, cursor, deps);
        if (!page) break;
        entries.push(...read(page).filter((entry) => ids.has(entry.itemId)));
        cursor = page.nextCursor;
        if (!cursor) break;
      }
      return entries;
    })
  );
  return new Map(found.flat().map((entry) => [entry.itemId, entry]));
}

export async function readSounds(deps?: Partial<ServerFetchDeps>): Promise<SoundsView> {
  const heard = HEARD_GROUPS.flatMap((group) => group.facts.map(heardSource));
  const sources = new Map([...GENERATED_CLIPS.map((clip) => clip.source), ...heard].map((source) => [pageKey(source), source]));
  const photographs = GENERATED_CLIPS.flatMap((clip) => (clip.photoId ? [{ slug: clip.source.slug, itemId: clip.photoId }] : []));
  const [pages, photos, words, layers, spots] = await Promise.all([
    Promise.all([...sources].map(async ([key, source]) => [key, await sourcePage(source, deps)] as const)),
    listed(photosOf, "images", photographs, deps),
    listed(quotesOf, "quotes", MAKER_WORDS, deps),
    part(MAP_LAYERS_PATH, mapLayerListShape, { tag: SOUNDS_TAG, seconds: PUBLIC_REVALIDATE_SECONDS }, deps),
    part(MAP_SPOTS_PATH, mapSpotsShape, { tag: SOUNDS_TAG, seconds: PUBLIC_REVALIDATE_SECONDS }, deps)
  ]);
  if (!spots || pages.every(([, page]) => page === null)) throw new Error(SOUNDS_UNAVAILABLE);
  return soundsView({ pages: new Map(pages), photos, words, spots, outlineCaption: layers?.outlineCaption ?? null });
}

export const serverSounds = cache(() => readSounds());
