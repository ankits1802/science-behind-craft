"use client";

import { useMemo, type ReactNode } from "react";

import { CitationChips, CitationProvider } from "@/components/answer/CitationContext";
import type { SaidFact } from "@/lib/making";
import type { SourceRef } from "@/lib/types";

export function MakingReading({ numbers, sources, children }: { numbers: readonly [string, number][]; sources: readonly SourceRef[]; children: ReactNode }) {
  const lookup = useMemo(() => ({ numbers: new Map(numbers), sourcesById: new Map(sources.map((source) => [source.id, source])) }), [numbers, sources]);
  return <CitationProvider value={lookup}>{children}</CitationProvider>;
}

export function SaidSentence({ fact }: { fact: Pick<SaidFact, "text" | "citations"> }) {
  return (
    <span className="kv-sentence" data-cite-host="" data-testid="making-sentence">
      {fact.text}
      <CitationChips citations={fact.citations} />
    </span>
  );
}
