export const AXE_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
export const FAILING_IMPACTS = ["critical", "serious"];
export const WEIGHT_BUDGET_BYTES = 3_000_000;
export const REFERENCE_VARIANT = "1440-light-reduced";
export const WEIGHT_VARIANT = "360-light-reduced";
export const VERDICT_PASS = "Verdict: PASS";
export const VERDICT_FAIL = "Verdict: FAIL";
const LISTED = 40;
const UNMEASURED = { cited: 0, sentences: 0, uncited: 0, sources: 0, unresolved: ["the page was not measured"] };

function at(renders, key) {
  return renders.find((render) => render.variant === key) ?? null;
}

function grouped(renders, entriesOf, keyOf) {
  const found = new Map();
  for (const render of renders) {
    for (const entry of entriesOf(render)) {
      const seen = found.get(keyOf(entry)) ?? { ...entry, variants: [] };
      seen.variants.push(render.variant);
      found.set(keyOf(entry), seen);
    }
  }
  return [...found.values()];
}

export function figuresGate(page, ajrakh) {
  const shown = at(page, REFERENCE_VARIANT)?.figures ?? 0;
  const bar = ajrakh.length === 0 ? null : (at(ajrakh, REFERENCE_VARIANT)?.figures ?? 0);
  return { pass: shown > 0 && shown >= (bar ?? 0), page: shown, ajrakh: bar, variant: REFERENCE_VARIANT };
}

export function citationsGate(page) {
  const counted = at(page, REFERENCE_VARIANT)?.citations ?? UNMEASURED;
  const pass = counted.cited > 0 && counted.uncited === 0 && counted.unresolved.length === 0;
  return { pass, ...counted, unresolved: counted.unresolved.slice(0, LISTED), unresolvedCount: counted.unresolved.length };
}

export function consoleGate(page) {
  const errors = grouped(page, (render) => render.errors.map((message) => ({ message })), (entry) => entry.message);
  return { pass: errors.length === 0, count: errors.length, errors: errors.slice(0, LISTED) };
}

export function overflowGate(page) {
  const overflowing = page.filter((render) => render.overflow !== null).map((render) => ({ variant: render.variant, ...render.overflow }));
  return { pass: overflowing.length === 0, overflowing: overflowing.slice(0, LISTED) };
}

export function accessibilityGate(page) {
  const audited = page.filter((render) => render.axe !== null);
  const violations = grouped(audited, (render) => render.axe, (entry) => entry.id);
  const failing = violations.filter((violation) => FAILING_IMPACTS.includes(violation.impact ?? ""));
  const other = violations.filter((violation) => !FAILING_IMPACTS.includes(violation.impact ?? "")).map((violation) => `${violation.id} (${violation.impact})`);
  return { pass: audited.length > 0 && failing.length === 0, audited: audited.map((render) => render.variant), failing: failing.slice(0, LISTED), other };
}

export function weightGate(page, ajrakh) {
  const weighed = at(page, WEIGHT_VARIANT)?.bytes ?? null;
  const pass = weighed !== null && weighed.firstLoad <= WEIGHT_BUDGET_BYTES;
  return { pass, firstLoad: weighed?.firstLoad ?? null, afterScrolling: weighed?.full ?? null, budget: WEIGHT_BUDGET_BYTES, ajrakh: at(ajrakh, WEIGHT_VARIANT)?.bytes?.firstLoad ?? null, variant: WEIGHT_VARIANT };
}

export function judged(page, ajrakh) {
  const gates = {
    figures: figuresGate(page, ajrakh),
    citations: citationsGate(page),
    console: consoleGate(page),
    overflow: overflowGate(page),
    accessibility: accessibilityGate(page),
    weight: weightGate(page, ajrakh)
  };
  return { gates, passed: Object.values(gates).every((gate) => gate.pass) };
}

function plain(line) {
  return line.replace(/[*_`]/g, "").trim();
}

export function verdictOf(text, digest) {
  if (text === null) return { pass: false, reason: "review.md is missing" };
  const lines = text.split(/\r?\n/).map(plain);
  if (lines.includes(VERDICT_FAIL) || !lines.includes(VERDICT_PASS)) return { pass: false, reason: `review.md does not say ${VERDICT_PASS}` };
  if (!lines.includes(`Page: ${digest}`)) return { pass: false, reason: `review.md does not name this page: review it and write Page: ${digest}` };
  return { pass: true, reason: `review.md says PASS for page ${digest}` };
}
