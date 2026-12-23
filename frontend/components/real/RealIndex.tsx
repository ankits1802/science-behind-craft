import { RealCredit, RealImage } from "@/components/real/RealPhoto";
import { SiteLink } from "@/components/ui/SiteLink";
import { realHref, type RealView } from "@/lib/realView";

function RealCard({ view, priority }: { view: RealView; priority: boolean }) {
  return (
    <li className="grid min-w-0 content-start gap-3 border-t border-ink-1 pt-4" data-testid="real-card">
      <RealImage picture={view.picture} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" priority={priority} className="kv-real-cover border border-rule" />
      <p className="font-ui text-caption text-ink-3">
        <RealCredit picture={view.picture} />
      </p>
      <h2 className="font-headline text-h2 text-ink-1">
        <SiteLink href={realHref(view.slug)} className="underline-offset-4 hover:text-indigo-hover hover:underline">
          {view.name}
        </SiteLink>
      </h2>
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
