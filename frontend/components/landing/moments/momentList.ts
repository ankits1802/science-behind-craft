import { LANDING_CRAFT_NAME, LANDING_CRAFT_SLUG } from "@/components/landing/landingContent";
import agraCredits from "@/public/monographs/agra-marble-inlay/img/credits.json";
import konarkCredits from "@/public/monographs/konark-stone-carving/img/credits.json";
import nizamabadCredits from "@/public/monographs/nizamabad-black-pottery/img/credits.json";

export type PictureRecord = { files: string[]; shows: string; author: string; licence: string; source: string; changes: string | null };

export type PictureRecords = Readonly<Record<string, PictureRecord>>;

export type VatDefinition = { kind: "vat"; slug: string; name: string };

export type Focus = { x: number; y: number; width: number; height: number };

export type StepDefinition = { label: string; picture: string; size: readonly [number, number]; claimId?: string; focus?: Focus };

export type PhotoDefinition = {
  kind: "photos";
  slug: string;
  name: string;
  claimId: string;
  folder: string;
  credits: PictureRecords;
  steps: readonly StepDefinition[];
};

export type MomentDefinition = VatDefinition | PhotoDefinition;

export const MOMENTS: readonly MomentDefinition[] = [
  { kind: "vat", slug: LANDING_CRAFT_SLUG, name: LANDING_CRAFT_NAME },
  {
    kind: "photos",
    slug: "Nizamabad-Black-Pottery",
    name: "Nizamabad Black Pottery",
    claimId: "cca7886a-0407-4502-9b65-927ea3b594f0",
    folder: "nizamabad-black-pottery",
    credits: nizamabadCredits.pictures,
    steps: [
      { label: "Into the clay pot", picture: "workshop-film-hands-loading-matka", size: [960, 615] },
      { label: "Goat dung cakes", picture: "workshop-film-sealed-lid-with-dung-cake", size: [960, 698] },
      { label: "Deep black", picture: "workshop-film-black-pots-in-opened-matka", size: [960, 782] }
    ]
  },
  {
    kind: "photos",
    slug: "Konark-Stone-Carving",
    name: "Konark Stone Carving",
    claimId: "a929a541-727b-514f-a827-67e105ba638d",
    folder: "konark-stone-carving",
    credits: konarkCredits.pictures,
    steps: [
      { label: "Outline incised", picture: "workshop-film-pink-block-outline-chiselled", size: [960, 432] },
      { label: "Unwanted stone removed", picture: "workshop-film-pink-relief-figures-emerging", size: [960, 421] },
      { label: "Figure brought out", picture: "workshop-film-pink-relief-near-finished", size: [960, 421] }
    ]
  },
  {
    kind: "photos",
    slug: "Agra-Marble-Inlay",
    name: "Agra Marble Inlay",
    claimId: "fbe2f6dc-2458-5bd5-b474-356e5fc299e5",
    folder: "agra-marble-inlay",
    credits: agraCredits.pictures,
    steps: [
      { label: "Outlines scratched", picture: "agra-artisan-setting-stones", size: [960, 640], claimId: "22d69abc-98b9-55b1-bc0b-87f3113e71ce", focus: { x: 26, y: 52, width: 22, height: 16 } },
      { label: "Stones shaped to fit", picture: "agra-artisan-setting-stones", size: [960, 640], claimId: "e948191f-4b41-58e4-a9e0-6389f9f322df", focus: { x: 41, y: 44, width: 15, height: 14 } },
      { label: "Joins almost invisible", picture: "agra-artisan-setting-stones", size: [960, 640], focus: { x: 39, y: 68, width: 14, height: 13 } }
    ]
  }
];
