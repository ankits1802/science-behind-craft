import { cache } from "react";

import { CRAFT_PAGE_PATH } from "@/lib/craftPageContract";
import { FIELD_VOICES_PATH, type FieldListKind, type PageFieldPhoto, type PageVoice } from "@/lib/fieldVoicesContract";
import { STATIC_FETCH_TIMEOUT_MS, craftPageTag } from "@/lib/server/readingPages";
import { PUBLIC_REVALIDATE_SECONDS, partOrAbsent, publicFetch, type ServerFetchDeps } from "@/lib/server/serverFetch";
import { parseShape, type Shape } from "@/lib/shape";
import { MAP_LAYERS_PATH, mapLayerListShape } from "@/lib/regionContract";
import { GENERATED_CLIPS, type SoundSource } from "@/lib/soundsClips";
import { CATEGORY_PAGE_PATH, fieldPageShape, pageKey, soundPageShape, soundsView, type SoundPage, type SoundsView } from "@/lib/soundsView";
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

async function listed<T extends { itemId: string }>(kind: FieldListKind, slug: string, ids: ReadonlySet<string>, deps?: Partial<ServerFetchDeps>): Promise<T[]> {
  const found: T[] = [];
  let cursor: string | null = null;
  for (let number = 0; number < FIELD_PAGE_LIMIT && found.length < ids.size; number += 1) {
    const page: Awaited<ReturnType<typeof fieldPage>> = await fieldPage(slug, kind, cursor, deps);
    if (!page) break;
    const entries = (kind === "images" ? page.images : page.quotes) as unknown as T[];
    found.push(...entries.filter((entry) => ids.has(entry.itemId)));
    cursor = page.nextCursor;
    if (!cursor) break;
  }
  return found;
}

function fieldPage(slug: string, kind: FieldListKind, cursor: string | null, deps?: Partial<ServerFetchDeps>) {
  return part(FIELD_VOICES_PATH(slug, kind, cursor), fieldPageShape, { tag: craftPageTag(slug), seconds: PUBLIC_REVALIDATE_SECONDS }, deps);
}

async function fieldEntries<T extends { itemId: string }>(kind: FieldListKind, wanted: readonly Wanted[], deps?: Partial<ServerFetchDeps>): Promise<Map<string, T>> {
  const slugs = [...new Set(wanted.map((one) => one.slug))];
  const read = await Promise.all(slugs.map((slug) => listed<T>(kind, slug, new Set(wanted.filter((one) => one.slug === slug).map((one) => one.itemId)), deps)));
  return new Map(read.flat().map((entry) => [entry.itemId, entry]));
}

export async function readSounds(deps?: Partial<ServerFetchDeps>): Promise<SoundsView> {
  const sources = new Map(GENERATED_CLIPS.map((clip) => [pageKey(clip.source), clip.source]));
  const photographs = GENERATED_CLIPS.flatMap((clip) => (clip.photoId ? [{ slug: clip.source.slug, itemId: clip.photoId }] : []));
  const [pages, photos, words, layers] = await Promise.all([
    Promise.all([...sources].map(async ([key, source]) => [key, await sourcePage(source, deps)] as const)),
    fieldEntries<PageFieldPhoto>("images", photographs, deps),
    fieldEntries<PageVoice>("quotes", MAKER_WORDS, deps),
    part(MAP_LAYERS_PATH, mapLayerListShape, { tag: SOUNDS_TAG, seconds: PUBLIC_REVALIDATE_SECONDS }, deps)
  ]);
  if (pages.every(([, page]) => page === null)) throw new Error(SOUNDS_UNAVAILABLE);
  return soundsView({ pages: new Map(pages), photos, words, outlineCaption: layers?.outlineCaption ?? null });
}

export const serverSounds = cache(() => readSounds());
