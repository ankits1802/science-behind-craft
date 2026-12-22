import { sourcesInOrder, type LandingContent } from "@/components/landing/landingContent";
import type { MomentDays, MomentLink } from "@/components/landing/moments/momentLinks";
import { MOMENTS, type MomentDefinition } from "@/components/landing/moments/momentList";
import { photoMoment, type PhotoMoment } from "@/components/landing/moments/resolveMoment";
import type { CraftPage } from "@/lib/craftPageContract";
import { firstWhole, momentOfDay, wrapped } from "@/lib/momentDay";

export type HeroMoment = { content: LandingContent; moment: PhotoMoment | null; days: MomentDays | null };

export type HeroMomentRequest = {
  content: LandingContent;
  asked: string | string[] | undefined;
  at: Date;
  readPage: (slug: string) => Promise<CraftPage | null>;
  definitions?: readonly MomentDefinition[];
};

type Loaded = { photo: PhotoMoment | null };

function link({ slug, name }: MomentDefinition): MomentLink {
  return { slug, name };
}

export async function heroMoment({ content, asked, at, readPage, definitions = MOMENTS }: HeroMomentRequest): Promise<HeroMoment> {
  const load = async (definition: MomentDefinition): Promise<Loaded | null> => {
    if (definition.kind === "vat") return content.vat ? { photo: null } : null;
    const photo = photoMoment(await readPage(definition.slug), definition);
    return photo ? { photo } : null;
  };
  const today = momentOfDay(at, definitions.length);
  const requested = definitions.findIndex((definition) => definition.slug === asked);
  const found = await firstWhole(definitions, requested < 0 ? today : requested, load);
  if (!found) return { content, moment: null, days: null };
  const days: MomentDays = {
    current: link(definitions[found.index]),
    previous: link(definitions[wrapped(found.index - 1, definitions.length)]),
    next: link(definitions[wrapped(found.index + 1, definitions.length)]),
    isToday: requested < 0 || found.index === today
  };
  const moment = found.value.photo;
  if (!moment) return { content, moment, days };
  const sources = sourcesInOrder([moment.sentence, content.demo], [...moment.sources, ...content.sources]);
  return { content: { ...content, sources }, moment, days };
}
