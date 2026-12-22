import { kickerLine, sentenceOf, plainSource, sourcesInOrder, type LandingSentence } from "@/components/landing/landingContent";
import type { Focus, PhotoDefinition, PictureRecord, StepDefinition } from "@/components/landing/moments/momentList";
import type { CraftPage } from "@/lib/craftPageContract";
import type { SourceRef } from "@/lib/types";

export type MomentStep = { label: string; sentenceId: string; src: string; alt: string; credit: string; page: string; width: number; height: number; focus: Focus | null };

export type PhotoMoment = {
  slug: string;
  name: string;
  family: string | null;
  place: string | null;
  sentences: LandingSentence[];
  sources: SourceRef[];
  steps: MomentStep[];
};

const SHOWN_WIDTH = "-960.";
const NO_DERIVATIVES = /\bND\b/;
const WIDEST_FRAME = 2;

export function creditLine(record: PictureRecord): string {
  const line = `${record.author}, ${record.licence}`;
  return record.changes === "cropped" ? `${line}, cropped` : line;
}

export function frameOf(steps: readonly { width: number; height: number }[]): { ratio: number; width: number } {
  const ratios = steps.map((step) => step.width / step.height).sort((a, b) => a - b);
  return { ratio: Math.min(ratios[Math.floor(ratios.length / 2)], WIDEST_FRAME), width: Math.min(...steps.map((step) => step.width)) };
}

function momentStep(definition: PhotoDefinition, step: StepDefinition, sentenceId: string): MomentStep | null {
  const record = definition.credits[step.picture];
  if (!record || NO_DERIVATIVES.test(record.licence)) return null;
  const file = record.files.find((name) => name.includes(SHOWN_WIDTH));
  if (!file) return null;
  const [width, height] = step.size;
  return { label: step.label, sentenceId, src: `/monographs/${definition.folder}/img/${file}`, alt: record.shows, credit: creditLine(record), page: record.source, width, height, focus: step.focus ?? null };
}

function citedSentence(page: CraftPage, claimId: string): LandingSentence | null {
  const claim = page.claims.find((entry) => entry.id === claimId);
  return !claim || claim.level === "HYPOTHESIS" ? null : sentenceOf(claim);
}

export function claimIdsOf(definition: PhotoDefinition): string[] {
  return [...new Set(definition.steps.map((step) => step.claimId ?? definition.claimId))];
}

export function photoMoment(page: CraftPage | null, definition: PhotoDefinition): PhotoMoment | null {
  if (!page) return null;
  const claimIds = claimIdsOf(definition);
  const sentences = claimIds.map((id) => citedSentence(page, id)).filter((sentence) => sentence !== null);
  if (sentences.length !== claimIds.length) return null;
  const sources = sourcesInOrder(sentences, page.sources).map(plainSource);
  const cited = new Set(sentences.flatMap((sentence) => sentence.citations.map((citation) => citation.sourceId)));
  const steps = definition.steps.map((step) => momentStep(definition, step, step.claimId ?? definition.claimId)).filter((step) => step !== null);
  if (sources.length !== cited.size || steps.length !== definition.steps.length) return null;
  return { slug: definition.slug, name: definition.name, family: kickerLine(page.masthead), place: page.masthead.place, sentences, sources, steps };
}
