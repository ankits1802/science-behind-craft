import { expect, test } from "@playwright/test";

import { PageVisit } from "./parity/parityVisit";
import { answered, answersScript, DEBUGGER_CALL_MS, PageStalled, PAUSE_WAIT_MS, STALL_ANSWER_MS, stopScript, stuckStack, watchScript, within } from "./production/stuckPage";

const ANSWER_MS = 2_000;
const SPIN_AFTER_MS = 100;
const SPIN = `setTimeout(function spinForever() { for (;;) {} }, ${SPIN_AFTER_MS})`;
const STEP_BOUND_MS = 1_000;

test.use({ trace: "off" });

test("a bounded call gives up on a promise that never settles and on one that fails", async () => {
  const never = new Promise<string>(() => undefined);
  expect(await within(never, 50)).toBeNull();
  expect(await within(Promise.reject(new Error("closed")), 50)).toBeNull();
  expect(await within(Promise.resolve("answered"), 50)).toBe("answered");
  expect(PAUSE_WAIT_MS + DEBUGGER_CALL_MS * 8 + ANSWER_MS * 3).toBeLessThan(test.info().timeout);
});

test("a step that never answers is named as stalled within its bound, and one that answers or fails passes through as it was", async () => {
  const stalled = await answered(new Promise<string>(() => undefined), 50, "/crafts/Bagru-Hand-Block-Print: open").catch((error: unknown) => error);
  expect(stalled).toBeInstanceOf(PageStalled);
  expect((stalled as Error).message).toBe("/crafts/Bagru-Hand-Block-Print: open did not finish within 0.05 s");
  expect(await answered(Promise.resolve("answered"), 50, "read")).toBe("answered");
  const failed = await answered(Promise.reject(new Error("closed")), 50, "read").catch((error: unknown) => error);
  expect(failed).not.toBeInstanceOf(PageStalled);
  expect((failed as Error).message).toBe("closed");
});

test("a page whose script never yields is caught, its stack names the function that spins, and the spin is stopped", async ({ page }) => {
  await page.setContent("<p>Waiting</p>");
  const watcher = await watchScript(page);
  expect(await answersScript(page, ANSWER_MS)).toBe(true);
  await page.evaluate(SPIN);
  await new Promise((resolve) => setTimeout(resolve, SPIN_AFTER_MS + 300));
  expect(await answersScript(page, ANSWER_MS)).toBe(false);
  const stack = await stuckStack(watcher);
  expect(stack[0]).toContain("stuck in spinForever");
  expect(await stopScript(watcher)).toBe(true);
  expect(await answersScript(page, ANSWER_MS)).toBe(true);
  await page.close({ runBeforeUnload: false });
});

test("a visit's step on a page whose script never yields fails within its bound, naming the page, the step and the function its script is stuck in", async ({ page }) => {
  await page.setContent("<p>Waiting</p>");
  const visit = await PageVisit.of(page, "/crafts/Spin");
  const watcher = await watchScript(page);
  expect(await visit.step("read", () => page.evaluate(() => 2 + 2), STEP_BOUND_MS)).toBe(4);
  const refused = await visit.step("read", () => Promise.reject(new Error("closed")), STEP_BOUND_MS).catch((error: unknown) => error);
  expect(refused).not.toBeInstanceOf(PageStalled);
  await page.evaluate(SPIN);
  await new Promise((resolve) => setTimeout(resolve, SPIN_AFTER_MS + 300));
  const stalled = await visit.step("scroll to 0 px", () => page.evaluate(() => window.scrollY), STEP_BOUND_MS).catch((error: unknown) => error);
  expect(stalled).toBeInstanceOf(PageStalled);
  const told = (stalled as Error).message;
  expect(told).toContain("/crafts/Spin: scroll to 0 px did not finish within 1 s");
  expect(told).toContain("/crafts/Spin stopped running script");
  expect(told).toContain("stuck in spinForever");
  expect(await stopScript(watcher)).toBe(true);
  expect(STEP_BOUND_MS + STALL_ANSWER_MS + PAUSE_WAIT_MS + DEBUGGER_CALL_MS * 8).toBeLessThan(test.info().timeout);
  await page.close({ runBeforeUnload: false });
});
