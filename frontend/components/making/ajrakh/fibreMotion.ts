import { FIBRE_MARK_KEYS, FIBRE_MARKS, placedMarks, type PlacedMark } from "@/components/making/ajrakh/fibre";
import type { InnerFrame, InnerMover } from "@/components/making/sceneContract";
import type { MakingInner } from "@/lib/making";

const CLOSED_AT = 0.13;
const OPEN_AT = 0.26;
const ENDS_AT = 0.95;

export type LensPose = { inner: MakingInner | null; at: number; open: number };

const held = (value: number): number => Math.max(0, Math.min(1, value));
const restAct = (inner: MakingInner): number => inner.acts.length - 1;

export function carriesOn(from: MakingInner, to: MakingInner): boolean {
  return from.part === to.part && JSON.stringify(from.acts.at(-1)) === JSON.stringify(to.acts[0]);
}

export function lensPose(from: MakingInner | null, to: MakingInner | null, share: number): LensPose {
  if (share <= 0) return { inner: from, at: from ? restAct(from) : 0, open: from ? 1 : 0 };
  if (from && to && carriesOn(from, to)) return { inner: to, at: held(share / ENDS_AT) * restAct(to), open: 1 };
  if (share < CLOSED_AT || !to) return { inner: from, at: from ? restAct(from) : 0, open: from ? held(1 - share / CLOSED_AT) : 0 };
  const opened = held((share - CLOSED_AT) / (OPEN_AT - CLOSED_AT));
  return { inner: to, at: held((share - OPEN_AT) / (ENDS_AT - OPEN_AT)) * restAct(to), open: opened };
}

function markTransform(placed: PlacedMark): string {
  return `translate(${placed.x}px, ${placed.y}px) scale(${(0.6 + 0.4 * placed.shown).toFixed(2)})`;
}

type Drawn = { node: SVGElement | HTMLElement; transform: string; shown: number };

function heldNodes(root: HTMLElement, attribute: string): Map<string, Drawn> {
  const nodes = Array.from(root.querySelectorAll<SVGElement | HTMLElement>(`[${attribute}]`));
  return new Map(nodes.map((node) => [node.getAttribute(attribute) ?? "", { node, transform: "", shown: -1 }]));
}

function skinColour({ from, to, share }: InnerFrame, part: string): string {
  return `color-mix(in srgb, var(--${to.surface[part].token}) ${Math.round(share * 100)}%, var(--${from.surface[part].token}))`;
}

function showNode(drawn: Drawn | undefined, shown: number): void {
  if (!drawn || drawn.shown === shown) return;
  drawn.node.style.opacity = String(shown);
  drawn.shown = shown;
}

function drawMarks(marks: Map<string, Drawn>, labels: Map<string, Drawn>, placed: readonly PlacedMark[]): void {
  for (const mark of placed) {
    const drawn = marks.get(mark.key);
    if (!drawn) continue;
    const transform = markTransform(mark);
    if (mark.shown > 0 && drawn.transform !== transform) {
      drawn.node.style.transform = transform;
      drawn.transform = transform;
    }
    showNode(drawn, mark.shown);
  }
  const shownOf = new Map(placed.map((mark) => [mark.key, mark.shown]));
  for (const mark of FIBRE_MARK_KEYS) {
    const shown = held(((shownOf.get(`${mark}-${FIBRE_MARKS[mark].labelled}`) ?? 0) - 0.5) * 2);
    showNode(labels.get(mark), shown);
    showNode(labels.get(`${mark}-line`), shown);
  }
}

export function fibreMover(root: HTMLElement): InnerMover {
  const marks = heldNodes(root, "data-mark");
  const labels = heldNodes(root, "data-label");
  const place = root.querySelector("[data-place]");
  return (frame) => {
    const { inner, at, open } = lensPose(frame.from.inner, frame.to.inner, frame.share);
    root.style.opacity = String(open);
    root.style.transform = `scale(${(0.92 + 0.08 * open).toFixed(3)})`;
    if (!inner || open === 0) return;
    root.dataset.large = String(inner.large ?? false);
    root.style.setProperty("--thread", skinColour(frame, inner.part));
    if (place && place.textContent !== inner.place) place.textContent = inner.place;
    drawMarks(marks, labels, placedMarks(inner.acts, at));
  };
}
