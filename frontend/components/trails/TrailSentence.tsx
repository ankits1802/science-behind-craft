import { CitationChips } from "@/components/answer/CitationContext";
import type { CitedLine } from "@/lib/trailsSaid";
import type { TrailClaim } from "@/lib/trailsView";
import { cn } from "@/lib/utils";

export function TrailSentence({ claim, className }: { claim: TrailClaim; className?: string }) {
  return (
    <p className={className} data-cite-host="" data-testid="trail-sentence">
      {claim.text}
      <CitationChips citations={claim.citations} />
    </p>
  );
}

export function TrailLines({ lines, className = "text-body" }: { lines: readonly CitedLine[]; className?: string }) {
  return (
    <p className={cn("font-reading text-ink-1", className)}>
      {lines.map((line, index) => (
        <span key={line.text} className="kv-sentence" data-cite-host="" data-testid="trail-line">
          {index > 0 ? " " : null}
          {line.text}
          <CitationChips citations={line.citations} />
        </span>
      ))}
    </p>
  );
}
