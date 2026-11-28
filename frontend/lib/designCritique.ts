import { integer, list, object, optional, text, type Shape } from "@/lib/shape";

export type DesignNote = { chapter: string; where: string; problem: string; fix: string };
export type DrawingNote = { width: number; label: string; problem: string; answer: string };
export type DesignCritique = { verdict: string; notes: DesignNote[]; drawing?: DrawingNote[] };

export const designNoteShape: Shape<DesignNote> = object<DesignNote>({ chapter: text, where: text, problem: text, fix: text });
export const drawingNoteShape: Shape<DrawingNote> = object<DrawingNote>({ width: integer, label: text, problem: text, answer: text });
export const designCritiqueShape: Shape<DesignCritique> = object<DesignCritique>({ verdict: text, notes: list(designNoteShape), drawing: optional(list(drawingNoteShape)) });

export const CRITIQUE_TITLE = "The agent's design critique";
export const CRITIQUE_LEAD = "What the proposer's AI judged in the pictures of its last preview, chapter by chapter. Its own feedback, never a check.";
export const NO_NOTES = "It read every chapter and would change nothing.";
export const DRAWING_ONLY = "No notes on the pictures; the drawing faults it answered follow.";
export const DRAWING_TITLE = "Drawing faults and the proposer's answers";
export const DRAWING_LEAD = "What the drawing checks named in its last preview, part by part, with the proposer's answer to each. A fault never refused the page; judge the answer.";

const WHOLE_PAGE = "page";

export function chapterLabel(chapter: string): string {
  const words = chapter.replace(/[_-]+/g, " ").trim();
  return words ? words.charAt(0).toUpperCase() + words.slice(1) : chapter;
}

export function noteHeading(note: DesignNote): string {
  return `${chapterLabel(note.chapter)}: ${note.where}`;
}

export function drawingHeading(note: DrawingNote): string {
  const part = note.label === WHOLE_PAGE ? "The page" : note.label;
  return `${part} at ${note.width} px`;
}

export function notesLine(critique: DesignCritique): string {
  const count = critique.notes.length;
  if (count === 0) return critique.drawing?.length ? DRAWING_ONLY : NO_NOTES;
  return count === 1 ? "1 note, in reading order." : `${count} notes, in reading order.`;
}
