import type { MakingScript } from "@/lib/making";
import { KUTCH_AJRAKH_MAKING } from "@/lib/makingAjrakh";
import type { CraftParams } from "@/lib/sitePagesContract";

const SCRIPTS: readonly MakingScript[] = [KUTCH_AJRAKH_MAKING];

export function makingScript(slug: string): MakingScript | null {
  return SCRIPTS.find((script) => script.slug.toLowerCase() === slug.toLowerCase()) ?? null;
}

export function madePath(craftPath: string): string {
  return `${craftPath}/made`;
}

export function madeParams(crafts: readonly CraftParams[]): CraftParams[] {
  return crafts.filter((craft) => makingScript(craft.slug) !== null);
}
