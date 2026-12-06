import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { AJRAKH } from "./review-options.mjs";

export const PAGE_FILE = "index.html";
export const BEST_LIVE = /The best custom page live so far:\W*([A-Za-z0-9]+(?:-[A-Za-z0-9]+)*)/;

export function readText(path) {
  return existsSync(path) ? readFileSync(path, "utf8") : null;
}

export function bestLive(queueText) {
  return BEST_LIVE.exec(queueText ?? "")?.[1] ?? AJRAKH;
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

export function referenceSlugs(options, best) {
  if (options.quick) return [];
  if (options.gatesOnly || best === AJRAKH || best === options.slug) return [AJRAKH];
  return [AJRAKH, best];
}

export function reviewTargets(options, origin) {
  const best = options.best ?? bestLive(readText(options.queue));
  const references = referenceSlugs(options, best).map((slug, at) => target(at === 0 ? "ajrakh" : "best", slug, options, origin));
  return [target("page", options.slug, options, origin), ...references];
}
