import { craftWays, WAYS_HEADING, type CraftWay } from "@/lib/craftWays";

export const BUILT_FOOTER = '<footer class="kv-foot"';
const ESCAPED: Readonly<Record<string, string>> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

const STYLE = `
.kv-ways-in { border-top: 1px solid var(--ink-1); padding-block: var(--space-section); }
.kv-ways ul { display: grid; gap: 20px 32px; margin-top: 20px; }
.kv-ways li { display: grid; gap: 4px; align-content: start; min-width: 0; }
.kv-ways a { justify-self: start; color: var(--indigo); text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; }
.kv-ways a:hover { color: var(--indigo-hover); text-decoration-thickness: 2px; }
@media (min-width: 640px) { .kv-ways ul { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1024px) { .kv-ways ul { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (pointer: coarse) { .kv-ways a { display: inline-flex; align-items: center; min-height: var(--target); } }
`;

export function escaped(text: string): string {
  return text.replace(/[&<>"']/g, (found) => ESCAPED[found]);
}

export function waysSection(ways: readonly CraftWay[]): string {
  if (ways.length === 0) return "";
  const items = ways.map((way) => `<li><span class="kicker">${escaped(way.door)}</span><a class="t-h3" href="${escaped(way.href)}">${escaped(way.label)}</a></li>`);
  return `<style>${STYLE}</style><section class="kv-ways" aria-labelledby="kv-ways-h" data-testid="craft-ways"><div class="kv-wrap"><div class="kv-ways-in"><h2 class="t-h2" id="kv-ways-h">${escaped(WAYS_HEADING)}</h2><ul>${items.join("")}</ul></div></div></section>\n`;
}

export function builtPageWithWays(name: string, page: string, ways: readonly CraftWay[] = craftWays(name)): string {
  const [before, after, ...more] = page.split(BUILT_FOOTER);
  if (after === undefined || more.length > 0) {
    throw new Error(`public/monographs/${name}/index.html must hold ${BUILT_FOOTER} exactly once: the links to the features that serve the craft are written before it.`);
  }
  return `${before}${waysSection(ways)}${BUILT_FOOTER}${after}`;
}
