import { sourcesInOrder, type LandingContent } from "@/components/landing/landingContent";
import type { MomentSlot } from "@/components/landing/moments/momentLinks";
import { MOMENTS, type MomentDefinition } from "@/components/landing/moments/momentList";
import { photoMoment, type PhotoMoment } from "@/components/landing/moments/resolveMoment";
import type { CraftPage } from "@/lib/craftPageContract";
import { indiaDay, nextWhole, wrapped } from "@/lib/momentDay";

export type HeroMoments = { day: number; slots: MomentSlot<PhotoMoment>[] };

export type HeroMomentsRequest = {
  content: LandingContent;
  at: Date;
  readPage: (slug: string) => Promise<CraftPage | null>;
  definitions?: readonly MomentDefinition[];
};

export function firstShown({ day, slots }: HeroMoments): PhotoMoment | null {
  const index = nextWhole(slots, wrapped(day, slots.length), (slot) => slot.whole);
  return index < 0 ? null : slots[index].moment;
}

export async function heroMoments({ content, at, readPage, definitions = MOMENTS }: HeroMomentsRequest): Promise<{ content: LandingContent; hero: HeroMoments }> {
  const slots = await Promise.all(
    definitions.map(async (definition): Promise<MomentSlot<PhotoMoment>> => {
      const { slug, name } = definition;
      if (definition.kind === "vat") return { slug, name, whole: content.vat !== null, moment: null };
      const moment = photoMoment(await readPage(slug), definition);
      return { slug, name, whole: moment !== null, moment };
    })
  );
  const hero = { day: indiaDay(at), slots };
  const shown = firstShown(hero);
  if (!shown) return { content, hero };
  const sources = sourcesInOrder([shown.sentence, content.demo], [...shown.sources, ...content.sources]);
  return { content: { ...content, sources }, hero };
}
