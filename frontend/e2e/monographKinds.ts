import { readFileSync } from "node:fs";
import { join } from "node:path";

import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import type { NestingViewProps } from "@/components/monograph/kinds/plates/nesting";
import type { ComponentView, ComponentViews } from "@/lib/componentViewContract";
import type { MonographComponent, MonographContent } from "@/lib/monographDocument";

const MONOGRAPH = join(__dirname, "..", "..", "backend", "app", "data", "monographs", "Kutch-Ajrakh");
const HOISTED_PRELOAD = /<link rel="preload"[^>]*>/g;

let content: MonographContent | null = null;

function approvedContent(): MonographContent {
  content ??= JSON.parse(readFileSync(join(MONOGRAPH, "content.json"), "utf8")) as MonographContent;
  return content;
}

export function componentsOfKinds(kinds: readonly string[]): MonographComponent[] {
  return approvedContent().components.filter((component) => kinds.includes(component.kind));
}

export function specOf(label: string): Record<string, unknown> {
  return JSON.parse(readFileSync(join(MONOGRAPH, "specs", `${label.replaceAll("/", "__")}.json`), "utf8")) as Record<string, unknown>;
}

function unitsWithin(label: string): string[] {
  return approvedContent()
    .layout.filter((entry) => entry.kind === "unit" && entry.within === label)
    .map((entry) => entry.ref);
}

function componentNamed(label: string): MonographComponent | undefined {
  return approvedContent().components.find((component) => component.label === label);
}

function viewProps(component: MonographComponent, views: ComponentViews): NestingViewProps {
  const renderComponent = (label: string): ReactNode => {
    const held = componentNamed(label);
    const view = held ? views[held.kind] : undefined;
    return held && view ? createElement(() => view(viewProps(held, views))) : null;
  };
  return { component, spec: specOf(component.label), unitRefs: unitsWithin(component.label), renderUnit: (ref: string) => createElement("kv-slot", { unit: ref }), renderComponent };
}

export function drawnView(view: ComponentView, component: MonographComponent, views: ComponentViews = {}): string {
  return renderToStaticMarkup(createElement(() => view(viewProps(component, views)))).replace(HOISTED_PRELOAD, "");
}
