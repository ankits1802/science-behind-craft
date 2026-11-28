"use client";

import { PreferenceToggleCard, type PreferenceToggleWords } from "@/components/settings/PreferenceToggleCard";
import { UNATTENDED_PAGES_FIELD, unattendedChoice } from "@/lib/preferenceChoice";

export const UNATTENDED_PAGES_WORDS: PreferenceToggleWords = {
  title: "Whole pages from your AI",
  label: "Publish without confirming",
  description: "A whole page your AI proposes over MCP goes through its checks at once. Off, it waits for you to press Confirm.",
  failed: "Couldn't change how your whole pages publish. Try again.",
  testId: "unattended-pages"
};

export function UnattendedPagesCard() {
  return <PreferenceToggleCard field={UNATTENDED_PAGES_FIELD} read={unattendedChoice} words={UNATTENDED_PAGES_WORDS} />;
}
