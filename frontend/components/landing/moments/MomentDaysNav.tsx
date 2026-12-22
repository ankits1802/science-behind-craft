import { momentHref, type MomentDays } from "@/components/landing/moments/momentLinks";
import { ActionGroup } from "@/components/ui/ActionGroup";
import { buttonLook } from "@/components/ui/button";
import { SiteLink } from "@/components/ui/SiteLink";
import { TextLink } from "@/components/ui/TextLink";

export function MomentDaysNav({ days }: { days: MomentDays }) {
  const look = buttonLook({ variant: "quiet", size: "sm", onPhoto: true });
  return (
    <nav className="kv-moment-days kv-on-photo" aria-label="Another day’s moment" data-testid="moment-days">
      <ActionGroup>
        <SiteLink href={momentHref(days.previous.slug)} {...look}>
          Previous moment<span className="sr-only">, {days.previous.name}</span>
        </SiteLink>
        <SiteLink href={momentHref(days.next.slug)} {...look}>
          Next moment<span className="sr-only">, {days.next.name}</span>
        </SiteLink>
      </ActionGroup>
      <p className="kv-moment-links font-ui text-label">
        <TextLink href={momentHref(days.current.slug)} className="text-inherit">
          Link to this moment
        </TextLink>
        {days.isToday ? null : (
          <TextLink href="/" className="text-inherit">
            Today’s moment
          </TextLink>
        )}
      </p>
    </nav>
  );
}
