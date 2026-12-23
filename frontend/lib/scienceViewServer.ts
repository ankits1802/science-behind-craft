import { cache } from "react";

import { factBatches } from "@/lib/scienceDepth";
import { SCIENCE_FACTS_MAX, SCIENCE_FACTS_PATH, ideaCard, ideaFactIds, ideaView, joinedFacts, scienceFactsShape, settledIdeas, wholeIdeaFactIds, type IdeaCard, type IdeaView, type ScienceCraft, type ScienceFacts } from "@/lib/scienceView";
import { SCIENCE_IDEAS, type ScienceIdea } from "@/lib/scienceViewIdeas";
import { requiredCraftCatalogue } from "@/lib/server/readingPages";
import { publicFetch } from "@/lib/server/serverFetch";
import { parseShape } from "@/lib/shape";

export const SCIENCE_TAG = "science";
export const SCIENCE_UNAVAILABLE = "The science pages could not be read";

const scienceCrafts = cache(async (): Promise<ReadonlyMap<string, ScienceCraft>> => {
  const { crafts } = await requiredCraftCatalogue();
  return new Map(crafts.map((craft) => [craft.slug, { slug: craft.slug, name: craft.displayName }]));
});

const TITLES: ReadonlyMap<string, string> = new Map(SCIENCE_IDEAS.map((idea) => [idea.slug, idea.title]));

async function readFacts(ids: readonly string[]): Promise<ScienceFacts> {
  const reads = await Promise.all(factBatches(ids, SCIENCE_FACTS_MAX).map((batch) => publicFetch(SCIENCE_FACTS_PATH(batch), { parse: (body) => parseShape(scienceFactsShape, body), tags: [SCIENCE_TAG] })));
  return joinedFacts(
    reads.map((read) => {
      if (!read.ok) throw new Error(`${SCIENCE_UNAVAILABLE}: ${read.failure}`);
      return read.body;
    })
  );
}

export const serverIdea = cache(async (slug: string): Promise<IdeaView | null> => {
  const idea = SCIENCE_IDEAS.find((one) => one.slug === slug);
  return idea ? ideaView(idea, await readFacts(wholeIdeaFactIds(idea)), await scienceCrafts(), TITLES) : null;
});

async function readOpening(idea: ScienceIdea, crafts: ReadonlyMap<string, ScienceCraft>): Promise<IdeaView | null> {
  return ideaView({ ...idea, depth: undefined }, await readFacts(ideaFactIds(idea)), crafts);
}

export async function serverIdeas(): Promise<IdeaView[]> {
  const crafts = await scienceCrafts();
  return settledIdeas(await Promise.allSettled(SCIENCE_IDEAS.map((idea) => readOpening(idea, crafts))));
}

export async function serverIdeaCards(): Promise<IdeaCard[]> {
  const questions = new Map(SCIENCE_IDEAS.map((idea) => [idea.slug, idea.question]));
  return (await serverIdeas()).map((view) => ideaCard(view, questions.get(view.slug) ?? ""));
}
