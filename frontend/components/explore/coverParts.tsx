import type { ReactNode } from "react";

import { SiteLink } from "@/components/ui/SiteLink";

export const NOTE = "font-ui text-caption text-ink-3";

type PressedProps = { href: string; className?: string; children: ReactNode };

export function Pressed({ href, className, children }: PressedProps) {
  return (
    <SiteLink href={href} tabIndex={-1} aria-hidden className={className}>
      {children}
    </SiteLink>
  );
}
