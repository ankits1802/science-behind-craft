import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const RUNNER = dirname(fileURLToPath(import.meta.url));
export const REPO = resolve(RUNNER, "..", "..", "..");
export const FRONTEND = join(REPO, "frontend");
export const MEMORY = join(REPO, ".claude", "craft-memory");
export const AJRAKH = "Kutch-Ajrakh";
export const PRODUCTION_SITE = "https://kalavigyan.vercel.app";
export const SLUG = /^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$/;
export const SOURCES = ["built", "production"];
export const USAGE =
  "usage: node .claude/craft-memory/runner/review.mjs <Slug> [--from built|production] [--best <Slug>] [--root <public folder>] [--out <folder>] [--site <origin>] [--review <review.md>] [--gates-only] [--verdict] [--quick] [--strict-checks]";

export class UsageError extends Error {}

const VALUED = new Set(["--from", "--best", "--root", "--out", "--site", "--review"]);
const FLAGS = new Set(["--gates-only", "--verdict", "--quick", "--strict-checks"]);

function parsed(argv) {
  const named = {};
  const positional = [];
  for (let at = 0; at < argv.length; at += 1) {
    const word = argv[at];
    if (FLAGS.has(word)) named[word] = true;
    else if (VALUED.has(word) && at + 1 < argv.length) named[word] = argv[(at += 1)];
    else if (word.startsWith("--")) throw new UsageError(`${word} is not an option, or it needs a value\n${USAGE}`);
    else positional.push(word);
  }
  return { named, positional };
}

function slugOrNull(value, what) {
  if (value === undefined) return null;
  if (!SLUG.test(value)) throw new UsageError(`${what} must be a craft slug such as Kutch-Ajrakh, not ${value}`);
  return value;
}

export function reviewOptions(argv) {
  const { named, positional } = parsed(argv);
  if (positional.length !== 1) throw new UsageError(USAGE);
  const slug = slugOrNull(positional[0], "the craft");
  const from = named["--from"] ?? "built";
  if (!SOURCES.includes(from)) throw new UsageError(`--from is built or production, not ${from}`);
  const craft = join(MEMORY, "crafts", slug);
  return {
    slug,
    from,
    best: slugOrNull(named["--best"], "--best"),
    root: resolve(named["--root"] ?? join(FRONTEND, "public")),
    out: resolve(named["--out"] ?? join(craft, "review")),
    site: (named["--site"] ?? PRODUCTION_SITE).replace(/\/+$/, ""),
    review: resolve(named["--review"] ?? join(craft, "review.md")),
    queue: join(MEMORY, "queue.md"),
    gatesOnly: named["--gates-only"] === true,
    verdict: named["--verdict"] === true,
    quick: named["--quick"] === true,
    strictChecks: named["--strict-checks"] === true
  };
}
