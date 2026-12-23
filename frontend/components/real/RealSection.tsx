import type { ReactNode } from "react";

import { CitationChips } from "@/components/answer/CitationContext";
import { TextLink } from "@/components/ui/TextLink";
import type { RealClaim } from "@/lib/realView";

type Props = { id: string; title: string; lede?: string; children: ReactNode };

export function RealSection({ id, title, lede, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="grid min-w-0 scroll-mt-6 gap-5 border-t border-ink-1 pt-6" data-testid={id}>
      <div className="grid gap-2">
        <h2 id={`${id}-h`} className="font-headline text-h2 text-ink-1">
          {title}
        </h2>
        {lede ? <p className="max-w-measure font-reading text-body text-ink-2">{lede}</p> : null}
      </div>
      {children}
    </section>
  );
}

export function Said({ claim }: { claim: RealClaim }) {
  return (
    <p className="max-w-measure font-reading text-body text-ink-1" data-cite-host="">
      {claim.text}
      <CitationChips citations={claim.citations} />
    </p>
  );
}

export function SaidList({ claims }: { claims: readonly RealClaim[] }) {
  return claims.map((claim) => <Said key={claim.id} claim={claim} />);
}

export function Contents({ entries }: { entries: readonly { id: string; label: string }[] }) {
  return (
    <nav aria-label="On this page" className="print:hidden" data-testid="real-contents">
      <ul className="flex flex-wrap gap-x-5 gap-y-1 font-ui text-ui">
        {entries.map(({ id, label }) => (
          <li key={id}>
            <TextLink href={`#${id}`} standalone className="pointer-coarse:min-h-11">
              {label}
            </TextLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
