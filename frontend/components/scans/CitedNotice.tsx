import type { ReactNode } from "react";

export const CITED_HEADING = "m-0 font-headline text-h2 text-ink-1";
export const CITED_LEAD = "m-0 max-w-measure font-reading text-body text-ink-1";

type Props = { id: string; title: string; state: "waiting" | "missing"; children?: ReactNode };

export function CitedNotice({ id, title, state, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      aria-busy={state === "waiting"}
      className="grid min-w-0 scroll-mt-24 gap-4"
      data-testid={`${id}-${state}`}
    >
      <h2 id={`${id}-title`} className={CITED_HEADING}>
        {title}
      </h2>
      <p className={CITED_LEAD}>
        {state === "waiting" ? "Fetching the cited facts…" : "The cited facts could not be read just now."}
      </p>
      {children}
    </section>
  );
}
