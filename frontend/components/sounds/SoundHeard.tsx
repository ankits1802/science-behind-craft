import { CitationChips } from "@/components/answer/CitationContext";
import type { HeardView } from "@/lib/soundsView";

export function SoundHeard({ groups }: { groups: readonly HeardView[] }) {
  if (groups.length === 0) return null;
  return (
    <section aria-labelledby="sounds-heard" className="grid min-w-0 gap-4" data-testid="sounds-heard">
      <h2 id="sounds-heard" className="font-headline text-h2 text-ink-1">
        What makers listen for
      </h2>
      <p className="max-w-measure font-reading text-body-sm text-ink-2">
        These lines are about sounds in real workshops, not about the generated clips above.
      </p>
      <div className="grid min-w-0 gap-x-8 gap-y-6 md:grid-cols-2">
        {groups.map((group) => (
          <div key={group.key} className="grid min-w-0 content-start gap-2 border-t border-rule pt-3">
            <h3 className="font-headline text-h3 text-ink-1">{group.title}</h3>
            {group.claims.map((claim) => (
              <p key={claim.id} className="max-w-measure font-reading text-body-sm text-ink-1" data-cite-host="">
                {claim.text}
                <CitationChips citations={claim.citations} />
              </p>
            ))}
            {group.note ? <p className="max-w-measure font-ui text-label text-ink-2">{group.note}</p> : null}
          </div>
        ))}
      </div>
      <p className="max-w-measure font-ui text-label text-ink-2">
        For the other crafts on this page we hold no published fact yet on what a maker listens for, so we say nothing
        of them.
      </p>
    </section>
  );
}
