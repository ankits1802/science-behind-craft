import type { EvidenceGroup, PageClaim, PageEvidence, PagePicture, SubjectRef } from "../lib/craftPageContract";

type Known = { id: string };
type Levelled = Known & { level: string };
type Pictured = { media: { id: string } };
type CraftBody = { claims: Known[]; sources: Known[]; pictures?: Pictured[]; fieldPhotos?: unknown[] };
type WholeBody = CraftBody & {
  craft: { id: string; name: string };
  evidence: PageEvidence;
  fieldVoicesTotal: { quotes: number; images: number };
};
type Spot = { key: string };

function missing<Item>(first: readonly Item[], second: readonly Item[], keyOf: (item: Item) => string): Item[] {
  const held = new Set(first.map(keyOf));
  return second.filter((item) => !held.has(keyOf(item)));
}

function joined<Item>(first: readonly Item[], second: readonly Item[], keyOf: (item: Item) => string): Item[] {
  return [...first, ...missing(first, second, keyOf)];
}

const byId = (one: Known) => one.id;
const byMedia = (one: Pictured) => one.media.id;
const wholeItem = (item: unknown) => JSON.stringify(item);
const isWhole = (page: CraftBody): page is WholeBody => "craft" in page && "evidence" in page;

const CLAIM_GAPS: Pick<PageClaim, "level" | "discipline" | "provenance" | "sourcesDiffer"> = {
  level: "PROVISIONAL",
  discipline: "OVERVIEW",
  provenance: "CURATED",
  sourcesDiffer: false
};
const PICTURE_GAPS: Pick<PagePicture, "caption" | "role" | "stageId" | "claimIds"> = {
  caption: "A picture from another feature's fixture",
  role: "OVERVIEW",
  stageId: null,
  claimIds: []
};

function filed(evidence: PageEvidence, subject: SubjectRef, claims: readonly Levelled[]): PageEvidence {
  const entry = (claim: Known) => ({ claimId: claim.id, foldedIds: [] });
  const facts = claims.filter((claim) => claim.level !== "HYPOTHESIS").map(entry);
  const hypotheses = [...evidence.hypotheses, ...claims.filter((claim) => claim.level === "HYPOTHESIS").map(entry)];
  if (facts.length === 0) return { ...evidence, hypotheses };
  const held = evidence.groups.find((group) => group.discipline === CLAIM_GAPS.discipline);
  const group: EvidenceGroup = held ?? { discipline: CLAIM_GAPS.discipline, title: "What it is", subjects: [] };
  const grown = { ...group, subjects: [...group.subjects, { subject, entries: facts }] };
  return { groups: [grown, ...evidence.groups.filter((one) => one !== held)], hypotheses };
}

function wholeJoined(held: WholeBody, page: CraftBody): WholeBody {
  const subject: SubjectRef = { id: held.craft.id, name: held.craft.name, kind: "CRAFT" };
  const claims = missing(held.claims, page.claims, byId).map((claim) => ({ ...CLAIM_GAPS, subject, ...claim }));
  const pictures = missing(held.pictures ?? [], page.pictures ?? [], byMedia).map((one) => ({ ...PICTURE_GAPS, ...one }));
  const fieldPhotos = joined(held.fieldPhotos ?? [], page.fieldPhotos ?? [], wholeItem);
  const images = Math.max(held.fieldVoicesTotal.images, fieldPhotos.length);
  return {
    ...held,
    claims: [...held.claims, ...claims],
    sources: joined(held.sources, page.sources, byId),
    pictures: [...(held.pictures ?? []), ...pictures],
    fieldPhotos,
    fieldVoicesTotal: { ...held.fieldVoicesTotal, images },
    evidence: filed(held.evidence, subject, claims)
  };
}

function bareJoined(held: CraftBody, page: CraftBody): CraftBody {
  return {
    ...page,
    ...held,
    claims: joined(held.claims, page.claims, byId).map((claim) => ({ level: CLAIM_GAPS.level, ...claim })),
    sources: joined(held.sources, page.sources, byId),
    pictures: joined(held.pictures ?? [], page.pictures ?? [], byMedia),
    fieldPhotos: joined(held.fieldPhotos ?? [], page.fieldPhotos ?? [], wholeItem)
  };
}

function joinedPage(held: CraftBody, page: CraftBody): CraftBody {
  if (isWhole(held)) return wholeJoined(held, page);
  return isWhole(page) ? wholeJoined(page, held) : bareJoined(held, page);
}

export function joinedPages(sets: readonly Record<string, CraftBody>[]): Map<string, CraftBody> {
  const pages = new Map<string, CraftBody>();
  for (const [slug, page] of sets.flatMap((set) => Object.entries(set))) {
    const held = pages.get(slug);
    pages.set(slug, held ? joinedPage(held, page) : page);
  }
  return pages;
}

export function joinedSpots(full: readonly Spot[], bare: readonly Spot[]): Spot[] {
  const named = bare.map((spot) => ({ name: spot.key, crafts: [], total: 0, ...spot }));
  return joined<Spot>(full, named, (spot) => spot.key);
}
