import { expect, test } from "@playwright/test";

import { PHONE_PAGES, phoneMeasure, phoneRecord, reportBudget, warningCommand, type BudgetOutlet, type PhoneNumbers } from "./phoneBudget";
import { rawLoad, sent } from "./phoneLoadFixture";

const PAGE = "/crafts/Kutch-Ajrakh";

const RECORDED: PhoneNumbers = { scriptBytes: 244 * 1024, styleBytes: 70 * 1024, firstScreenImageBytes: 120 * 1024, lcpMs: 2900, blockingMs: 420, cls: 0.01, readingShift: 0.02 };

const HEAVY_SCRIPTS =
  "/crafts/Kutch-Ajrakh sends JavaScript of 884.0 KB, over its budget of 268.4 KB (recorded 244.0 KB); the largest scripts are /_next/static/chunks/3dmol.js 640.0 KB, /_next/static/chunks/a.js 200.0 KB, /monographs/kit/monograph.js 44.0 KB";

function collected(): { outlet: BudgetOutlet; warned: string[]; summaries: string[] } {
  const warned: string[] = [];
  const summaries: string[] = [];
  const outlet: BudgetOutlet = {
    warn: (command) => {
      warned.push(command);
    },
    summarise: (markdown) => {
      summaries.push(markdown);
    }
  };
  return { outlet, warned, summaries };
}

test("a page past its budget is warned of in the run, naming what grew, and the measure does not fail", () => {
  const run = collected();
  const heavy = phoneMeasure(rawLoad([sent("/_next/static/chunks/3dmol.js", "Script", 640)]));
  expect(() => reportBudget(PAGE, heavy, RECORDED, run.outlet)).not.toThrow();
  expect(run.warned).toEqual([`::warning title=Phone budget::${HEAVY_SCRIPTS}`]);
  expect(run.summaries).toHaveLength(1);
  expect(run.summaries[0]).toContain("### Phone budget: /crafts/Kutch-Ajrakh\n\n/crafts/Kutch-Ajrakh is past its recorded budget. This is a warning and the check passes.");
  expect(run.summaries[0]).toContain(`\n${HEAVY_SCRIPTS}\n\`\`\`\n`);
});

test("a page within its budget is warned of by nothing, and its summary says so with its numbers", () => {
  const run = collected();
  expect(reportBudget(PAGE, phoneMeasure(rawLoad()), RECORDED, run.outlet)).toEqual([]);
  expect(run.warned).toEqual([]);
  expect(run.summaries).toHaveLength(1);
  expect(run.summaries[0]).toContain("/crafts/Kutch-Ajrakh is within its recorded budget.");
  expect(run.summaries[0]).toContain("/crafts/Kutch-Ajrakh on a slowed phone at 360: JavaScript 244.0 KB; CSS 70.0 KB;");
});

test("a warning keeps a percent sign and a line break as GitHub reads its message", () => {
  expect(warningCommand("50% of /_next/image?url=%2Fhero.jpg\nnext")).toBe("::warning title=Phone budget::50%25 of /_next/image?url=%252Fhero.jpg%0Anext");
  const run = collected();
  reportBudget(PAGE, { ...phoneMeasure(rawLoad()), lcpMs: 4400 }, RECORDED, run.outlet);
  expect(run.warned).toEqual([
    "::warning title=Phone budget::/crafts/Kutch-Ajrakh paints its largest element at 4400 ms, over its budget of 4350 ms (recorded 2900 ms); the largest element is img (/_next/image?url=%252Fhero.jpg&w=960&q=80)"
  ]);
});

test("the recorded budget reads as its shape and budgets exactly the pages the phone spec measures", () => {
  const record = phoneRecord();
  expect(record.schemaVersion).toBe(1);
  expect(Object.keys(record.pages).sort()).toEqual([...PHONE_PAGES].sort());
  expect(record.run).toBeGreaterThan(0);
  expect(() => phoneRecord('{"schemaVersion": 1, "recordedAt": "x", "run": 1, "pages": {"/a": {"scriptBytes": -1}}}')).toThrow();
});
