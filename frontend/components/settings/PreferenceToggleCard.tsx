"use client";

import { useEffect, useState } from "react";

import { RecordSection } from "@/components/records/RecordSection";
import { Toggle } from "@/components/ui/Toggle";
import { apiErrorMessage, apiFetch } from "@/lib/api";
import type { PreferenceChoice } from "@/lib/preferenceChoice";
import { PREFERENCES_PATH } from "@/lib/preferences";

export type PreferenceToggleWords = { title: string; label: string; description: string; failed: string; testId: string };

type ViewProps = {
  words: PreferenceToggleWords;
  choice: PreferenceChoice | null;
  busy: boolean;
  error: string | null;
  onChange: (next: boolean) => void;
};

export function PreferenceToggleView({ words, choice, busy, error, onChange }: ViewProps) {
  if (!choice?.offered) return null;
  return (
    <RecordSection title={words.title} testId={words.testId}>
      <div className="max-w-measure">
        <Toggle label={words.label} description={words.description} checked={choice.on} busy={busy} onChange={onChange} />
      </div>
      {error ? (
        <p role="alert" className="font-ui text-ui font-normal text-error">
          {error}
        </p>
      ) : null}
    </RecordSection>
  );
}

export function PreferenceToggleCard({ field, read, words }: { field: string; read: (raw: unknown) => PreferenceChoice; words: PreferenceToggleWords }) {
  const [choice, setChoice] = useState<PreferenceChoice | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    apiFetch<unknown>(PREFERENCES_PATH)
      .then((raw) => {
        if (!cancelled) setChoice(read(raw));
      })
      .catch(() => {
        if (!cancelled) setChoice(null);
      });
    return () => {
      cancelled = true;
    };
  }, [read]);

  async function change(next: boolean) {
    setBusy(true);
    setError(null);
    try {
      setChoice(read(await apiFetch<unknown>(PREFERENCES_PATH, { method: "PUT", body: JSON.stringify({ [field]: next }) })));
    } catch (cause) {
      setError(apiErrorMessage(cause, words.failed));
    } finally {
      setBusy(false);
    }
  }

  return <PreferenceToggleView words={words} choice={choice} busy={busy} error={error} onChange={(next) => void change(next)} />;
}
