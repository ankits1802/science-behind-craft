import type { SoundSource } from "@/lib/soundsClips";
import groups from "@/lib/soundsHeard.json";

export type HeardFact = { slug: string; claimId: string };
export type HeardGroup = { key: string; title: string; facts: readonly HeardFact[]; note: string | null };

export const HEARD_GROUPS: readonly HeardGroup[] = groups;

export const heardSource = ({ slug }: HeardFact): SoundSource => ({ kind: "craft", slug, name: slug });
