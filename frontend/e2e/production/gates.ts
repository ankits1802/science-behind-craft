import { clip } from "./checks";

export const BUSY_PATTERN = "^(?:Loading|Searching|Checking)\\b.{0,60}$";
export const ANSWER_SCOPE = '[data-testid="answer-view"]';

const LISTED_MAX = 6;

function listed(items: readonly string[]): string {
  return items.length > LISTED_MAX ? `${items.slice(0, LISTED_MAX).join(", ")} and ${items.length - LISTED_MAX} more` : items.join(", ");
}

export function busyProblems(texts: readonly string[]): string[] {
  return texts.length > 0 ? [clip(`${listed(texts.map((text) => `"${text}"`))} is still on screen once the page settled`)] : [];
}
