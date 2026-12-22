import { useEffect, useRef } from "react";

import { momentHref } from "@/components/landing/moments/momentLinks";
import type { ShownMoment } from "@/components/landing/moments/useShownMoment";
import { ActionGroup } from "@/components/ui/ActionGroup";
import { buttonLook } from "@/components/ui/button";
import { TextLink } from "@/components/ui/TextLink";

export function MomentDaysNav<T>({ shown }: { shown: ShownMoment<T> }) {
  const previous = useRef<HTMLButtonElement | null>(null);
  const next = useRef<HTMLButtonElement | null>(null);
  const { takePressed, slot } = shown;

  useEffect(() => {
    const control = takePressed();
    if (!control) return;
    (control === "next" ? next : previous).current?.focus({ preventScroll: true });
  }, [takePressed, slot]);

  if (!slot || shown.others < 1) return null;
  const look = buttonLook({ variant: "quiet", size: "sm", onPhoto: true });
  return (
    <nav className="kv-moment-days kv-on-photo" aria-label="Another day’s moment" data-testid="moment-days">
      <ActionGroup>
        <button ref={previous} type="button" aria-label="Previous moment" onClick={() => shown.step(-1)} {...look}>
          Previous
        </button>
        <button ref={next} type="button" aria-label="Next moment" onClick={() => shown.step(1)} {...look}>
          Next
        </button>
      </ActionGroup>
      <p className="kv-moment-links font-ui text-label">
        <a href={momentHref(slot.slug)} className="kv-link text-inherit">
          Link to this moment
        </a>
        {shown.isToday ? null : (
          <TextLink onClick={shown.today} className="text-inherit">
            Today<span className="sr-only">’s moment</span>
          </TextLink>
        )}
      </p>
    </nav>
  );
}
