import { CitationChips } from "@/components/answer/CitationContext";
import type { ScanFact } from "@/lib/scansView";

export function CitedFact({ fact }: { fact: ScanFact }) {
  return (
    <p className="m-0 max-w-measure font-reading text-body text-ink-1" data-cite-host="" data-testid="scan-fact">
      {fact.text}
      <CitationChips citations={fact.citations} />
      {fact.sourcesDiffer ? <span className="font-ui text-caption text-ink-2"> Sources differ on this.</span> : null}
    </p>
  );
}
