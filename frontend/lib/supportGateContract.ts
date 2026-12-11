import { apiFetch } from "@/lib/api";
import type { OriginModesSetting, ProposalOrigin } from "@/lib/reviewSwitchContract";
import { object, oneOf, parseShape, type Shape } from "@/lib/shape";

export const SUPPORT_GATE_PATH = "/knowledge/support-gate";

export const SUPPORT_MODES = ["OFF", "HOLD", "REFUSE"] as const;

export type SupportMode = (typeof SUPPORT_MODES)[number];
export type SupportGate = Record<ProposalOrigin, SupportMode>;
export type SupportGateView = { current: SupportGate; defaults: SupportGate };

export const SUPPORT_MODE_LABELS: Record<SupportMode, string> = {
  OFF: "Off",
  HOLD: "Hold for review",
  REFUSE: "Refuse"
};

const mode = oneOf(SUPPORT_MODES);

export const supportGateShape: Shape<SupportGate> = object<SupportGate>({ research: mode, contribution: mode, agent: mode });

export const supportGateViewShape: Shape<SupportGateView> = object<SupportGateView>({
  current: supportGateShape,
  defaults: supportGateShape
});

export async function fetchSupportGate(): Promise<SupportGateView> {
  return parseShape(supportGateViewShape, await apiFetch<unknown>(SUPPORT_GATE_PATH));
}

export async function setSupportGate(change: Partial<SupportGate>): Promise<SupportGateView> {
  const body = await apiFetch<unknown>(SUPPORT_GATE_PATH, { method: "PUT", body: JSON.stringify(change) });
  return parseShape(supportGateViewShape, body);
}

export const SUPPORT_GATE_SETTING: OriginModesSetting<SupportMode> = {
  id: "support-gate",
  title: "Facts their quotes state",
  intro:
    "The SUPPORT check asks whether a new fact's quotes state each claim it makes. Off runs no check. Hold for review keeps a fact whose quotes fall short hidden until a Professor or Admin decides, whatever the account. Refuse turns it away and tells the proposer which claim needs a quote.",
  choice: "what happens to a fact its quotes do not state",
  modes: SUPPORT_MODES,
  labels: SUPPORT_MODE_LABELS,
  reading: "Reading the SUPPORT check's settings",
  loadFailed: "Couldn't read the SUPPORT check's settings. Reload the page to try again.",
  saveFailed: "Couldn't change the SUPPORT check's setting. Try again.",
  load: fetchSupportGate,
  save: setSupportGate
};
