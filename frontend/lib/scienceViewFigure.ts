import { heroCredit } from "@/components/crafts/PhotoCard";
import { sourceRefShape } from "@/lib/answerShapes";
import { mediaRefShape } from "@/lib/explainerBlockBase";
import { pageFieldPhotoShape } from "@/lib/fieldVoicesContract";
import { rightsLine } from "@/lib/fieldVoicesView";
import { reactionPlayerBlockShape, type ReactionPlayerBlock } from "@/lib/explainerMatter";
import { indigoVatBlockShape, type IndigoVatBlock } from "@/lib/explainerSignature";
import { blockSourceIds } from "@/lib/explainerView";
import type { SciencePhotograph } from "@/lib/scienceView";
import type { IdeaFigure } from "@/lib/scienceViewIdeas";
import { list, parseShape, type Shape } from "@/lib/shape";
import type { SourceRef } from "@/lib/types";

export type ScienceBlock = IndigoVatBlock | ReactionPlayerBlock;
export type ScienceFigure = { block: ScienceBlock; sources: SourceRef[] };

const SHAPES: Readonly<Record<IdeaFigure["kind"], Shape<ScienceBlock>>> = {
  indigo_vat: indigoVatBlockShape,
  reaction_player: reactionPlayerBlockShape
};

type CraftPageBody = {
  chapters?: { items?: { block?: { kind?: string } }[] }[];
  pictures?: { media: { id: string } }[];
  fieldPhotos?: { itemId: string }[];
  sources?: unknown;
};

export function pagePhotograph(body: unknown, id: string): SciencePhotograph | null {
  const page = body as CraftPageBody;
  const taken = page.fieldPhotos?.find((photo) => photo.itemId === id);
  if (taken) {
    const photo = parseShape(pageFieldPhotoShape, taken, "ignore");
    const { imageUrl: url, width, height, alt, credit } = photo;
    return { url, width, height, alt, credit: `Photo: ${credit.split(" · ")[0]} · Field Repository`, rights: `${credit}. ${rightsLine(photo)}` };
  }
  const found = page.pictures?.find((picture) => picture.media.id === id);
  if (!found) return null;
  const media = parseShape(mediaRefShape, found.media, "ignore");
  if (media.display !== "INLINE" || !media.author || !media.licence) return null;
  const { imageUrl: url, width, height, alt, author, licence, site } = media;
  return { url, width, height, alt, rights: null, credit: heroCredit({ url, width, height, alt, author, licence, licenceUrl: media.licenceUrl, site, pageUrl: media.pageUrl }) };
}

export function scienceFigure(body: unknown, figure: IdeaFigure): ScienceFigure | null {
  const page = body as CraftPageBody;
  const found = (page.chapters ?? [])
    .flatMap((chapter) => chapter.items ?? [])
    .map((item) => item.block)
    .find((block) => block?.kind === figure.kind);
  if (!found) return null;
  let block = parseShape(SHAPES[figure.kind], found);
  if (block.kind === "indigo_vat") block = { ...block, contents: [] };
  if (block.kind === "reaction_player" && figure.steps) {
    const wanted = new RegExp(figure.steps, "i");
    const steps = block.steps.filter((step) => wanted.test(step.label));
    if (steps.length === 0) return null;
    block = { ...block, steps, notes: block.notes?.filter((note) => steps.some((step) => step.reactionId === note.reactionId)) };
  }
  const cited = new Set(blockSourceIds(block));
  return { block, sources: parseShape(list(sourceRefShape), page.sources, "ignore").filter((source) => cited.has(source.id)) };
}
