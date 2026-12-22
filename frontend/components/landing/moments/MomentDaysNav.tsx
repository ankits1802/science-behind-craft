import { momentHref } from "@/components/landing/moments/momentLinks";
import type { ShownMoment } from "@/components/landing/moments/useShownMoment";
import { ActionGroup } from "@/components/ui/ActionGroup";
import { buttonLook } from "@/components/ui/button";
import { TextLink } from "@/components/ui/TextLink";

export function MomentDaysNav<T>({ shown }: { shown: ShownMoment<T> }) {
  if (!shown.slot || shown.others < 1) return null;
  const look = buttonLook({ variant: "quiet", size: "sm", onPhoto: true });
  return (
    <nav className="kv-moment-days kv-on-photo" aria-label="Another day’s moment" data-testid="moment-days">
      <ActionGroup>
        <button type="button" onClick={() => shown.step(-1)} {...look}>
          Previous moment
        </button>
        <button type="button" onClick={() => shown.step(1)} {...look}>
          Next moment
        </button>
      </ActionGroup>
      <p className="kv-moment-links font-ui text-label">
        <TextLink href={momentHref(shown.slot.slug)} className="text-inherit">
          Link to this moment
        </TextLink>
        {shown.isToday ? null : (
          <TextLink onClick={shown.today} className="text-inherit">
            Today’s moment
          </TextLink>
        )}
      </p>
    </nav>
  );
}
