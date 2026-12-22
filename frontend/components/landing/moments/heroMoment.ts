import type { LandingContent } from "@/components/landing/landingContent";
import type { MomentSlot } from "@/components/landing/moments/momentLinks";
import { MOMENTS, type MomentDefinition } from "@/components/landing/moments/momentList";
import { filmMoment, type FilmMoment } from "@/components/landing/moments/resolveMoment";
import type { CraftPage } from "@/lib/craftPageContract";
import { indiaDay } from "@/lib/momentDay";

export type HeroMoments = { day: number; asked: string | null; slots: MomentSlot<FilmMoment>[] };

export type HeroMomentsRequest = {
  content: LandingContent;
  at: Date;
  asked?: string | null;
  readPage: (slug: string) => Promise<CraftPage | null>;
  definitions?: readonly MomentDefinition[];
};

export async function heroMoments({ content, at, asked = null, readPage, definitions = MOMENTS }: HeroMomentsRequest): Promise<HeroMoments> {
  const slots = await Promise.all(
    definitions.map(async (definition): Promise<MomentSlot<FilmMoment>> => {
      const { slug, name } = definition;
      if (definition.kind === "vat") return { slug, name, whole: content.vat !== null, moment: null };
      const moment = filmMoment(await readPage(slug), definition);
      return { slug, name, whole: moment !== null, moment };
    })
  );
  return { day: indiaDay(at), asked, slots };
}
