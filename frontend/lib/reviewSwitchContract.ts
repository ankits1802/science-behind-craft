import { apiFetch } from "@/lib/api";
import { object, oneOf, parseShape, type Shape } from "@/lib/shape";

export const REVIEW_SWITCH_PATH = "/knowledge/review-switch";

export const PROPOSAL_ORIGINS = ["research", "contribution", "agent"] as const;
export const SWITCH_MODES = ["AUTO", "APPROVAL"] as const;

export type ProposalOrigin = (typeof PROPOSAL_ORIGINS)[number];
export type SwitchMode = (typeof SWITCH_MODES)[number];
export type ReviewSwitch = Record<ProposalOrigin, SwitchMode>;
export type ReviewSwitchView = { current: ReviewSwitch; defaults: ReviewSwitch };
export type OriginModesView<M extends string> = { current: Record<ProposalOrigin, M>; defaults: Record<ProposalOrigin, M> };

export type OriginModesSetting<M extends string> = {
  id: string;
  title: string;
  intro: string;
  choice: string;
  modes: readonly M[];
  labels: Record<M, string>;
  reading: string;
  loadFailed: string;
  saveFailed: string;
  load: () => Promise<OriginModesView<M>>;
  save: (change: Partial<Record<ProposalOrigin, M>>) => Promise<OriginModesView<M>>;
};

export const ORIGIN_COPY: Record<ProposalOrigin, { label: string; covers: string }> = {
  research: { label: "Our research", covers: "Facts found while answering readers' questions." },
  contribution: { label: "Contributors", covers: "Facts people propose on the site or through the Knowledge API." },
  agent: { label: "Outside agents", covers: "Facts proposed through the MCP server." }
};

export const MODE_LABELS: Record<SwitchMode, string> = {
  AUTO: "Publish, review after",
  APPROVAL: "Approve first"
};

const mode = oneOf(SWITCH_MODES);

export const reviewSwitchShape: Shape<ReviewSwitch> = object<ReviewSwitch>({ research: mode, contribution: mode, agent: mode });

export const reviewSwitchViewShape: Shape<ReviewSwitchView> = object<ReviewSwitchView>({
  current: reviewSwitchShape,
  defaults: reviewSwitchShape
});

export function isDefault<M extends string>(view: OriginModesView<M>): boolean {
  return PROPOSAL_ORIGINS.every((origin) => view.current[origin] === view.defaults[origin]);
}

export function modeHint<M extends string>(view: OriginModesView<M>, origin: ProposalOrigin, labels: Record<M, string>): string {
  return `Default: ${labels[view.defaults[origin]].toLowerCase()}`;
}

export function defaultHint(view: ReviewSwitchView, origin: ProposalOrigin): string {
  return modeHint(view, origin, MODE_LABELS);
}

export async function fetchReviewSwitch(): Promise<ReviewSwitchView> {
  return parseShape(reviewSwitchViewShape, await apiFetch<unknown>(REVIEW_SWITCH_PATH));
}

export async function setReviewSwitch(change: Partial<ReviewSwitch>): Promise<ReviewSwitchView> {
  const body = await apiFetch<unknown>(REVIEW_SWITCH_PATH, { method: "PUT", body: JSON.stringify(change) });
  return parseShape(reviewSwitchViewShape, body);
}

export const REVIEW_SWITCH_SETTING: OriginModesSetting<SwitchMode> = {
  id: "review-switch",
  title: "Review of new facts",
  intro:
    "Every new fact passes the automatic checks first. Choose whether it then goes live and is reviewed after, or waits for a Professor or Admin. A Professor's, Admin's or Master Admin's own fact is approved at once either way.",
  choice: "when a new fact goes live",
  modes: SWITCH_MODES,
  labels: MODE_LABELS,
  reading: "Reading the review settings",
  loadFailed: "Couldn't read the review settings. Reload the page to try again.",
  saveFailed: "Couldn't change the review setting. Try again.",
  load: fetchReviewSwitch,
  save: setReviewSwitch
};
