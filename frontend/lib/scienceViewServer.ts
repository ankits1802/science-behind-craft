import { cache } from "react";

import {
  SCIENCE_FACTS_PATH,
  SCIENCE_MATERIALS_PATH,
  ideaFactIds,
  ideaView,
  materialView,
  scienceFactsShape,
  sharedMaterialsShape,
  type IdeaView,
  type MaterialView,
  type SharedMaterial
} from "@/lib/scienceView";
import { SCIENCE_IDEAS, type ScienceIdea } from "@/lib/scienceViewIdeas";
import { STATIC_FETCH_TIMEOUT_MS, requiredCraftCatalogue } from "@/lib/server/readingPages";
import { bodyOrAbsent, publicFetch } from "@/lib/server/serverFetch";
import { parseShape } from "@/lib/shape";
import { SHARED_CONCEPT_CRAFTS_PATH, conceptCraftsPageShape, type ConceptCraftsPage } from "@/lib/sharedScienceContract";

export const SCIENCE_TAG = "science";
export const SCIENCE_UNAVAILABLE = "The science pages could not be read";

async function craftNames(): Promise<ReadonlyMap<string, string>> {
  const catalogue = await requiredCraftCatalogue();
  return new Map(catalogue.crafts.map((craft) => [craft.slug, craft.displayName]));
}

async function readIdea(idea: ScienceIdea, names: ReadonlyMap<string, string>): Promise<IdeaView | null> {
  const result = await publicFetch(SCIENCE_FACTS_PATH(ideaFactIds(idea)), {
    parse: (body) => parseShape(scienceFactsShape, body),
    tags: [SCIENCE_TAG]
  });
  if (!result.ok) throw new Error(`${SCIENCE_UNAVAILABLE}: ${result.failure}`);
  return ideaView(idea, result.body, names);
}

export const serverIdea = cache(async (slug: string): Promise<IdeaView | null | undefined> => {
  const idea = SCIENCE_IDEAS.find((one) => one.slug === slug);
  return idea ? readIdea(idea, await craftNames()) : undefined;
});

export async function serverIdeas(): Promise<IdeaView[]> {
  const names = await craftNames();
  const views = await Promise.all(SCIENCE_IDEAS.map((idea) => readIdea(idea, names)));
  return views.filter((view) => view !== null);
}

export async function serverMaterials(): Promise<SharedMaterial[]> {
  const result = await publicFetch(SCIENCE_MATERIALS_PATH, {
    parse: (body) => parseShape(sharedMaterialsShape, body),
    tags: [SCIENCE_TAG],
    deps: { timeoutMs: STATIC_FETCH_TIMEOUT_MS }
  });
  if (!result.ok) throw new Error(`${SCIENCE_UNAVAILABLE}: ${result.failure}`);
  return result.body.materials;
}

async function conceptPage(key: string, offset: number): Promise<ConceptCraftsPage | null> {
  const result = await publicFetch(SHARED_CONCEPT_CRAFTS_PATH(key, null, offset), {
    parse: (body) => parseShape(conceptCraftsPageShape, body),
    tags: [SCIENCE_TAG]
  });
  return bodyOrAbsent(result, SCIENCE_UNAVAILABLE);
}

export const serverMaterial = cache(async (key: string): Promise<MaterialView | null> => {
  const pages: ConceptCraftsPage[] = [];
  let offset = 0;
  do {
    const page = await conceptPage(key, offset);
    if (!page) break;
    pages.push(page);
    offset += page.crafts.length;
  } while (offset < pages[0].craftCount);
  return pages.length > 0 ? materialView(pages) : null;
});
