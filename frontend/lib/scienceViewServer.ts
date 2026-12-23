import { cache } from "react";

import { SCIENCE_FACTS_PATH, ideaFactIds, ideaView, scienceFactsShape, settledIdeas, type IdeaView, type ScienceCraft } from "@/lib/scienceView";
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

async function readIdea(idea: ScienceIdea, crafts: ReadonlyMap<string, ScienceCraft>): Promise<IdeaView | null> {
  const result = await publicFetch(SCIENCE_FACTS_PATH(ideaFactIds(idea)), {
    parse: (body) => parseShape(scienceFactsShape, body),
    tags: [SCIENCE_TAG]
  });
  if (!result.ok) throw new Error(`${SCIENCE_UNAVAILABLE}: ${result.failure}`);
  return ideaView(idea, result.body, crafts);
}

export const serverIdea = cache(async (slug: string): Promise<IdeaView | null> => {
  const idea = SCIENCE_IDEAS.find((one) => one.slug === slug);
  return idea ? readIdea(idea, await scienceCrafts()) : null;
});

export async function serverIdeas(): Promise<IdeaView[]> {
  const crafts = await scienceCrafts();
  return settledIdeas(await Promise.allSettled(SCIENCE_IDEAS.map((idea) => readIdea(idea, crafts))));
}
