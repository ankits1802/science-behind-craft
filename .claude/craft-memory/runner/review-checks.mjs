import { blankColumns, fadingStrokes, smallLabels, smallOnTouch, smallTargets, toldTwice } from "./review-check-findings.mjs";
import { pageColumns } from "./review-column-measure.mjs";
import { REFERENCE_VARIANT, WEIGHT_VARIANT } from "./review-gates.mjs";
import { chapterBox } from "./review-measure.mjs";
import { pageFacts, pageLabels, pageRegions, pageTargets } from "./review-region-measure.mjs";
import { shotAt } from "./review-shots.mjs";
import { pageStrokes } from "./review-stroke-measure.mjs";

const DARK_VARIANT = "360-dark-reduced";
const BLANK_RUN_PX = 200;
const BLANK_WIDTH_PX = 200;
const LABEL_MIN_PX = 12;
const TARGET_MIN_PX = 44;
const STROKE_THIN_PX = 2;
const STROKE_MIN_CONTRAST = 3;
const STROKE_SAMPLES = 5;
const STROKE_FADING_SHARE = 0.4;
const TOLD_EXEMPT = ["reading", "sources"];
const CHECK_LISTED = 100;
const MARK = { region: "data-review-region", kind: "data-review-kind", chapter: "data-review-chapter" };
const CHAPTER = "section.kv-ch";
const CITATION = "button.kcite";
const REGIONS = { mark: MARK, chapter: CHAPTER, opener: ".kv-open, .spread", controls: '[role="toolbar"], [role="tablist"], [role="radiogroup"]' };
const COLLECTORS = {
  columns: [pageColumns, { mark: MARK, excluded: ["#sources", ".kv-credits"], spread: ".spread", shortest: BLANK_RUN_PX }],
  labels: [pageLabels, { mark: MARK, below: LABEL_MIN_PX + 1, citation: CITATION }],
  targets: [pageTargets, { mark: MARK, targets: 'button, [role="button"], [role="radio"], [role="tab"], input[type="range"], a[href]', citation: CITATION }],
  strokes: [pageStrokes, { mark: MARK, thinner: STROKE_THIN_PX, samples: STROKE_SAMPLES, shapes: "path, line, polyline, polygon, rect, circle, ellipse", unpainted: "defs, marker, pattern, clipPath, clippath, mask, symbol" }],
  facts: [pageFacts, { mark: MARK, chapter: CHAPTER, sentence: "span.s[data-src]" }]
};
const MEASURED_AT = {
  [REFERENCE_VARIANT]: ["columns", "facts"],
  [WEIGHT_VARIANT]: ["labels", "targets", "strokes"],
  [DARK_VARIANT]: ["strokes"]
};
export const CHECK_VARIANTS = Object.keys(MEASURED_AT);

function nextFrames() {
  return new Promise((drawn) => requestAnimationFrame(() => requestAnimationFrame(drawn)));
}

async function measuredOnTouch(page, collector) {
  const session = await page.context().newCDPSession(page);
  try {
    await session.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 1 });
    await page.evaluate(nextFrames);
    return await page.evaluate(collector[0], collector[1]);
  } finally {
    await session.send("Emulation.setTouchEmulationEnabled", { enabled: false });
    await page.evaluate(nextFrames);
    await session.detach();
  }
}

async function chapterBoxes(page, chapters) {
  const boxes = [];
  for (const chapter of chapters) {
    const box = await page.evaluate(chapterBox, chapter.id);
    boxes.push(box === null ? null : { id: chapter.id, ...box });
  }
  return boxes;
}

export async function measureChecks(page, variantKey, chapters) {
  const wanted = MEASURED_AT[variantKey];
  if (wanted === undefined) return null;
  try {
    await page.evaluate(pageRegions, REGIONS);
    const measures = { chapters: await chapterBoxes(page, chapters) };
    for (const name of wanted) measures[name] = await page.evaluate(COLLECTORS[name][0], COLLECTORS[name][1]);
    if (wanted.includes("targets")) measures.touch = await measuredOnTouch(page, COLLECTORS.targets).then((targets) => ({ targets }), (error) => ({ targets: null, failed: error.message.split("\n")[0] }));
    return measures;
  } catch (error) {
    return { failed: `the checks could not be measured at ${variantKey}: ${error.message.split("\n")[0]}` };
  }
}

function located(boxes, variant) {
  return (finding) => ({ ...finding, variant, ...shotAt(finding.top ?? finding.y, boxes) });
}

function check(measures, variant, limits, find, tally = () => ({})) {
  const unmeasured = (reason) => ({ measured: false, reason, variant, ...limits, count: null, ...tally(null), findings: [] });
  if (measures === null) return unmeasured(`the ${variant} render was not measured`);
  if (measures.failed !== undefined) return unmeasured(measures.failed);
  const findings = find(measures, located(measures.chapters, variant));
  return { measured: true, variant, ...limits, count: findings.length, ...tally(findings), findings: findings.slice(0, CHECK_LISTED) };
}

