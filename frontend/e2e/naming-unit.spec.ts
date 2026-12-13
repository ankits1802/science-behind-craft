import { readFileSync } from "node:fs";
import { join } from "node:path";

import { expect, test } from "@playwright/test";

import { fileName } from "@/lib/naming";

type Row = { startedAt: string; subject: string; what: string; ext: string; sequence?: string; fileName: string };

const ROWS = (JSON.parse(readFileSync(join(__dirname, "..", "..", "shared", "naming-golden.json"), "utf8")) as { evalRunFiles: Row[] }).evalRunFiles;

test("the web's file names follow the shared naming golden's rows", () => {
  expect(ROWS.length).toBeGreaterThan(0);
  for (const row of ROWS) {
    expect(fileName({ entity: "Eval-Run", what: row.what, ext: row.ext, date: row.startedAt, time: true, subject: row.subject, sequence: row.sequence }), row.fileName).toBe(row.fileName);
  }
});
