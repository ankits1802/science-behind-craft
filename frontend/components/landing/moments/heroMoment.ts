import type { LandingContent } from "@/components/landing/landingContent";
import type { MomentSlot } from "@/components/landing/moments/momentLinks";
import { MOMENTS, type MomentDefinition } from "@/components/landing/moments/momentList";
import { photoMoment, type PhotoMoment } from "@/components/landing/moments/resolveMoment";
import type { CraftPage } from "@/lib/craftPageContract";
import { indiaDay } from "@/lib/momentDay";

export type HeroMoments = { day: number; slots: MomentSlot<PhotoMoment>[] };

export type HeroMomentsRequest = {
  content: LandingContent;
  at: Date;
  readPage: (slug: string) => Promise<CraftPage | null>;
  definitions?: readonly MomentDefinition[];
};

export async function heroMoments({ content, at, readPage, definitions = MOMENTS }: HeroMomentsRequest): Promise<HeroMoments> {
  const slots = await Promise.all(
    definitions.map(async (definition): Promise<MomentSlot<PhotoMoment>> => {
      const { slug, name } = definition;
      if (definition.kind === "vat") return { slug, name, whole: content.vat !== null, moment: null };
      const moment = photoMoment(await readPage(slug), definition);
      return { slug, name, whole: moment !== null, moment };
    })
  );
  return { day: indiaDay(at), slots };
}
