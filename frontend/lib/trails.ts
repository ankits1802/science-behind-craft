import { askingTheStone } from "@/lib/trailData/asking-the-stone";
import { colourInsideALine } from "@/lib/trailData/colour-inside-a-line";
import { pouredIntoEarth } from "@/lib/trailData/poured-into-earth";
import { whatTheFireDoes } from "@/lib/trailData/what-the-fire-does";
import type { FocalBox } from "@/lib/commonsPicture";
import { jaipurInTheSun } from "@/lib/trailData/jaipur-in-the-sun";
import { kachchhKeepingOut } from "@/lib/trailData/kachchh-keeping-out";
import { polishedUntilItShines } from "@/lib/trailData/polished-until-it-shines";
import { printingAndTheRains } from "@/lib/trailData/printing-and-the-rains";
import { wheelAndHeat } from "@/lib/trailData/wheel-and-heat";
import { workingRoundTheMonsoon } from "@/lib/trailData/working-round-the-monsoon";
import type { CityKey, TownKey } from "@/lib/trailPlaces";

export type Cited = { text: string; claims: readonly string[] };
export type TrailPart = "material" | "makers" | "work" | "look" | "place";
export type TrailTelling = { part: TrailPart; title: string; claims: readonly string[] };
export type TrailChange = { from: string; said: readonly Cited[] };
export type TrailAsk = { ask: string; cells: readonly Cited[] };
export type TrailPhoto = { id: string; caption: string; focal?: FocalBox };
export type TrailSeason = { claim: string; tag: string; months?: readonly number[] };
export type TrailStop = {
  craft: string;
  town: TownKey;
  change?: TrailChange;
  see: readonly string[];
  tell: readonly TrailTelling[];
  season?: TrailSeason;
  photo: TrailPhoto;
  detail?: TrailPhoto;
};
export type TrailKind = "local" | "ideas";
export type Trail = {
  slug: string;
  title: string;
  idea: string;
  cover: string;
  kind: TrailKind;
  cities: readonly CityKey[];
  needsSeason?: true;
  made: readonly string[];
  choose: readonly Cited[];
  why: readonly Cited[];
  stops: readonly TrailStop[];
  asks: readonly TrailAsk[];
  leaves: readonly Cited[];
};

export const TRAILS: readonly Trail[] = [jaipurInTheSun, kachchhKeepingOut, printingAndTheRains, workingRoundTheMonsoon, wheelAndHeat, polishedUntilItShines, pouredIntoEarth, colourInsideALine, askingTheStone, whatTheFireDoes];
