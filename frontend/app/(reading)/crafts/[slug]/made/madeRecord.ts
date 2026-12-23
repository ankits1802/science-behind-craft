import { cache } from "react";

import { makingScript } from "@/components/making/scripts";
import { makingView, type MakingView } from "@/lib/making";
import { craftPageWithAfters } from "@/lib/server/madeRead";

import { CRAFT_RECORD_UNAVAILABLE } from "../craftRecordPage";

export const madeRecord = cache(async (slug: string): Promise<MakingView | null> => {
  const script = makingScript(slug);
  if (!script) return null;
  const record = await craftPageWithAfters(script.slug, CRAFT_RECORD_UNAVAILABLE);
  return record ? makingView(record.page, script, record.afters) : null;
});
