import katex from "katex";
import "katex/contrib/mhchem";

const LONE_ION = /(^|\s)(\d*)(?!(?:H|N|O|F|Cl|Br|I)\d)([A-Z][a-z]?)(\d+)([+-])(?=\s|$)/g;

export function chemistryTex(equation: string): string {
  const trimmed = equation.trim();
  if (/^\\ce\{[\s\S]*\}$/.test(trimmed)) return trimmed;
  return `\\ce{${trimmed.replace(/[{}]/g, "").replace(LONE_ION, "$1$2$3^$4$5")}}`;
}

export function renderChemistry(equation: string, displayMode: boolean): string {
  return katex.renderToString(chemistryTex(equation), {
    displayMode,
    throwOnError: false,
    trust: false,
    strict: "ignore",
    output: "htmlAndMathml",
    maxExpand: 200,
    maxSize: 20
  });
}
