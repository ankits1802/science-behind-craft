import { sourceRefShape } from "@/lib/answerShapes";
import { reactionPlayerBlockShape, type ReactionPlayerBlock } from "@/lib/explainerMatter";
import { indigoVatBlockShape, lostWaxBlockShape, type IndigoVatBlock, type LostWaxBlock } from "@/lib/explainerSignature";
import { blockSourceIds } from "@/lib/explainerView";
import type { IdeaFigure } from "@/lib/scienceViewIdeas";
import { list, parseShape, type Shape } from "@/lib/shape";
import type { SourceRef } from "@/lib/types";

export type ScienceBlock = IndigoVatBlock | LostWaxBlock | ReactionPlayerBlock;
export type ScienceFigure = { block: ScienceBlock; sources: SourceRef[] };

const SHAPES: Readonly<Record<IdeaFigure["kind"], Shape<ScienceBlock>>> = {
  indigo_vat: indigoVatBlockShape,
  lost_wax: lostWaxBlockShape,
  reaction_player: reactionPlayerBlockShape
};

type CraftPageBody = { chapters?: { items?: { block?: { kind?: string } }[] }[]; sources?: unknown };

export function scienceFigure(body: unknown, figure: IdeaFigure): ScienceFigure | null {
  const page = body as CraftPageBody;
  const found = (page.chapters ?? [])
    .flatMap((chapter) => chapter.items ?? [])
    .map((item) => item.block)
    .find((block) => block?.kind === figure.kind);
  if (!found) return null;
  let block = parseShape(SHAPES[figure.kind], found);
  if (block.kind === "reaction_player" && figure.steps) {
    const wanted = new RegExp(figure.steps, "i");
    const steps = block.steps.filter((step) => wanted.test(step.label));
    if (steps.length === 0) return null;
    block = { ...block, steps, notes: block.notes?.filter((note) => steps.some((step) => step.reactionId === note.reactionId)) };
  }
  const cited = new Set(blockSourceIds(block));
  return { block, sources: parseShape(list(sourceRefShape), page.sources, "ignore").filter((source) => cited.has(source.id)) };
}
