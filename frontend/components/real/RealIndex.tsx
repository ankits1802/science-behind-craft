import { RealCredit, RealWindow } from "@/components/real/RealPhoto";
import { SiteLink } from "@/components/ui/SiteLink";
import { realHref, type RealView } from "@/lib/realView";

function RealCard({ view, priority }: { view: RealView; priority: boolean }) {
  return (
    <li className="grid min-w-0 content-start gap-3 border-t border-ink-1 pt-4" data-testid="real-card">
      <div className="relative grid min-w-0 gap-3">
        <RealWindow picture={view.picture} shown={view.cover} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" priority={priority} className="border border-rule" />
        <h2 className="font-headline text-h2">
          <SiteLink href={realHref(view.slug)} className="text-indigo underline underline-offset-4 after:absolute after:inset-0 hover:text-indigo-hover">
            {view.name}
          </SiteLink>
        </h2>
      </div>
      <p className="font-ui text-caption text-ink-3">
        <RealCredit picture={view.picture} />
      </p>
      <ul className="grid gap-1 font-ui text-ui text-ink-2">
        {view.marks.map((mark) => (
          <li key={mark.title}>{mark.title}</li>
        ))}
      </ul>
    </li>
  );
}

export function RealIndex({ crafts }: { crafts: readonly RealView[] }) {
  return (
    <div className="grid min-w-0 gap-10 pb-section">
      <header className="grid gap-3 pt-6">
        <h1 className="font-headline text-h1 text-ink-1">Is it real?</h1>
        <p className="max-w-[54ch] font-reading text-lede text-ink-2">Before you buy, know what to look at and why the making leaves that mark.</p>
      </header>
      {crafts.length === 0 ? (
        <p className="font-ui text-ui">
          <SiteLink href="/crafts" className="kv-link pointer-coarse:min-h-11">
            Browse every craft
          </SiteLink>
        </p>
      ) : (
        <ul className="grid min-w-0 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {crafts.map((view, index) => (
            <RealCard key={view.slug} view={view} priority={index === 0} />
          ))}
        </ul>
      )}
    </div>
  );
}
