"use client";

import { useId, useState } from "react";

import { UnitView } from "@/components/monograph/UnitView";
import { ActionGroup } from "@/components/ui/ActionGroup";
import { Button } from "@/components/ui/button";
import type { MonographUnit } from "@/lib/monographDocument";
import type { MonographSources } from "@/lib/monographRender";

export const CITED_LIST_CLASS = "kv-list border-t border-rule";
export const CITED_ITEM_CLASS = "border-b border-rule py-3 font-reading text-body-sm text-ink-1";
export const CITED_ITEMS_SHOWN = 12;

type CitedListProps = { units: Readonly<Record<string, MonographUnit>>; sources: MonographSources; refs: readonly string[] };

export function shownRefs(refs: readonly string[], open: boolean): readonly string[] {
  return open ? refs : refs.slice(0, CITED_ITEMS_SHOWN);
}

export function CitedList({ units, sources, refs }: CitedListProps) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const folds = refs.length > CITED_ITEMS_SHOWN;
  return (
    <div className="mt-4 mb-6">
      <ul id={folds ? listId : undefined} className={CITED_LIST_CLASS}>
        {shownRefs(refs, open).map((ref) => (
          <UnitView key={ref} unit={units[ref]} sources={sources} as="li" className={CITED_ITEM_CLASS} />
        ))}
      </ul>
      {folds ? (
        <ActionGroup className="mt-4">
          <Button variant="quiet" size="sm" aria-expanded={open} aria-controls={listId} onClick={() => setOpen((value) => !value)}>
            {open ? "Show fewer" : `Show all ${refs.length}`}
          </Button>
        </ActionGroup>
      ) : null}
    </div>
  );
}
