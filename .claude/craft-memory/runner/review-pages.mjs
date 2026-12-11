import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { AJRAKH } from "./review-options.mjs";

export const PAGE_FILE = "index.html";
/* queue.md's line "The best custom page(s) live so far: <Slug> [and <Slug>]…"; the slugs are read up to its first bracket or full stop. */
export const BEST_LIVE = /The best custom pages? live so far:\W*([^(.\n]*)/;
const SLUG = /[A-Za-z0-9]+(?:-[A-Za-z0-9]+)+/g;

export function readText(path) {
  return existsSync(path) ? readFileSync(path, "utf8") : null;
}

/* Every page queue.md names as the best live so far, Kutch Ajrakh when it names none. */
export function bestPages(queueText) {
  const named = BEST_LIVE.exec(queueText ?? "")?.[1]?.match(SLUG) ?? [];
  return named.length ? [...new Set(named)] : [AJRAKH];
}

export function bestLive(queueText) {
  return bestPages(queueText)[0];
}

export function bestRole(at) {
  return at === 0 ? "best" : `best-${at + 1}`;
}

export function pageFolder(root, slug) {
  return join(root, "monographs", slug.toLowerCase());
}

export function builtPath(slug) {
  return `/monographs/${slug.toLowerCase()}/${PAGE_FILE}`;
}

function target(role, slug, options, origin) {
  const built = role === "page" || (options.from === "built" && existsSync(join(pageFolder(options.root, slug), PAGE_FILE)));
  return { role, slug, from: built ? "built" : "production", url: built ? `${origin}${builtPath(slug)}` : `${options.site}/crafts/${slug}` };
}

/* Ajrakh, then each best live page other than Ajrakh and the page under review. */
export function referenceSlugs(options, best) {
  if (options.quick) return [];
  if (options.gatesOnly) return [AJRAKH];
  const others = [].concat(best).filter((slug) => slug !== AJRAKH && slug !== options.slug);
  return [AJRAKH, ...others];
}

export function reviewTargets(options, origin) {
  const best = options.best ? [options.best] : bestPages(readText(options.queue));
  const references = referenceSlugs(options, best).map((slug, at) => target(at === 0 ? "ajrakh" : bestRole(at - 1), slug, options, origin));
  return [target("page", options.slug, options, origin), ...references];
}
