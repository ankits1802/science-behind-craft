import { citationShape, sourceRefShape } from "@/lib/answerShapes";
import { listedSourceNumbers } from "@/lib/citations";
import { commonsThumb, creditedPicture, isCommonsFile, type CreditedPicture } from "@/lib/commonsPicture";
import { mediaRefShape, type MediaRef } from "@/lib/explainerBlockBase";
import { REAL_CRAFTS } from "@/lib/real";
import type { Area, Point, RealCraft, RealGroup, RealMark, RealScene } from "@/lib/realTypes";
import { boolean, list, object, text, type Shape } from "@/lib/shape";
import type { Citation, SourceRef } from "@/lib/types";

export const REAL_PATH = "/real";
export const MIN_FACTS = 3;
const DETAIL_PAD = 0.1;
const DETAIL_MIN_WIDTH = 0.14;

export const realHref = (slug: string) => `${REAL_PATH}/${slug}`;

export type RealClaim = { id: string; text: string; citations: Citation[] };
export type RealPageRead = { curated: boolean; claims: RealClaim[]; sources: SourceRef[]; pictures: { media: MediaRef }[] };

export const realPageShape: Shape<RealPageRead> = object<RealPageRead>({
  curated: boolean,
  claims: list(object<RealClaim>({ id: text, text, citations: list(citationShape) })),
  sources: list(sourceRefShape),
  pictures: list(object({ media: mediaRefShape }))
});

export type RealMarkView = { title: string; look: string; claims: RealClaim[]; how: RealClaim[]; area: Area; pin: Point; end: Point; detail: Area };
export type RealNoteView = { title: string; look: string; claims: RealClaim[] };
export type RealGroupView = { title: string; claims: RealClaim[] };
export type RealStepView = { title: string; claims: RealClaim[]; mark: { number: number; title: string } | null };
export type RealPairView = { hand: RealClaim; copy: RealClaim; other: string };
export type RealCheckView = { text: string; claim: RealClaim; sources: string[] };
export type RealCautionView = { text: string; claim: RealClaim | null };
export type RealSceneView = { picture: CreditedPicture; window: Area };
export type RealView = {
  slug: string;
  name: string;
  note: string | null;
  picture: CreditedPicture;
  detailSrc: string;
  window: Area;
  cover: Area;
  scene: RealSceneView | null;
  marks: RealMarkView[];
  inHand: RealNoteView[];
  making: RealStepView[];
  makingLede?: string;
  copies: RealPairView[];
  market: RealClaim[];
  tag: RealClaim[];
  care: RealGroupView | null;
  differ: RealGroupView[];
  limits: RealCautionView[];
  unknown: readonly string[];
  ask: readonly string[];
  shop: RealCheckView[];
  kin: { slug: string; name: string }[];
  sources: SourceRef[];
};

const within = (value: number, from: number, length: number) => Math.min(from + length, Math.max(from, value));

export function leaderEnd(pin: Point, [x, y, width, height]: Area): Point {
  return [within(pin[0], x, width), within(pin[1], y, height)];
}

export function withinWindow([x, y, width, height]: Area, [left, top, wide, high]: Area): Area {
  return [(x - left) / wide, (y - top) / high, width / wide, height / high];
}

export function detailWindow([x, y, width, height]: Area): Area {
  const wide = Math.min(1, Math.max(DETAIL_MIN_WIDTH, width * (1 + 2 * DETAIL_PAD)));
  const high = Math.min(1, height * (1 + 2 * DETAIL_PAD));
  return [within(x + width / 2 - wide / 2, 0, 1 - wide), within(y + height / 2 - high / 2, 0, 1 - high), wide, high];
}

export const windowRatio = (picture: { width: number | null; height: number | null }, [, , wide, high]: Area) => (wide * (picture.width ?? 1)) / (high * (picture.height ?? 1));

type Reader = { take: (id: string) => RealClaim | undefined; all: (ids: readonly string[]) => RealClaim[]; used: Map<string, RealClaim> };

export const citedClaims = (page: RealPageRead) => new Map(page.claims.filter((claim) => claim.citations.length > 0).map((claim) => [claim.id, claim]));

function readerOf(page: RealPageRead): Reader {
  const claims = citedClaims(page);
  const used = new Map<string, RealClaim>();
  const take = (id: string) => {
    const claim = claims.get(id);
    if (claim) used.set(id, claim);
    return claim;
  };
  return { take, all: (ids) => ids.flatMap((id) => take(id) ?? []), used };
}

function marksOf(marks: readonly RealMark[], shown: Area, { all }: Reader): RealMarkView[] {
  return marks.flatMap((mark) => {
    const claims = all(mark.facts);
    if (claims.length === 0) return [];
    const area = withinWindow(mark.area, shown);
    const [pinX, pinY] = withinWindow([...mark.pin, 0, 0], shown);
    return [{ title: mark.title, look: mark.look, claims, how: all(mark.how), area, pin: [pinX, pinY] as const, end: leaderEnd([pinX, pinY], area), detail: detailWindow(mark.area) }];
  });
}

