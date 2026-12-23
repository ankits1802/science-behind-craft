import { citationShape, sourceRefShape } from "@/lib/answerShapes";
import { listedSourceNumbers } from "@/lib/citations";
import { pageFieldPhotoShape, pageVoiceShape, type PageFieldPhoto, type PageVoice } from "@/lib/fieldVoicesContract";
import { list, nullable, object, text, type Shape } from "@/lib/shape";
import { SOUND_PEAKS } from "@/lib/soundPeaks";
import { GENERATED_CLIPS, type GeneratedClip, type SoundSource } from "@/lib/soundsClips";
import { PLACES, type Place, type PlaceKey } from "@/lib/soundsPlaces";
import { RECORDINGS, type Recording } from "@/lib/soundsRecorded";
import { MAKER_WORDS } from "@/lib/soundsWords";
import type { Citation, SourceRef } from "@/lib/types";

export const SOUNDS_PATH = "/sounds";
const HYPOTHESIS = "HYPOTHESIS";

export type SoundClaim = { id: string; text: string; level: string; citations: Citation[] };
export type SoundPage = { claims: SoundClaim[]; sources: SourceRef[] };
export type FieldPage = { nextCursor: string | null; quotes: PageVoice[]; images: PageFieldPhoto[] };

export const soundPageShape: Shape<SoundPage> = object<SoundPage>({
  claims: list(object<SoundClaim>({ id: text, text, level: text, citations: list(citationShape) })),
  sources: list(sourceRefShape)
});
export const fieldPageShape: Shape<FieldPage> = object<FieldPage>({ nextCursor: nullable(text), quotes: list(pageVoiceShape), images: list(pageFieldPhotoShape) });

export type SoundPhoto = { src: string; kind: string; alt: string; credit: string; width: number; height: number };
type Shared = { id: string; craft: { name: string; href: string }; title: string; tool: string; seconds: number; files: readonly { src: string; type: string }[]; peaks: readonly number[] };
export type RecordedSound = Shared & { origin: "RECORDED"; caption: string; credit: string; creditHref: string };
export type GeneratedSound = Shared & { origin: "GENERATED"; claim: SoundClaim; photo: SoundPhoto | null };
export type Sound = RecordedSound | GeneratedSound;
export type SoundPlace = Place & { key: PlaceKey; sounds: Sound[]; words: PageVoice[] };
export type SoundsView = { places: SoundPlace[]; sources: SourceRef[]; recorded: number; generated: number; outlineCaption: string | null };

export type SoundReads = {
  pages: ReadonlyMap<string, SoundPage | null>;
  photos: ReadonlyMap<string, PageFieldPhoto>;
  words: ReadonlyMap<string, PageVoice>;
  outlineCaption: string | null;
};

export const pageKey = (source: Pick<SoundSource, "kind" | "slug">) => `${source.kind}:${source.slug}`;
export const sourceHref = (source: Pick<SoundSource, "kind" | "slug">) => `/${source.kind === "craft" ? "crafts" : "categories"}/${source.slug}`;
export const CATEGORY_PAGE_PATH = (slug: string) => `/categories/${encodeURIComponent(slug)}`;
export const placeAnchor = (key: PlaceKey) => `place-${key}`;

function recordedSound({ place: _place, craft, ...recording }: Recording): RecordedSound {
  return { ...recording, craft: { name: craft.name, href: sourceHref({ kind: "craft", slug: craft.slug }) }, peaks: SOUND_PEAKS[recording.id] };
}

function photoOf(photo: PageFieldPhoto | undefined): SoundPhoto | null {
  return photo ? { src: photo.imageUrl, kind: pictureKind(photo), alt: photo.alt, credit: photo.credit, width: photo.width, height: photo.height } : null;
}

function pictureKind(photo: PageFieldPhoto): string {
  const shown = /line drawing/i.test(photo.caption ?? photo.alt) ? "Line drawing from a workshop\u2019s tool table" : "Workshop photograph";
  const label = photo.groups.find((group) => group.kind === "TOOL")?.label;
  return label ? `${shown}, recorded as \u201c${label}\u201d` : shown;
}

export function generatedSound(clip: GeneratedClip, reads: SoundReads): GeneratedSound | null {
  const claim = reads.pages.get(pageKey(clip.source))?.claims.find((one) => one.id === clip.claimId);
  if (!claim || claim.level === HYPOTHESIS || claim.citations.length === 0) return null;
  return {
    id: clip.id,
    origin: clip.origin,
    craft: { name: clip.source.name, href: sourceHref(clip.source) },
    title: clip.title,
    tool: clip.tool,
    seconds: clip.seconds,
    files: [{ src: clip.file, type: "audio/mpeg" }],
    peaks: SOUND_PEAKS[clip.id],
    claim,
    photo: photoOf(clip.photoId ? reads.photos.get(clip.photoId) : undefined)
  };
}

function placeOf(key: PlaceKey, reads: SoundReads): SoundPlace {
  const real = RECORDINGS.filter((one) => one.place === key).map(recordedSound);
  const made = GENERATED_CLIPS.filter((clip) => clip.place === key).flatMap((clip) => generatedSound(clip, reads) ?? []);
  const words = MAKER_WORDS.filter((one) => one.place === key).flatMap((one) => reads.words.get(one.itemId) ?? []);
  return { ...PLACES[key], key, sounds: [...real, ...made], words };
}

const recordedFirst = (place: SoundPlace) => (place.sounds.some((sound) => sound.origin === "RECORDED") ? 0 : 1);

function sourcesOf(places: readonly SoundPlace[], reads: SoundReads): SourceRef[] {
  const cited = new Set(places.flatMap((place) => place.sounds).flatMap((sound) => (sound.origin === "GENERATED" ? sound.claim.citations.map((one) => one.sourceId) : [])));
  const known = new Map([...reads.pages.values()].flatMap((page) => page?.sources ?? []).map((source) => [source.id, source]));
  return [...cited].flatMap((id) => known.get(id) ?? []);
}

export function soundsView(reads: SoundReads): SoundsView {
  const places = (Object.keys(PLACES) as PlaceKey[])
    .map((key) => placeOf(key, reads))
    .filter((place) => place.sounds.length > 0)
    .sort((a, b) => recordedFirst(a) - recordedFirst(b) || b.latitude - a.latitude);
  const sounds = places.flatMap((place) => place.sounds);
  const recorded = sounds.filter((sound) => sound.origin === "RECORDED").length;
  return { places, sources: sourcesOf(places, reads), recorded, generated: sounds.length - recorded, outlineCaption: reads.outlineCaption };
}

export const soundNumbers = (view: SoundsView) => listedSourceNumbers(view.sources);

export type Spot = { x: number; y: number };

export function spreadPins(spots: readonly Spot[], gap: number, passes = 80): Spot[] {
  const placed = spots.map((spot) => ({ ...spot }));
  for (let pass = 0; pass < passes; pass += 1) {
    let moved = false;
    for (let a = 0; a < placed.length; a += 1) {
      for (let b = a + 1; b < placed.length; b += 1) {
        const dx = placed[b].x - placed[a].x;
        const dy = placed[b].y - placed[a].y;
        const apart = Math.hypot(dx, dy);
        if (apart >= gap - 0.01) continue;
        const [ux, uy] = apart > 0 ? [dx / apart, dy / apart] : [1, 0];
        const push = (gap - apart) / 2;
        placed[a] = { x: placed[a].x - ux * push, y: placed[a].y - uy * push };
        placed[b] = { x: placed[b].x + ux * push, y: placed[b].y + uy * push };
        moved = true;
      }
    }
    if (!moved) break;
  }
  return placed;
}
