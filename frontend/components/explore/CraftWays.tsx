import { TextLink } from "@/components/ui/TextLink";
import { craftWays, WAYS_HEADING, type CraftWay } from "@/lib/craftWays";

const HEADING_ID = "craft-ways-h";

export function CraftWaysList({ ways }: { ways: readonly CraftWay[] }) {
  if (ways.length === 0) return null;
  return (
    <section aria-labelledby={HEADING_ID} className="grid min-w-0 gap-5 border-t border-ink-1 py-section" data-testid="craft-ways">
      <h2 id={HEADING_ID} className="font-headline text-h2 text-ink-1">
        {WAYS_HEADING}
      </h2>
      <ul className="grid min-w-0 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
        {ways.map((way) => (
          <li key={way.href} className="grid min-w-0 content-start gap-1">
            <span className="kicker">{way.door}</span>
            <TextLink href={way.href} className="justify-self-start font-reading text-h3 pointer-coarse:min-h-11">
              {way.label}
            </TextLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CraftWays({ slug }: { slug: string }) {
  return <CraftWaysList ways={craftWays(slug)} />;
}
