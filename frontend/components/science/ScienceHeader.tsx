import type { ReactNode } from "react";

export function ScienceHeader({ above, title, children }: { above: ReactNode; title: string; children?: ReactNode }) {
  return (
    <header className="grid gap-3 pt-6">
      <div className="justify-self-start">{above}</div>
      <h1 className="font-headline text-h1 text-ink-1">{title}</h1>
      {children ? <p className="max-w-[52ch] font-reading text-lede text-ink-2">{children}</p> : null}
    </header>
  );
}
