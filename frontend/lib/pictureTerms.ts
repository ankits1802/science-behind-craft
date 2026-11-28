import type { CSSProperties } from "react";

const NO_DERIVATIVES: readonly (readonly string[])[] = [["nd"], ["noderivatives"], ["noderivs"], ["no", "derivatives"], ["no", "derivs"]];

export const WHOLE_PICTURE: CSSProperties = { objectFit: "contain" };

export type PictureTerms = { licence: string | null; licenceUrl: string | null };

function words(text: string | null): string[] {
  return text?.toLowerCase().match(/[a-z0-9]+/g) ?? [];
}

function names(found: readonly string[], phrase: readonly string[]): boolean {
  return found.some((_, at) => phrase.every((word, step) => found[at + step] === word));
}

export function shownWhole(terms: PictureTerms): boolean {
  return [terms.licence, terms.licenceUrl].some((text) => NO_DERIVATIVES.some((phrase) => names(words(text), phrase)));
}

export function wholeStyle(terms: PictureTerms): CSSProperties | undefined {
  return shownWhole(terms) ? WHOLE_PICTURE : undefined;
}