function stillSmallOnTouch(findings) {
  return { smallOnTouch: findings === null ? null : smallOnTouch(findings, TARGET_MIN_PX) };
}

function fadesInDark(findings) {
  return { fadesInDark: findings === null ? null : findings.filter((finding) => finding.fadesInDark).length };
}

function measuresAt(renders, key) {
  return renders.find((render) => render.variant === key)?.checks ?? null;
}

export function checked(renders, strict) {
  const wide = measuresAt(renders, REFERENCE_VARIANT);
  const phone = measuresAt(renders, WEIGHT_VARIANT);
  const dark = measuresAt(renders, DARK_VARIANT);
  const usableLight = phone !== null && phone.failed === undefined ? phone.strokes : null;
  const checks = {
    blankColumns: check(wide, REFERENCE_VARIANT, { runPx: BLANK_RUN_PX, widthPx: BLANK_WIDTH_PX }, (measures, locate) => blankColumns(measures.columns, BLANK_RUN_PX, BLANK_WIDTH_PX).map(locate)),
    smallLabels: check(phone, WEIGHT_VARIANT, { minimumPx: LABEL_MIN_PX }, (measures, locate) => smallLabels(measures.labels, LABEL_MIN_PX).map(locate)),
    smallTargets: check(phone, WEIGHT_VARIANT, { minimumPx: TARGET_MIN_PX, touchFailed: phone?.touch?.failed ?? null }, (measures, locate) => smallTargets(measures.targets, TARGET_MIN_PX, measures.touch?.targets ?? null).map(locate), stillSmallOnTouch),
    darkStrokes: check(dark, DARK_VARIANT, { comparedWith: WEIGHT_VARIANT, thinnerThanPx: STROKE_THIN_PX, minimumContrast: STROKE_MIN_CONTRAST }, (measures, locate) => fadingStrokes(measures.strokes, usableLight, STROKE_MIN_CONTRAST, STROKE_FADING_SHARE).map(locate), fadesInDark),
    toldTwice: check(wide, REFERENCE_VARIANT, { exempt: TOLD_EXEMPT }, (measures, locate) => toldTwice(measures.facts, TOLD_EXEMPT).map((finding) => ({ ...finding, places: finding.places.map(locate) })))
  };
  return { advisory: !strict, passed: Object.values(checks).every((one) => one.measured && one.count === 0), ...checks };
}

const SHOWN_PER_CHECK = 3;
const DESCRIBED = {
  blankColumns: [`one-sided blanks of ${BLANK_RUN_PX} px or more at 1440`, (found) => `${found.region}: column ${found.column} of ${found.columns} ${found.edge === "end" ? "ends" : "starts"} ${found.run} px ${found.edge === "end" ? "early" : "late"}`],
  smallLabels: [`labels under ${LABEL_MIN_PX} px at 360`, (found) => `${found.region}: ${found.size} px "${found.sample}" (${found.texts})`],
  smallTargets: [`tap targets under ${TARGET_MIN_PX} px at 360`, (found) => `${found.region}: ${found.element} ${found.width} x ${found.height} px${found.touch === null ? "" : `, ${found.touch.width} x ${found.touch.height} on touch`} (${found.controls})`],
  darkStrokes: [`strokes under ${STROKE_THIN_PX} px and ${STROKE_MIN_CONTRAST}:1 in 360 dark`, (found) => `${found.region}: ${found.element} at ${found.contrast}:1${found.light === null ? "" : `, ${found.light}:1 in light`} (${found.elements})`],
  toldTwice: ["facts told in more than one chapter", (found) => `${found.fact} in ${found.chapters.join(", ")}`]
};

function where(found) {
  const place = found.places?.[0] ?? found;
  return place.shot ? ` [${place.shot} y ${place.shotY}]` : "";
}

export function checkLines(checks) {
  const head = `Checks (${checks.advisory ? "advisory; --strict-checks makes them gates" : "strict"}): ${checks.passed ? "none found" : "see below"}`;
  const lines = Object.entries(DESCRIBED).flatMap(([name, [title, describe]]) => {
    const one = checks[name];
    if (!one.measured) return [`  ${title}: not measured, ${one.reason}`];
    const extra = { darkStrokes: `, ${one.fadesInDark} of them only in dark`, smallTargets: `, ${one.smallOnTouch} of them still small on touch` }[name] ?? "";
    return [`  ${title}: ${one.count}${extra}`, ...one.findings.slice(0, SHOWN_PER_CHECK).map((found) => `    ${describe(found)}${where(found)}`)];
  });
  return [head, ...lines];
}
