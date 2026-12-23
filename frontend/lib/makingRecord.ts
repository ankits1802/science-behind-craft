import { BLOCK_SHAPES, type ProcessLadderBlock } from "@/lib/explainerContract";
import type { StageAfters } from "@/lib/making";
import { parseShape, ShapeError } from "@/lib/shape";

const LADDER_KIND = "process_ladder";

type ServedChapters = { chapters?: { items?: { block?: { kind?: string } | null }[] }[] };

function servedLadder(body: unknown): unknown {
  const chapters = (body as ServedChapters | null)?.chapters ?? [];
  return chapters.flatMap((chapter) => chapter.items ?? []).find((item) => item.block?.kind === LADDER_KIND)?.block ?? null;
}

function parsedLadder(block: unknown): ProcessLadderBlock | null {
  try {
    return parseShape(BLOCK_SHAPES[LADDER_KIND], block);
  } catch (error) {
    if (error instanceof ShapeError) return null;
    throw error;
  }
}

export function stageAfters(body: unknown): StageAfters {
  const block = servedLadder(body);
  const ladder = block ? parsedLadder(block) : null;
  return Object.fromEntries((ladder?.stages ?? []).flatMap((stage) => (stage.after ? [[stage.stageId, { text: stage.after.text, citations: stage.after.citations }]] : [])));
}
