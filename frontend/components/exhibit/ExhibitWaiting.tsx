"use client";

import { useEffect } from "react";

import { ActionGroup } from "@/components/ui/ActionGroup";
import { Button } from "@/components/ui/button";
import { SITE_ORIGIN } from "@/lib/siteOrigin";

export const RETRY_MS = 60_000;

export function ExhibitWaiting({ retry }: { retry: () => void }) {
  useEffect(() => {
    const again = setInterval(() => window.location.reload(), RETRY_MS);
    return () => clearInterval(again);
  }, []);
  return (
    <main className="grid min-h-dvh place-content-center gap-4 p-6 text-center">
      <h1 className="font-headline text-h1 text-ink-1">KalaVigyan</h1>
      <p className="font-reading text-lede text-ink-2">The crafts of India and their science: {SITE_ORIGIN.replace("https://", "")}</p>
      <ActionGroup>
        <Button variant="quiet" onClick={retry}>
          Try again
        </Button>
      </ActionGroup>
    </main>
  );
}
