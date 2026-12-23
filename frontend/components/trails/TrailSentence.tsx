import { CitationChips } from "@/components/answer/CitationContext";
import type { TrailClaim } from "@/lib/trailsView";

export function TrailSentence({ claim, className }: { claim: TrailClaim; className?: string }) {
  return (
    <p className={className} data-cite-host="" data-testid="trail-sentence">
      {claim.text}
      <CitationChips citations={claim.citations} />
    </p>
  );
}
