import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const USAGE = "usage: node .claude/craft-memory/tools/chapter-counts.mjs <Slug> [--json]";
const SECTION = /<section\b[^>]*\bid="([^"]+)"[^>]*>/g;
const CHAPTER_CLASS = /\bkv-(?:ch|part)\b/;
const SENTENCE = /<span\s+class="s(?:\s[^"]*)?"[^>]*>/g;
const SPAN_EDGE = /<span\b[^>]*>|<\/span>/g;
const CITATION_GROUPS = /<button class="kcite"[^>]*\bdata-g="([^"]*)"/g;
const SOURCE_LINE = /<p class="src-line"[^>]*>([\s\S]*?)<\/p>/g;
const SOURCE_NUMBER = /<b>(\d+)<\/b>/g;
const FIGURE_NUMBER = /<b data-fig-no>/g;
const TRANSLATED = /[\u0600-\u06FF\u0900-\u0DFF]/;

function fail(message) {
  console.error(message);
  process.exit(1);
}

function attribute(tag, name) {
  const found = new RegExp(`\\s${name}="([^"]*)"`).exec(tag);
  return found ? found[1] : null;
}

function readPage(slug) {
  const path = join(REPO, "frontend", "public", "monographs", slug.toLowerCase(), "index.html");
  if (!existsSync(path)) fail(`${path} does not exist; name a craft whose page is stitched`);
  return readFileSync(path, "utf8");
}

function sentenceText(html, from) {
  let depth = 1;
  SPAN_EDGE.lastIndex = from;
  for (let edge = SPAN_EDGE.exec(html); edge; edge = SPAN_EDGE.exec(html)) {
    depth += edge[0] === "</span>" ? -1 : 1;
    if (depth === 0) return html.slice(from, edge.index).replace(/<[^>]*>/g, "");
  }
  fail(`the sentence at offset ${from} never closes`);
}

function worksIn(html) {
  const works = new Set();
  for (const [, groups] of html.matchAll(CITATION_GROUPS)) {
    for (const group of groups.split(/\s+/)) if (/^g\d+$/.test(group)) works.add(Number(group.slice(1)));
  }
  for (const [, line] of html.matchAll(SOURCE_LINE)) {
    for (const [, number] of line.matchAll(SOURCE_NUMBER)) works.add(Number(number));
  }
  return works;
}

function countChapter(html) {
  let sentences = 0;
  let translated = 0;
  for (const tag of html.matchAll(SENTENCE)) {
    sentences += 1;
    if (TRANSLATED.test(sentenceText(html, tag.index + tag[0].length))) translated += 1;
  }
  return { sentences, translated, works: worksIn(html), figures: (html.match(FIGURE_NUMBER) ?? []).length };
}

function countPage(html) {
  const sections = [...html.matchAll(SECTION)];
  const chapters = [];
  sections.forEach((section, index) => {
    if (!CHAPTER_CLASS.test(attribute(section[0], "class") ?? "")) return;
    const end = index + 1 < sections.length ? sections[index + 1].index : html.length;
    chapters.push({
      no: attribute(section[0], "data-ch") ?? "",
      id: section[1],
      label: attribute(section[0], "data-label") ?? section[1],
      ...countChapter(html.slice(section.index, end))
    });
  });
  if (!chapters.length) fail("the page holds no chapter section; is it a stitched craft page?");
  return chapters;
}

function table(slug, chapters) {
  const all = new Set(chapters.flatMap((chapter) => [...chapter.works]));
  const sum = (key) => chapters.reduce((total, chapter) => total + chapter[key], 0);
  const rows = chapters.map((c) => `| ${c.no} | ${c.label} (\`#${c.id}\`) | ${c.sentences} | ${c.translated} | ${c.works.size} | ${c.figures} |`);
  return [
    `Cited sentences, works and numbered figures by chapter in ${slug}'s stitched page.`,
    "",
    "| No. | Chapter | Cited sentences | Of them translated | Works cited | Numbered figures |",
    "|---|---|---|---|---|---|",
    ...rows,
    `| | **The page** | **${sum("sentences")}** | **${sum("translated")}** | **${all.size}** | **${sum("figures")}** |`
  ].join("\n");
}

function main(args) {
  const slug = args.find((arg) => !arg.startsWith("--"));
  if (!slug || args.some((arg) => arg.startsWith("--") && arg !== "--json")) fail(USAGE);
  const chapters = countPage(readPage(slug));
  if (args.includes("--json")) console.log(JSON.stringify(chapters.map((c) => ({ ...c, works: c.works.size })), null, 1));
  else console.log(table(slug, chapters));
}

main(process.argv.slice(2));
