import { giSentence, kickerLine, sentenceOf, plainSource, sourcesInOrder, type LandingSentence } from "@/components/landing/landingContent";
import type { FilmTimes } from "@/components/landing/moments/filmSteps";
import type { FilmCredit, FilmDefinition } from "@/components/landing/moments/momentList";
import type { CraftPage } from "@/lib/craftPageContract";
import type { SourceRef } from "@/lib/types";

export type MomentStep = FilmTimes & { label: string; shows: string; sentenceId: string };

export type FilmMoment = {
  slug: string;
  name: string;
  family: string | null;
  place: string | null;
  gi: LandingSentence | null;
  sentences: LandingSentence[];
  sources: SourceRef[];
  folder: string;
  film: FilmCredit;
  steps: MomentStep[];
};

function citedSentence(page: CraftPage, claimId: string): LandingSentence | null {
  const claim = page.claims.find((entry) => entry.id === claimId);
  return !claim || claim.level === "HYPOTHESIS" ? null : sentenceOf(claim);
}

export function claimIdsOf(definition: FilmDefinition): string[] {
  return [...new Set(definition.steps.map((step) => step.claimId ?? definition.claimId))];
}

export function filmMoment(page: CraftPage | null, definition: FilmDefinition): FilmMoment | null {
  if (!page) return null;
  const claimIds = claimIdsOf(definition);
  const sentences = claimIds.map((id) => citedSentence(page, id)).filter((sentence) => sentence !== null);
  if (sentences.length !== claimIds.length) return null;
  const cited = new Set(sentences.flatMap((sentence) => sentence.citations.map((citation) => citation.sourceId)));
  if (sourcesInOrder(sentences, page.sources).length !== cited.size) return null;
  const gi = giSentence(page.masthead.gi);
  const sources = sourcesInOrder([...sentences, gi], page.sources).map(plainSource);
  const { slug, name, folder, film } = definition;
  const steps = definition.steps.map(({ label, shows, from, still, claimId }) => ({ label, shows, from, still, sentenceId: claimId ?? definition.claimId }));
  return { slug, name, family: kickerLine(page.masthead), place: page.masthead.place, gi, sentences, sources, folder, film, steps };
}
