import { citationShape, sourceRefShape } from "@/lib/answerShapes";
import { listedSourceNumbers } from "@/lib/citations";
import { commonsThumb, creditedPicture, isCommonsFile, type CreditedPicture } from "@/lib/commonsPicture";
import { mediaRefShape, type MediaRef } from "@/lib/explainerBlockBase";
import type { Area, Point, RealCraft } from "@/lib/real";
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

export type RealMarkView = { title: string; claims: RealClaim[]; area: Area; pin: Point; end: Point; detail: Area };
export type RealPairView = { hand: RealClaim; copy: RealClaim; other: string };
export type RealCheckView = { text: string; claim: RealClaim; sources: string[] };
export type RealCautionView = { text: string; claim: RealClaim | null };
export type RealView = {
  slug: string;
  name: string;
  note: string | null;
  picture: CreditedPicture;
  detailSrc: string;
  window: Area;
  cover: Area;
  marks: RealMarkView[];
  copies: RealPairView[];
  limits: RealCautionView[];
  shop: RealCheckView[];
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

export function realView(craft: RealCraft, page: RealPageRead | null): RealView | null {
  if (!page) return null;
  const found = page.pictures.find((one) => one.media.id === craft.photo.id);
  const picture = found ? creditedPicture(found.media, craft.photo.caption) : null;
  if (!picture) return null;
  const claims = new Map(page.claims.filter((claim) => claim.citations.length > 0).map((claim) => [claim.id, claim]));
  const used = new Map<string, RealClaim>();
  const take = (id: string) => {
    const claim = claims.get(id);
    if (claim) used.set(id, claim);
    return claim;
  };
  const marks = craft.marks.flatMap((mark) => {
    const held = mark.facts.flatMap((id) => take(id) ?? []);
    if (held.length === 0) return [];
    const area = withinWindow(mark.area, craft.photo.window);
    const [pinX, pinY] = withinWindow([...mark.pin, 0, 0], craft.photo.window);
    return [{ title: mark.title, claims: held, area, pin: [pinX, pinY] as const, end: leaderEnd([pinX, pinY], area), detail: detailWindow(mark.area) }];
  });
  const copies = craft.copies.flatMap((pair) => {
    const hand = claims.get(pair.hand);
    const copy = claims.get(pair.copy);
    return hand && copy ? [{ hand: take(pair.hand)!, copy: take(pair.copy)!, other: pair.other }] : [];
  });
  const titles = new Map(page.sources.map((source) => [source.id, source.title]));
  const checked = ({ text: said, fact }: { text: string; fact: string }): RealCheckView[] => {
    const claim = take(fact);
    if (!claim) return [];
    return [{ text: said, claim, sources: [...new Set(claim.citations.flatMap((citation) => titles.get(citation.sourceId) ?? []))] }];
  };
  const limits = craft.limits.flatMap(({ text: said, fact }): RealCautionView[] => {
    if (!fact) return [{ text: said, claim: null }];
    const claim = take(fact);
    return claim ? [{ text: said, claim }] : [];
  });
  const shop = craft.shop.flatMap(checked);
  if (marks.length === 0 || used.size < MIN_FACTS) return null;
  const cited = new Set([...used.values()].flatMap((claim) => claim.citations.map((citation) => citation.sourceId)));
  const cropped = craft.photo.window.some((share, index) => share !== (index < 2 ? 0 : 1));
  const { imageUrl } = found!.media;
  return {
    slug: craft.slug,
    name: craft.name,
    note: craft.note ?? null,
    picture: { ...picture, width: craft.photo.width, height: craft.photo.height, credit: cropped ? `${picture.credit}, cropped` : picture.credit },
    detailSrc: isCommonsFile(imageUrl) ? commonsThumb(imageUrl, craft.photo.detail) : picture.src,
    window: craft.photo.window,
    cover: craft.photo.cover,
    marks,
    copies,
    limits,
    shop,
    sources: page.sources.filter((source) => cited.has(source.id))
  };
}

export const realNumbers = (view: RealView) => listedSourceNumbers(view.sources);
