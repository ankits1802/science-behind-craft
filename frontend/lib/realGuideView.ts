import { listedSourceNumbers } from "@/lib/citations";
import type { Area, GuideFact, RealGuide } from "@/lib/realTypes";
import { citedClaims, citedSources, realHref, type RealClaim, type RealPageRead, type RealView } from "@/lib/realView";
import type { SourceRef } from "@/lib/types";

export const GUIDE_ONLY_CRAFTS: Readonly<Record<string, string>> = {
  "Sanganeri-Hand-Block-Printing": "Sanganeri Hand Block Printing",
  "Krishnanagar-Terracotta": "Krishnanagar Terracotta"
};

export type GuideSaid = { name: string; href: string; claim: RealClaim };
export type GuideLookView = { title: string; look: string; view: { of: RealView; area: Area } | null; said: GuideSaid[] };
export type RealGuideView = {
  looks: GuideLookView[];
  pairs: { title: string; hand: GuideSaid; other: GuideSaid; caution?: string }[];
  both: GuideSaid[];
  flaws: GuideSaid[];
  tagSays: GuideSaid[];
  tagLeaves: GuideSaid[];
  ask: { text: string; because: GuideSaid | null }[];
  blind: { title: string; said: GuideSaid[] }[];
  sources: SourceRef[];
};

export function guideSlugs(guide: RealGuide): string[] {
  const { looks, pairs, both, flaws, tagSays, tagLeaves, ask, blind } = guide;
  const facts = [looks, blind].flatMap((entries) => entries.flatMap((one) => one.facts));
  const paired = pairs.flatMap((pair) => [pair.hand, pair.other]);
  return [...new Set([...facts, ...paired, ...both, ...flaws, ...tagSays, ...tagLeaves, ...ask.map((one) => one.because)].map((one) => one.slug))];
}

export function realGuideView(guide: RealGuide, pages: ReadonlyMap<string, RealPageRead>, views: readonly RealView[]): RealGuideView {
  const viewed = new Map(views.map((view) => [view.slug, view]));
  const claims = new Map([...pages].map(([slug, page]) => [slug, citedClaims(page)]));
  const used = new Set<RealClaim>();
  const one = ({ slug, fact }: GuideFact): GuideSaid | null => {
    const claim = claims.get(slug)?.get(fact);
    const view = viewed.get(slug);
    const name = view?.name ?? GUIDE_ONLY_CRAFTS[slug];
    if (!claim || !name) return null;
    used.add(claim);
    return { name, href: view ? realHref(slug) : `/crafts/${slug}`, claim };
  };
  const said = (facts: readonly GuideFact[]) => facts.flatMap((fact) => one(fact) ?? []);
  const looks = guide.looks.flatMap(({ title, look, view, facts }) => {
    const held = said(facts);
    const of = view ? viewed.get(view.slug) : undefined;
    return held.length > 0 ? [{ title, look, view: view && of ? { of, area: view.area } : null, said: held }] : [];
  });
  const pairs = guide.pairs.flatMap((pair) => {
    const [hand, other] = [one(pair.hand), one(pair.other)];
    return hand && other ? [{ title: pair.title, hand, other, caution: pair.caution }] : [];
  });
  const parts = {
    looks,
    pairs,
    both: said(guide.both),
    flaws: said(guide.flaws),
    tagSays: said(guide.tagSays),
    tagLeaves: said(guide.tagLeaves),
    ask: guide.ask.map(({ text, because }) => ({ text, because: one(because) })),
    blind: guide.blind.flatMap(({ title, facts }) => {
      const held = said(facts);
      return held.length > 0 ? [{ title, said: held }] : [];
    })
  };
  const sources = new Map([...pages.values()].flatMap((page) => page.sources.map((source) => [source.id, source])));
  return { ...parts, sources: citedSources(used, [...sources.values()]) };
}

export const guideNumbers = (guide: RealGuideView) => listedSourceNumbers(guide.sources);
