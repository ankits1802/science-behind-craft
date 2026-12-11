"use client";

import { useEffect, useState } from "react";

import { useAuth } from "@/components/AuthProvider";
import { ActionGroup } from "@/components/ui/ActionGroup";
import { Button } from "@/components/ui/button";
import { SegmentedChoice } from "@/components/ui/SegmentedChoice";
import { Skeleton } from "@/components/ui/Skeleton";
import { apiErrorMessage } from "@/lib/api";
import { canReviewContributions } from "@/lib/permissions";
import { isDefault, modeHint, ORIGIN_COPY, PROPOSAL_ORIGINS, type OriginModesSetting, type OriginModesView, type ProposalOrigin } from "@/lib/reviewSwitchContract";

export function OriginModesCard<M extends string>({ setting }: { setting: OriginModesSetting<M> }) {
  const { user } = useAuth();
  const allowed = canReviewContributions(user);
  const [view, setView] = useState<OriginModesView<M> | null>(null);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!allowed) return;
    let cancelled = false;
    setting
      .load()
      .then((found) => {
        if (!cancelled) setView(found);
      })
      .catch((cause) => {
        if (!cancelled) setError(apiErrorMessage(cause, setting.loadFailed));
      });
    return () => {
      cancelled = true;
    };
  }, [allowed, setting]);

  if (!allowed) return null;

  async function change(next: Partial<Record<ProposalOrigin, M>>) {
    setBusy(true);
    setSaved(false);
    setError(null);
    try {
      setView(await setting.save(next));
      setSaved(true);
    } catch (cause) {
      setError(apiErrorMessage(cause, setting.saveFailed));
    } finally {
      setBusy(false);
    }
  }

  const titleId = `${setting.id}-title`;
  return (
    <section aria-labelledby={titleId} className="mt-section grid gap-5 border-t border-rule pt-6" data-testid={setting.id}>
      <div className="grid max-w-measure gap-2">
        <h2 id={titleId} className="font-headline text-h3 text-ink-1">
          {setting.title}
        </h2>
        <p className="font-ui text-ui text-ink-2">{setting.intro}</p>
      </div>
      {view ? <ModeRows setting={setting} view={view} busy={busy} onChange={(origin, mode) => void change({ [origin]: mode } as Partial<Record<ProposalOrigin, M>>)} /> : null}
      {!view && !error ? <Skeleton shape="lede" label={setting.reading} /> : null}
      {view ? (
        <ActionGroup align="start">
          <Button variant="quiet" disabled={busy || isDefault(view)} onClick={() => void change(view.defaults)}>
            Restore the defaults
          </Button>
        </ActionGroup>
      ) : null}
      <p role="status" className="font-ui text-label text-ink-2">
        {saved && !busy ? "Saved." : ""}
      </p>
      {error ? (
        <p role="alert" className="font-ui text-ui text-error">
          {error}
        </p>
      ) : null}
    </section>
  );
}

type RowsProps<M extends string> = {
  setting: OriginModesSetting<M>;
  view: OriginModesView<M>;
  busy: boolean;
  onChange: (origin: ProposalOrigin, mode: M) => void;
};

function ModeRows<M extends string>({ setting, view, busy, onChange }: RowsProps<M>) {
  const options = setting.modes.map((value) => ({ value, label: setting.labels[value] }));
  return (
    <dl className="grid gap-5">
      {PROPOSAL_ORIGINS.map((origin) => (
        <div key={origin} className="grid gap-2 border-t border-rule pt-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-6">
          <dt className="grid gap-1">
            <span className="font-ui text-h4 text-ink-1">{ORIGIN_COPY[origin].label}</span>
            <span className="font-ui text-label text-ink-2">{ORIGIN_COPY[origin].covers}</span>
            <span className="font-ui text-caption text-ink-3">{modeHint(view, origin, setting.labels)}</span>
          </dt>
          <dd>
            <SegmentedChoice
              label={`${ORIGIN_COPY[origin].label}: ${setting.choice}`}
              value={view.current[origin]}
              options={options}
              onChange={(next) => onChange(origin, next as M)}
              disabled={busy}
            />
          </dd>
        </div>
      ))}
    </dl>
  );
}
