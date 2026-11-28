import { expect, test } from "@playwright/test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { CITED_ITEMS_SHOWN, CitedList, shownRefs } from "@/components/monograph/CitedList";
import type { MonographUnit } from "@/lib/monographDocument";

function listed(count: number): { refs: string[]; units: Record<string, MonographUnit> } {
  const refs = Array.from({ length: count }, (_, at) => `fact-process-${at + 1}`);
  const units = Object.fromEntries(
    refs.map((ref, at) => [ref, { chapter: "process", tag: "li", field: "PROCESS", nodes: [`Fact number ${at + 1}.`], claimIds: [`claim-${at + 1}`] }])
  );
  return { refs, units };
}

function drawn(count: number): string {
  const { refs, units } = listed(count);
  return renderToStaticMarkup(createElement(CitedList, { units, sources: {}, refs }));
}

test("a field's thirty facts show twelve at rest and a button that shows all thirty", () => {
  const html = drawn(30);
  expect(html.match(/<li/g)?.length).toBe(CITED_ITEMS_SHOWN);
  expect(html).toContain("Fact number 12.");
  expect(html).not.toContain("Fact number 13.");
  expect(html).toContain('aria-expanded="false"');
  expect(html).toContain("Show all 30");
});

test("opened, the list holds every fact the field has", () => {
  const { refs } = listed(30);
  expect(shownRefs(refs, true)).toEqual(refs);
  expect(shownRefs(refs, false)).toEqual(refs.slice(0, 12));
});

test("a list of twelve or fewer shows every fact and no button", () => {
  const html = drawn(CITED_ITEMS_SHOWN);
  expect(html.match(/<li/g)?.length).toBe(CITED_ITEMS_SHOWN);
  expect(html).not.toContain("Show all");
});
