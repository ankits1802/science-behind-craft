import { citationShape, sourceRefShape } from "@/lib/answerShapes";
import { listedSourceNumbers } from "@/lib/citations";
import type { PageFieldPhoto, PageVoice } from "@/lib/fieldVoicesContract";
import { list, number, object, text, type Shape } from "@/lib/shape";
import { SOUND_PEAKS } from "@/lib/soundPeaks";
import { GENERATED_CLIPS, type GeneratedClip, type SoundSource } from "@/lib/soundsClips";
import { HEARD_GROUPS, heardSource, type HeardPart } from "@/lib/soundsHeard";
import { PLACES, type Place, type PlaceKey } from "@/lib/soundsPlaces";
import { RECORDINGS, type Recording } from "@/lib/soundsRecorded";
import { MAKER_WORDS } from "@/lib/soundsWords";
import type { Citation, SourceRef } from "@/lib/types";

export const SOUNDS_PATH = "/sounds";
const HYPOTHESIS = "HYPOTHESIS";

export type SoundClaim = { id: string; text: string; level: string; citations: Citation[] };
export type SoundPage = { claims: SoundClaim[]; sources: SourceRef[] };
export type FieldPage = { nextCursor: string | null; quotes: PageVoice[]; images: PageFieldPhoto[] };

export type MapSpot = { key: string; latitude: number; longitude: number };

export const soundPageShape: Shape<SoundPage> = object<SoundPage>({
  claims: list(object<SoundClaim>({ id: text, text, level: text, citations: list(citationShape) })),
  sources: list(sourceRefShape)
});
export const mapSpotsShape: Shape<MapSpot[]> = list(object<MapSpot>({ key: text, latitude: number, longitude: number }));

export type SoundPhoto = { src: string; alt: string; note: string; credit: string; width: number; height: number };
type Shared = { id: string; craft: { name: string; href: string }; title: string; tool: string; seconds: number; files: readonly { src: string; type: string }[]; peaks: readonly number[] };
export type RecordedSound = Shared & { origin: "RECORDED"; caption: string; credit: string; creditHref: string };
export type GeneratedSound = Shared & { origin: "GENERATED"; claim: SoundClaim; photo: SoundPhoto | null };
export type Sound = RecordedSound | GeneratedSound;
export type SoundPlace = Place & { key: PlaceKey; latitude: number; longitude: number; sounds: Sound[]; words: PageVoice[] };
export type HeardView = { key: string; part: HeardPart; title: string; claims: SoundClaim[]; note: string | null };
export type SoundsView = { places: SoundPlace[]; heard: HeardView[]; sources: SourceRef[]; recorded: number; generated: number; outlineCaption: string | null };

export type SoundReads = {
  pages: ReadonlyMap<string, SoundPage | null>;
  photos: ReadonlyMap<string, PageFieldPhoto>;
  words: ReadonlyMap<string, PageVoice>;
  outlineCaption: string | null;
  spots: readonly MapSpot[];
};

export const pageKey = (source: Pick<SoundSource, "kind" | "slug">) => `${source.kind}:${source.slug}`;
export const sourceHref = (source: Pick<SoundSource, "kind" | "slug">) => `/${source.kind === "craft" ? "crafts" : "categories"}/${source.slug}`;
export const CATEGORY_PAGE_PATH = (slug: string) => `/categories/${encodeURIComponent(slug)}`;
export const MAP_SPOTS_PATH = "/map/crafts";
export const placeAnchor = (key: PlaceKey) => `place-${key}`;

function recordedSound({ place: _place, craft, ...recording }: Recording): RecordedSound {
  return { ...recording, craft: { name: craft.name, href: sourceHref({ kind: "craft", slug: craft.slug }) }, peaks: SOUND_PEAKS[recording.id] };
}

function photoOf(photo: PageFieldPhoto | undefined): SoundPhoto | null {
  return photo ? { src: photo.imageUrl, alt: photo.alt, note: pictureNote(photo), credit: photo.credit, width: photo.width, height: photo.height } : null;
}

function pictureNote(photo: PageFieldPhoto): string {
  const shown = /line drawing/i.test(photo.caption ?? photo.alt) ? "Line drawing" : "Photograph";
  const label = photo.groups.find((group) => group.kind === "TOOL")?.label;
  const labelled = label ? `, labelled \u201c${label}\u201d` : "";
  return `${shown} from the workshop\u2019s tool table${labelled}. Held by ${photo.rightsHolder}.`;
}

function publishedClaim(source: SoundSource, claimId: string, reads: SoundReads): SoundClaim | null {
  const claim = reads.pages.get(pageKey(source))?.claims.find((one) => one.id === claimId);
  return claim && claim.level !== HYPOTHESIS && claim.citations.length > 0 ? claim : null;
}

function heardOf(reads: SoundReads): HeardView[] {
  return HEARD_GROUPS.flatMap(({ key, part, title, facts, note }) => {
    const claims = facts.flatMap((fact) => publishedClaim(heardSource(fact), fact.claimId, reads) ?? []);
    return claims.length > 0 ? [{ key, part, title, claims, note: claims.length === facts.length ? note : null }] : [];
  });
}

export function generatedSound(clip: GeneratedClip, reads: SoundReads): GeneratedSound | null {
  const claim = publishedClaim(clip.source, clip.claimId, reads);
  if (!claim) return null;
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

function placeOf(key: PlaceKey, reads: SoundReads): SoundPlace[] {
  const spot = reads.spots.find((one) => one.key === PLACES[key].mapKey);
  const real = RECORDINGS.filter((one) => one.place === key).map(recordedSound);
  const made = GENERATED_CLIPS.filter((clip) => clip.place === key).flatMap((clip) => generatedSound(clip, reads) ?? []);
  const words = MAKER_WORDS.filter((one) => one.place === key).flatMap((one) => reads.words.get(one.itemId) ?? []);
  const sounds = [...real, ...made];
  return spot && sounds.length > 0 ? [{ ...PLACES[key], key, latitude: spot.latitude, longitude: spot.longitude, sounds, words }] : [];
}

function sourcesOf(places: readonly SoundPlace[], heard: readonly HeardView[], reads: SoundReads): SourceRef[] {
  const played = places.flatMap((place) => place.sounds).flatMap((sound) => (sound.origin === "GENERATED" ? [sound.claim] : []));
  const claims = [...played, ...heard.flatMap((group) => group.claims)];
  const cited = new Set(claims.flatMap((claim) => claim.citations.map((one) => one.sourceId)));
  const known = new Map([...reads.pages.values()].flatMap((page) => page?.sources ?? []).map((source) => [source.id, source]));
  return [...cited].flatMap((id) => known.get(id) ?? []);
}

export function soundsView(reads: SoundReads): SoundsView {
  const places = (Object.keys(PLACES) as PlaceKey[]).flatMap((key) => placeOf(key, reads));
  const sounds = places.flatMap((place) => place.sounds);
  const recorded = sounds.filter((sound) => sound.origin === "RECORDED").length;
  const heard = heardOf(reads);
  return { places, heard, sources: sourcesOf(places, heard, reads), recorded, generated: sounds.length - recorded, outlineCaption: reads.outlineCaption };
}

export function steppedSound(view: SoundsView, id: string, step: number): { sound: Sound; place: SoundPlace; number: number; count: number } {
  const all = view.places.flatMap((place) => place.sounds.map((sound) => ({ sound, place })));
  const at = Math.max(0, all.findIndex((one) => one.sound.id === id));
  const next = (at + step + all.length) % all.length;
  return { ...all[next], number: next + 1, count: all.length };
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
