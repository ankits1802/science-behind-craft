import { cache } from "react";

import { heroCredit } from "@/components/crafts/PhotoCard";
import { atlasPlate } from "@/lib/atlasCollection";
import { CRAFT_PAGE_PATH } from "@/lib/craftPageContract";
import { SCIENCE_FACTS_PATH, ideaFactIds, ideaView, scienceFactsShape, settledIdeas, type IdeaView, type ScienceCraft } from "@/lib/scienceView";
import { pagePhotograph, scienceFigure, type ScienceFigure } from "@/lib/scienceViewFigure";
import { SCIENCE_IDEAS, type IdeaFigure, type ScienceIdea } from "@/lib/scienceViewIdeas";
import { STATIC_FETCH_TIMEOUT_MS, craftPageTag, requiredCraftCatalogue } from "@/lib/server/readingPages";
import { publicFetch } from "@/lib/server/serverFetch";
import { parseShape } from "@/lib/shape";
import { STATIC_PAGE_REVALIDATE_SECONDS } from "@/lib/sitePagesContract";

export const SCIENCE_TAG = "science";
export const SCIENCE_UNAVAILABLE = "The science pages could not be read";

async function fromCraftPage<T>(slug: string, read: (body: unknown) => T): Promise<T | null> {
  const result = await publicFetch(CRAFT_PAGE_PATH(slug), {
    parse: read,
    tags: [craftPageTag(slug)],
    revalidateSeconds: STATIC_PAGE_REVALIDATE_SECONDS,
    deps: { timeoutMs: STATIC_FETCH_TIMEOUT_MS }
  });
  return result.ok ? result.body : null;
}

const scienceCrafts = cache(async (): Promise<ReadonlyMap<string, ScienceCraft>> => {
  const { categories, crafts } = await requiredCraftCatalogue();
  return new Map<string, ScienceCraft>(
    crafts.map((craft) => {
      const category = categories.find((one) => one.id === craft.categoryId || one.subCategories.some((sub) => sub.id === craft.subCategoryId));
      const material = category ? atlasPlate(category, craft).material : "misc";
      const hero = craft.hero;
      const photograph = hero ? { url: hero.url, width: hero.width, height: hero.height, alt: hero.alt, credit: heroCredit(hero), rights: null } : null;
      return [craft.slug, { slug: craft.slug, name: craft.displayName, photograph, material }];
    })
  );
});

async function picturedCrafts(idea: ScienceIdea, crafts: ReadonlyMap<string, ScienceCraft>): Promise<ReadonlyMap<string, ScienceCraft>> {
  const pictured = new Map(crafts);
  await Promise.all(
    Object.entries(idea.photographs ?? {}).map(async ([slug, id]) => {
      const craft = crafts.get(slug);
      if (craft) pictured.set(slug, { ...craft, photograph: await fromCraftPage(slug, (body) => pagePhotograph(body, id)) });
    })
  );
  return pictured;
}

async function readIdea(idea: ScienceIdea, crafts: ReadonlyMap<string, ScienceCraft>): Promise<IdeaView | null> {
  const result = await publicFetch(SCIENCE_FACTS_PATH(ideaFactIds(idea)), {
    parse: (body) => parseShape(scienceFactsShape, body),
    tags: [SCIENCE_TAG]
  });
  if (!result.ok) throw new Error(`${SCIENCE_UNAVAILABLE}: ${result.failure}`);
  return ideaView(idea, result.body, await picturedCrafts(idea, crafts));
}

export const serverIdea = cache(async (slug: string): Promise<IdeaView | null> => {
  const idea = SCIENCE_IDEAS.find((one) => one.slug === slug);
  return idea ? readIdea(idea, await scienceCrafts()) : null;
});

export async function serverIdeas(): Promise<IdeaView[]> {
  const crafts = await scienceCrafts();
  return settledIdeas(await Promise.allSettled(SCIENCE_IDEAS.map((idea) => readIdea(idea, crafts))));
}

export function serverFigure(figure: IdeaFigure): Promise<ScienceFigure | null> {
  return fromCraftPage(figure.craft, (body) => scienceFigure(body, figure));
}
