import { KUTCH_AJRAKH_MAKING } from "@/components/making/ajrakh/script";
import { MAKING_SCENES } from "@/components/making/scenes";
import type { MakingScript } from "@/lib/making";
import type { CraftParams } from "@/lib/sitePagesContract";

export const MAKING_SCRIPTS: Readonly<Record<string, MakingScript>> = { "Kutch-Ajrakh": KUTCH_AJRAKH_MAKING };

export function drawnScript(slug: string, scripts: Readonly<Record<string, MakingScript>>, scenes: Readonly<Record<string, unknown>>): MakingScript | null {
  const key = Object.keys(scripts).find((held) => held.toLowerCase() === slug.toLowerCase());
  return key && Object.hasOwn(scenes, key) ? scripts[key] : null;
}

export function makingScript(slug: string): MakingScript | null {
  return drawnScript(slug, MAKING_SCRIPTS, MAKING_SCENES);
}

export function madePath(craftPath: string): string {
  return `${craftPath}/made`;
}

export function madeParams(crafts: readonly CraftParams[]): CraftParams[] {
  return crafts.filter((craft) => makingScript(craft.slug) !== null);
}
