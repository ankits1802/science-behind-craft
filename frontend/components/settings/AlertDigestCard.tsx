"use client";

import { PreferenceToggleCard, type PreferenceToggleWords } from "@/components/settings/PreferenceToggleCard";
import { digestChoice } from "@/lib/savedView";

const WORDS: PreferenceToggleWords = {
  title: "Updates",
  label: "Weekly email",
  description: "When a saved answer gets better.",
  failed: "Couldn't change the weekly email. Try again.",
  testId: "alert-digest"
};

export function AlertDigestCard() {
  return <PreferenceToggleCard field="alertDigest" read={digestChoice} words={WORDS} />;
}
