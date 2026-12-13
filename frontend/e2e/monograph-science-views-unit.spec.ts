import { readFileSync } from "node:fs";
import { join } from "node:path";

import { expect, test } from "@playwright/test";
import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { VIEWS } from "../components/monograph/kinds/science";
import { NestedComponents } from "../components/monograph/NestedComponents";
import { SCIENCE_KINDS, SPEC_SHAPES_SCIENCE, type ScienceKind } from "../lib/componentSpecsScience";
import { svgNodeShape } from "../lib/componentSpecsScienceParts";
import type { MonographComponent, MonographContent } from "../lib/monographDocument";
import { parseShape, ShapeError } from "../lib/shape";
import { AJRAKH_DIR, fragmentFile, subtrees, tokenize, type Open, type Token } from "./monographMarkup";

const content = JSON.parse(readFileSync(join(AJRAKH_DIR, "content.json"), "utf8")) as MonographContent;
const byLabel = new Map(content.components.map((component) => [component.label, component]));

function view(label: string): ReactNode {
  const component = byLabel.get(label) as MonographComponent;
  const spec = JSON.parse(readFileSync(join(AJRAKH_DIR, "specs", `${label.replaceAll("/", "__")}.json`), "utf8"));
  return createElement(VIEWS[component.kind]!, { component, spec, unitRefs: [], renderUnit: (ref: string) => createElement("kv-slot", { unit: ref }), renderComponent: (label: string) => createElement("kv-component", { label }) });
}

const placeholder = (label: string) => createElement("kv-component", { label });

function drawn(label: string, nested: (label: string) => ReactNode = placeholder): Token[] {
  return tokenize(renderToStaticMarkup(createElement(NestedComponents.Provider, { value: nested }, view(label))));
}

function all(tokens: Token[], tag: string, name?: string): Open[] {
  return tokens.filter((token): token is Open => token.kind === "open" && token.tag === tag && (!name || (token.attrs.class ?? "").split(" ").includes(name)));
}

function texts(tokens: Token[], tag: string, name?: string): string[] {
  return subtrees(tokens, (open) => open.tag === tag && (!name || (open.attrs.class ?? "").split(" ").includes(name))).map(([from, to]) =>
    tokens.slice(from, to).map((token) => (token.kind === "text" ? token.text : "")).join("")
  );
}

const NUMBERED = /^\d+ /;
const STEPPED = ["kutch-ajrakh/chemistry/red-alum-madder-player", "kutch-ajrakh/chemistry/iron-tannin-black-player", "kutch-ajrakh/chemistry/white-resist-player", "shared/chemistry/indigo-reduction-player", "kutch-ajrakh/process/cloth-after-each-stage"];

function namedButtons(tokens: Token[]): { name: string; shown: string[] }[] {
  return subtrees(tokens, (open) => open.tag === "button" && NUMBERED.test(open.attrs["aria-label"] ?? "")).map(([from, to]) => ({
    name: (tokens[from] as Open).attrs["aria-label"] ?? "",
    shown: tokens.slice(from, to).flatMap((token) => (token.kind === "text" ? token.text.split(/\s+/) : [])).filter(Boolean)
  }));
}

test("each step and stage button is named by the words it shows, in the native view and the approved fragment alike", () => {
  for (const label of STEPPED) {
    const native = namedButtons(drawn(label));
    const approved = namedButtons(tokenize(readFileSync(fragmentFile(label), "utf8")));
    expect(native.length, label).toBeGreaterThan(0);
    expect(native, label).toEqual(approved);
    for (const button of native) expect(button.name.split(" "), label).toEqual(button.shown);
  }
});

test("a choice toggle drawn on its own is open, on its first option, with its switch off", () => {
  const red = drawn("kutch-ajrakh/chemistry/what-if-red-dye");
  expect("hidden" in all(red, "div", "lab-panel")[0].attrs).toBe(false);
  expect(all(red, "button").filter((button) => "data-v" in button.attrs).map((button) => button.attrs["aria-pressed"])).toEqual(["true", "false"]);
  expect(all(red, "div").filter((result) => "data-res" in result.attrs).map((result) => "hidden" in result.attrs)).toEqual([false, true]);
  expect(all(red, "button", "switch")[0].attrs).toMatchObject({ role: "switch", "aria-checked": "false", "aria-labelledby": "sw-pa", "data-pa-sw": "" });
  expect(texts(red, "button", "btn")).toEqual(["Another day of tapano"]);
});

test("the client knows the same science kinds as the backend, and draws each of them", () => {
  const registry = readFileSync(join(__dirname, "..", "..", "backend", "app", "research", "component_specs_science.py"), "utf8");
  const backend = [...registry.matchAll(/^\s+"([a-z0-9_]+)": [A-Z]\w+Spec,$/gm)].map((found) => found[1]);
  expect([...SCIENCE_KINDS]).toEqual(backend);
  expect(Object.keys(VIEWS).sort()).toEqual([...SCIENCE_KINDS]);
});

test("every Ajrakh spec file of a science kind passes the client's shape for its kind", () => {
  const science = content.components.filter((component) => (SCIENCE_KINDS as readonly string[]).includes(component.kind));
  expect(science).toHaveLength(21);
  for (const component of science) {
    const spec = JSON.parse(readFileSync(join(AJRAKH_DIR, "specs", `${component.label.replaceAll("/", "__")}.json`), "utf8"));
    expect(() => parseShape(SPEC_SHAPES_SCIENCE[component.kind as ScienceKind], spec), component.label).not.toThrow();
  }
});

test("a drawing in a spec refuses handlers, script links, foreign references and untokened paint", () => {
  for (const attrs of [{ onclick: "go()" }, { href: "javascript:go()" }, { fill: "url(https://example.org/a.svg#x)" }, { fill: "#5f01d1" }, { fill: "var(--brand-purple)" }]) {
    expect(() => parseShape(svgNodeShape, { tag: "rect", attrs })).toThrow(ShapeError);
  }
  expect(parseShape(svgNodeShape, { tag: "rect", attrs: { fill: "color-mix(in srgb, var(--dye-cloth) 80%, var(--dye-mud))" } }).attrs).toBeTruthy();
});
