import { CitationChips } from "@/components/answer/CitationContext";
import type { HeardPart } from "@/lib/soundsHeard";
import type { HeardView } from "@/lib/soundsView";

type Section = { part: HeardPart; title: string; lead: string; close?: string };

const TEXT = "max-w-measure font-reading text-body text-ink-1";

const SECTIONS: readonly Section[] = [
  {
    part: "makers",
    title: "What makers listen for",
    lead: "These lines are about sounds in real workshops, not about the generated clips above.",
    close:
      "Beyond fired pots and carved stone we hold no published fact yet on what a maker listens for, so we say nothing of the other crafts on this page."
  },
  {
    part: "report",
    title: "What a report suggests could be heard",
    lead: "These are suggestions in the Centre’s own report on Udayagiri’s wooden cutlery. None is a maker’s word."
  },
  { part: "town", title: "Heard beyond the workshop", lead: "In two craft towns the work itself is heard." }
];

function Group({ group }: { group: HeardView }) {
  return (
    <div className="mb-6 grid min-w-0 break-inside-avoid content-start gap-2 border-t border-rule pt-3">
      <h3 className="font-headline text-h3 text-ink-1">{group.title}</h3>
      {group.claims.map((claim) => (
        <p key={claim.id} className="max-w-measure font-reading text-body-sm text-ink-1" data-cite-host="">
          {claim.text}
          <CitationChips citations={claim.citations} />
        </p>
      ))}
      {group.note ? <p className="max-w-measure font-ui text-label text-ink-2">{group.note}</p> : null}
    </div>
  );
}

export function SoundHeard({ groups }: { groups: readonly HeardView[] }) {
  return SECTIONS.map(({ part, title, lead, close }) => {
    const told = groups.filter((group) => group.part === part);
    if (told.length === 0) return null;
    return (
      <section key={part} aria-labelledby={`sounds-${part}`} className="grid min-w-0 gap-4" data-testid={`sounds-${part}`}>
        <h2 id={`sounds-${part}`} className="font-headline text-h2 text-ink-1">
          {title}
        </h2>
        <p className={TEXT}>{lead}</p>
        <div className={told.length > 1 ? "min-w-0 gap-x-8 md:columns-2" : "min-w-0"}>
          {told.map((group) => (
            <Group key={group.key} group={group} />
          ))}
        </div>
        {close ? <p className={TEXT}>{close}</p> : null}
      </section>
    );
  });
}
