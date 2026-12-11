import { expect, test } from "@playwright/test";

import { GATE_LABELS, gateReportShape } from "../lib/ownProposalsContract";
import { isDefault, modeHint } from "../lib/reviewSwitchContract";
import { gateLine } from "../lib/reviewQueueView";
import { parseShape, ShapeError } from "../lib/shape";
import { SUPPORT_GATE_SETTING, SUPPORT_MODE_LABELS, supportGateViewShape } from "../lib/supportGateContract";

const SERVER_VIEW = {
  current: { research: "HOLD", contribution: "OFF", agent: "OFF" },
  defaults: { research: "OFF", contribution: "OFF", agent: "OFF" }
};

test("the server's view of the SUPPORT check is read with every origin off by default", () => {
  const view = parseShape(supportGateViewShape, SERVER_VIEW);
  expect(view.defaults).toEqual({ research: "OFF", contribution: "OFF", agent: "OFF" });
  expect(view.current.research).toBe("HOLD");
  expect(isDefault(view)).toBe(false);
  expect(isDefault({ ...view, current: { ...view.defaults } })).toBe(true);
});

test("a SUPPORT mode the client does not know is refused rather than shown", () => {
  const odd = { ...SERVER_VIEW, current: { ...SERVER_VIEW.current, agent: "AUTO" } };
  expect(() => parseShape(supportGateViewShape, odd)).toThrow(ShapeError);
});

test("each SUPPORT mode is named in words and its default hinted", () => {
  const view = parseShape(supportGateViewShape, SERVER_VIEW);
  expect(SUPPORT_MODE_LABELS).toEqual({ OFF: "Off", HOLD: "Hold for review", REFUSE: "Refuse" });
  expect(modeHint(view, "agent", SUPPORT_GATE_SETTING.labels)).toBe("Default: off");
  expect(SUPPORT_GATE_SETTING.modes).toEqual(["OFF", "HOLD", "REFUSE"]);
});

test("a SUPPORT gate report is read and named on the proposer's and the reviewer's screens", () => {
  const report = parseShape(gateReportShape, { gate: "SUPPORT", passed: false, reasons: ["1 of its 2 claims are not stated by its quotes"] });
  expect(GATE_LABELS[report.gate]).toBe("Every claim stated by its quotes");
  expect(gateLine({ gate: "SUPPORT", passed: false, reasons: [], model: null, related: [] })).toBe("Every claim it makes is stated by its quotes: refused");
});
