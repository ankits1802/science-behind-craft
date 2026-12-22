import { kickerLine, sentenceOf, plainSource, sourcesInOrder, type LandingSentence } from "@/components/landing/landingContent";
import type { PhotoDefinition, PictureRecord } from "@/components/landing/moments/momentList";
import type { CraftPage } from "@/lib/craftPageContract";
import type { SourceRef } from "@/lib/types";

export type MomentStep = { label: string; src: string; alt: string; credit: string; page: string };

export type PhotoMoment = {
  slug: string;
  name: string;
  family: string | null;
  place: string | null;
  frame: string;
  sentence: LandingSentence;
  sources: SourceRef[];
  steps: MomentStep[];
};

const SHOWN_WIDTH = "-960.";
const NO_DERIVATIVES = /\bND\b/;

export function creditLine(record: PictureRecord): string {
  const line = `${record.author}, ${record.licence}`;
  return record.changes === "cropped" ? `${line}, cropped` : line;
}

function momentStep(definition: PhotoDefinition, step: PhotoDefinition["steps"][number]): MomentStep | null {
  const record = definition.credits[step.picture];
  if (!record || NO_DERIVATIVES.test(record.licence)) return null;
  const file = record.files.find((name) => name.includes(SHOWN_WIDTH));
  if (!file) return null;
  return { label: step.label, src: `/monographs/${definition.folder}/img/${file}`, alt: record.shows, credit: creditLine(record), page: record.source };
}

export function photoMoment(page: CraftPage | null, definition: PhotoDefinition): PhotoMoment | null {
  const claim = page?.claims.find((entry) => entry.id === definition.claimId);
  if (!page || !claim || claim.level === "HYPOTHESIS") return null;
  const sentence = sentenceOf(claim);
  if (!sentence) return null;
  const sources = sourcesInOrder([sentence], page.sources).map(plainSource);
  const cited = new Set(sentence.citations.map((citation) => citation.sourceId));
  const steps = definition.steps.map((step) => momentStep(definition, step)).filter((step) => step !== null);
  if (sources.length !== cited.size || steps.length !== definition.steps.length) return null;
  return { slug: definition.slug, name: definition.name, family: kickerLine(page.masthead), place: page.masthead.place, frame: definition.frame, sentence, sources, steps };
}
