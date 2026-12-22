import { cache } from "react";

import { atlasPlate } from "@/lib/atlasCollection";
import { CRAFT_PAGE_PATH } from "@/lib/craftPageContract";
import { SCIENCE_FACTS_PATH, ideaFactIds, ideaView, scienceFactsShape, settledIdeas, type IdeaView, type ScienceCraft } from "@/lib/scienceView";
import { scienceFigure, type ScienceFigure } from "@/lib/scienceViewFigure";
import { SCIENCE_IDEAS, type IdeaFigure, type ScienceIdea } from "@/lib/scienceViewIdeas";
import { STATIC_FETCH_TIMEOUT_MS, craftPageTag, requiredCraftCatalogue } from "@/lib/server/readingPages";
import { publicFetch } from "@/lib/server/serverFetch";
import { parseShape } from "@/lib/shape";
import { STATIC_PAGE_REVALIDATE_SECONDS } from "@/lib/sitePagesContract";

export const SCIENCE_TAG = "science";
export const SCIENCE_UNAVAILABLE = "The science pages could not be read";

const scienceCrafts = cache(async (): Promise<ReadonlyMap<string, ScienceCraft>> => {
  const { categories, crafts } = await requiredCraftCatalogue();
  return new Map(
    crafts.map((craft) => {
      const category = categories.find((one) => one.id === craft.categoryId || one.subCategories.some((sub) => sub.id === craft.subCategoryId));
      const material = category ? atlasPlate(category, craft).material : "misc";
      return [craft.slug, { slug: craft.slug, name: craft.displayName, hero: craft.hero, material }];
    })
  );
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

export async function serverFigure(figure: IdeaFigure): Promise<ScienceFigure | null> {
  const result = await publicFetch(CRAFT_PAGE_PATH(figure.craft), {
    parse: (body) => scienceFigure(body, figure),
    tags: [craftPageTag(figure.craft)],
    revalidateSeconds: STATIC_PAGE_REVALIDATE_SECONDS,
    deps: { timeoutMs: STATIC_FETCH_TIMEOUT_MS }
  });
  return result.ok ? result.body : null;
}
