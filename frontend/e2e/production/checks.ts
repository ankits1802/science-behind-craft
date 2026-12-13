export const NO_LAYER_LABEL = "Craft places";
export const CITED_CONTENT = [
  "[data-level]",
  "[data-src]",
  '[data-testid="answer-sentence"]',
  '[data-testid="source-passage"]',
  '[id^="source-"]',
  "blockquote"
].join(", ");

const TEXT_LIMIT = 200;
const CONTEXT_CHARS = 30;

export const GAP_COPY_PATTERNS: readonly RegExp[] = [
  /\bcoming soon\b/gi,
  /\bnot (?:yet )?available\b/gi,
  /\b(?:isn['’]t|aren['’]t|wasn['’]t) (?:yet )?available\b/gi,
  /\bnot (?:yet )?built\b/gi,
  /\b(?:isn['’]t|hasn['’]t been|wasn['’]t) built\b/gi,
  /\bnot (?:yet )?implemented\b/gi,
  /\bnot (?:yet )?supported\b/gi,
  /\bunder construction\b/gi,
  /\bwork in progress\b/gi,
  /\bnot (?:yet )?(?:wired|hooked) up\b/gi,
  /\bstay tuned\b/gi,
  /\bin a (?:future|later) (?:release|version|phase|update)\b/gi,
  /\bnot enough (?:cited )?evidence\b/gi,
  /\bnot (?:yet )?curated\b/gi,
  /\byet to be (?:added|built|curated|researched|written)\b/gi,
  /\bnothing (?:here|to show) yet\b/gi
];

export const ABORTED_REQUESTS: readonly string[] = ["net::ERR_ABORTED", "Load request cancelled", "NS_BINDING_ABORTED"];

export function abortedRequest(failure: string): boolean {
  return ABORTED_REQUESTS.includes(failure);
}

export const WEBKIT_LOAD_FAILED = "TypeError: Load failed";
const WEBKIT_LEFT_FETCH = / due to access control checks\.?\s*$/;
const WEBKIT_UNKNOWN_WEBRTC = "Unrecognized Content-Security-Policy directive 'webrtc'";

export function webkitLeavingNoise(text: string, origin: string): boolean {
  const said = text.trim();
  if (said === WEBKIT_LOAD_FAILED || said.startsWith(WEBKIT_UNKNOWN_WEBRTC)) return true;
  return WEBKIT_LEFT_FETCH.test(said) && said.includes(`${new URL(origin).host}/`);
}

export function clip(text: string, limit = TEXT_LIMIT): string {
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length > limit ? `${flat.slice(0, limit - 1)}…` : flat;
}

const ANSI_STYLE = new RegExp(`${String.fromCharCode(27)}\\[[0-9;]*m`, "g");
const ERROR_DETAIL = /^Error:\s/;

export function errorHeadline(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  const lines = message
    .replace(ANSI_STYLE, "")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
  const head = lines[0] ?? "";
  const detail = lines.slice(1).find((line) => ERROR_DETAIL.test(line));
  return clip(detail ? `${head} ${detail}` : head);
}

export function gapCopyFindings(text: string): string[] {
  const found = new Set<string>();
  for (const pattern of GAP_COPY_PATTERNS) {
    for (const match of text.matchAll(pattern)) {
      const before = text.slice(Math.max(0, match.index - CONTEXT_CHARS), match.index);
      const after = text.slice(match.index + match[0].length, match.index + match[0].length + CONTEXT_CHARS);
      const head = match.index > CONTEXT_CHARS ? before.replace(/^\S*\s?/, "") : before;
      const tail = match.index + match[0].length + CONTEXT_CHARS < text.length ? after.replace(/\s?\S*$/, "") : after;
      found.add(clip(`${head}${match[0]}${tail}`));
    }
  }
  return [...found];
}
