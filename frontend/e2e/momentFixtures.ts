import { readFileSync } from "node:fs";
import { join } from "node:path";

import { checkedCraftPage } from "../lib/craftPageChecks";
import { craftPageShape, type CraftPage } from "../lib/craftPageContract";
import { parseShape } from "../lib/shape";

export const SMOKE_REVALIDATE_SECRET = "smoke-moments";

export function momentPages(): Record<string, CraftPage> {
  return JSON.parse(readFileSync(join(__dirname, "moment-pages.json"), "utf8")) as Record<string, CraftPage>;
}

export function momentPage(slug: string): CraftPage {
  return checkedCraftPage(parseShape(craftPageShape, momentPages()[slug]));
}
