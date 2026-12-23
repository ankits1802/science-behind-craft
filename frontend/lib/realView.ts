import { citationShape, sourceRefShape } from "@/lib/answerShapes";
import { listedSourceNumbers } from "@/lib/citations";
import { creditedPicture, type CreditedPicture } from "@/lib/commonsPicture";
import { mediaRefShape, type MediaRef } from "@/lib/explainerBlockBase";
import type { Area, Point, RealCraft } from "@/lib/real";
import { boolean, list, object, text, type Shape } from "@/lib/shape";
import type { Citation, SourceRef } from "@/lib/types";

export const REAL_PATH = "/real";
export const MIN_FACTS = 3;

export const realHref = (slug: string) => `${REAL_PATH}/${slug}`;

export type RealClaim = { id: string; text: string; citations: Citation[] };
export type RealPageRead = { curated: boolean; claims: RealClaim[]; sources: SourceRef[]; pictures: { media: MediaRef }[] };

export const realPageShape: Shape<RealPageRead> = object<RealPageRead>({
  curated: boolean,
  claims: list(object<RealClaim>({ id: text, text, citations: list(citationShape) })),
  sources: list(sourceRefShape),
  pictures: list(object({ media: mediaRefShape }))
});

export type RealMarkView = { title: string; claims: RealClaim[]; area: Area; pin: Point; end: Point };
export type RealPairView = { hand: RealClaim; copy: RealClaim; other: string };
export type RealCheckView = { text: string; claim: RealClaim; sources: string[] };
export type RealView = {
  slug: string;
  name: string;
  picture: CreditedPicture;
  marks: RealMarkView[];
  copies: RealPairView[];
  limit: RealCheckView | null;
  shop: RealCheckView[];
  sources: SourceRef[];
};

const within = (value: number, from: number, length: number) => Math.min(from + length, Math.max(from, value));

export function leaderEnd(pin: Point, [x, y, width, height]: Area): Point {
  return [within(pin[0], x, width), within(pin[1], y, height)];
}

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
    return held.length > 0 ? [{ title: mark.title, claims: held, area: mark.area, pin: mark.pin, end: leaderEnd(mark.pin, mark.area) }] : [];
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
  const limit = craft.limit ? (checked(craft.limit)[0] ?? null) : null;
  const shop = craft.shop.flatMap(checked);
  if (marks.length === 0 || used.size < MIN_FACTS) return null;
  const cited = new Set([...used.values()].flatMap((claim) => claim.citations.map((citation) => citation.sourceId)));
  return {
    slug: craft.slug,
    name: craft.name,
    picture: { ...picture, width: craft.photo.width, height: craft.photo.height },
    marks,
    copies,
    limit,
    shop,
    sources: page.sources.filter((source) => cited.has(source.id))
  };
}

export const realNumbers = (view: RealView) => listedSourceNumbers(view.sources);