function pairsOf(craft: RealCraft, claims: Map<string, RealClaim>, { take }: Reader): RealPairView[] {
  return craft.copies.flatMap((pair) => (claims.has(pair.hand) && claims.has(pair.copy) ? [{ hand: take(pair.hand)!, copy: take(pair.copy)!, other: pair.other }] : []));
}

function differOf(groups: readonly RealGroup[], claims: Map<string, RealClaim>, { all }: Reader): RealGroupView[] {
  return groups.filter((group) => group.facts.every((id) => claims.has(id))).map((group) => ({ title: group.title, claims: all(group.facts) }));
}

function limitsOf(craft: RealCraft, { take }: Reader): RealCautionView[] {
  return craft.limits.flatMap(({ text: said, fact }): RealCautionView[] => {
    if (!fact) return [{ text: said, claim: null }];
    const claim = take(fact);
    return claim ? [{ text: said, claim }] : [];
  });
}

function shopOf(craft: RealCraft, sources: readonly SourceRef[], { take }: Reader): RealCheckView[] {
  const titles = new Map(sources.map((source) => [source.id, source.title]));
  return craft.shop.flatMap(({ text: said, fact }) => {
    const claim = take(fact);
    return claim ? [{ text: said, claim, sources: [...new Set(claim.citations.flatMap((citation) => titles.get(citation.sourceId) ?? []))] }] : [];
  });
}

function tellingFacts({ marks, copies, limits, shop }: Pick<RealView, "marks" | "copies" | "limits" | "shop">): number {
  const claims = [...marks.flatMap((mark) => mark.claims), ...copies.flatMap((pair) => [pair.hand, pair.copy]), ...limits.flatMap((limit) => limit.claim ?? []), ...shop.map((check) => check.claim)];
  return new Set(claims.map((claim) => claim.id)).size;
}

const whole = (shown: Area) => shown.every((share, index) => share === (index < 2 ? 0 : 1));

function pictureOf(page: RealPageRead, { id, width, height, caption, window }: RealScene): { picture: CreditedPicture; imageUrl: string } | null {
  const media = page.pictures.find((one) => one.media.id === id)?.media;
  const picture = media ? creditedPicture({ ...media, width, height }, caption) : null;
  if (!media || !picture) return null;
  return { picture: whole(window) ? picture : { ...picture, credit: `${picture.credit}, cropped` }, imageUrl: media.imageUrl };
}

export const citedSources = (claims: Iterable<RealClaim>, sources: readonly SourceRef[]): SourceRef[] => {
  const cited = new Set([...claims].flatMap((claim) => claim.citations.map((citation) => citation.sourceId)));
  return sources.filter((source) => cited.has(source.id));
};

const kinOf = (craft: RealCraft) => craft.kin.flatMap((slug) => REAL_CRAFTS.filter((one) => one.slug === slug).map(({ name }) => ({ slug, name })));

export function realView(craft: RealCraft, page: RealPageRead | null): RealView | null {
  const found = page ? pictureOf(page, craft.photo) : null;
  if (!page || !found) return null;
  const reader = readerOf(page);
  const claims = citedClaims(page);
  const marks = marksOf(craft.marks, craft.photo.window, reader);
  const numbered = new Map(marks.map((mark, index) => [mark.title, index + 1]));
  const titled = <Entry extends RealGroup>(entries: readonly Entry[]) => entries.map((entry) => ({ entry, claims: reader.all(entry.facts) })).filter((one) => one.claims.length > 0);
  const scene = craft.scene ? pictureOf(page, craft.scene) : null;
  const [care = null] = titled(craft.care ? [craft.care] : []).map((one) => ({ title: one.entry.title, claims: one.claims }));
  const parts = {
    marks,
    inHand: titled(craft.inHand).map((one) => ({ title: one.entry.title, look: one.entry.look, claims: one.claims })),
    making: titled(craft.making).map(({ entry, claims: held }) => {
      const number = entry.mark ? numbered.get(entry.mark) : undefined;
      return { title: entry.title, claims: held, mark: number ? { number, title: entry.mark! } : null };
    }),
    copies: pairsOf(craft, claims, reader),
    market: reader.all(craft.market),
    tag: reader.all(craft.tag),
    care,
    differ: differOf(craft.differ, claims, reader),
    limits: limitsOf(craft, reader),
    shop: shopOf(craft, page.sources, reader)
  };
  if (marks.length === 0 || tellingFacts(parts) < MIN_FACTS) return null;
  return {
    slug: craft.slug,
    name: craft.name,
    note: craft.note ?? null,
    picture: found.picture,
    detailSrc: isCommonsFile(found.imageUrl) ? commonsThumb(found.imageUrl, craft.photo.detail) : found.picture.src,
    makingLede: craft.makingLede,
    window: craft.photo.window,
    cover: craft.photo.cover,
    scene: scene && craft.scene ? { picture: scene.picture, window: craft.scene.window } : null,
    ...parts,
    unknown: craft.unknown,
    ask: craft.ask,
    kin: kinOf(craft),
    sources: citedSources(reader.used.values(), page.sources)
  };
}

export const realNumbers = (view: RealView) => listedSourceNumbers(view.sources);
