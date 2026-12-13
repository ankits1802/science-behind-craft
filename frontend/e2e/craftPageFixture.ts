import { readFileSync } from "node:fs";
import { join } from "node:path";

import type { PageBlock } from "@/components/monograph/kinds/blocks/answerBlockSpec";
import { checkedCraftPage } from "@/lib/craftPageChecks";
import { craftPageShape, type CraftPage, type PageEvidence } from "@/lib/craftPageContract";
import { parseShape } from "@/lib/shape";

export const CRAFT_PAGE_GOLDEN = join(__dirname, "..", "..", "shared", "craft.page.golden.json");
export const REGISTER_PAGE_GOLDEN = join(__dirname, "..", "..", "shared", "craft.page.register.golden.json");

type GoldenStructure = { chapters: { items: { block: PageBlock | null }[] }[] };

export function rawPage(): CraftPage {
  return JSON.parse(readFileSync(CRAFT_PAGE_GOLDEN, "utf8")) as CraftPage;
}

export function goldenBlock(kind: string): PageBlock {
  const golden = JSON.parse(readFileSync(CRAFT_PAGE_GOLDEN, "utf8")) as GoldenStructure;
  for (const chapter of golden.chapters) for (const item of chapter.items) if (item.block && item.block.kind === kind) return item.block;
  throw new Error(`the golden page's structure draws no ${kind}`);
}

export function registerPage(edit: (body: CraftPage) => void = () => undefined): CraftPage {
  const body = JSON.parse(readFileSync(REGISTER_PAGE_GOLDEN, "utf8")) as CraftPage;
  edit(body);
  return checkedCraftPage(parseShape(craftPageShape, body));
}

export function curatedPage(edit: (body: CraftPage) => void = () => undefined): CraftPage {
  const body = rawPage();
  edit(body);
  return checkedCraftPage(parseShape(craftPageShape, body));
}

export function pageEvidence(page: CraftPage): PageEvidence {
  return page.evidence;
}
