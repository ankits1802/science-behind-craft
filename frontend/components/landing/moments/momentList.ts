import { LANDING_CRAFT_NAME, LANDING_CRAFT_SLUG } from "@/components/landing/landingContent";
import konarkCredits from "@/public/monographs/konark-stone-carving/img/credits.json";
import nizamabadCredits from "@/public/monographs/nizamabad-black-pottery/img/credits.json";
import udayagiriCredits from "@/public/monographs/udayagiri-wooden-cutlery/img/credits.json";

export type PictureRecord = { files: string[]; shows: string; author: string; licence: string; source: string; changes: string | null };

export type PictureRecords = Readonly<Record<string, PictureRecord>>;

export type VatDefinition = { kind: "vat"; slug: string; name: string };

export type PhotoDefinition = {
  kind: "photos";
  slug: string;
  name: string;
  claimId: string;
  folder: string;
  frame: string;
  credits: PictureRecords;
  steps: readonly { label: string; picture: string }[];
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
    frame: "5 / 4",
    credits: nizamabadCredits.pictures,
    steps: [
      { label: "Into the clay pot", picture: "workshop-film-hands-loading-matka" },
      { label: "Goat dung cakes", picture: "workshop-film-dung-cake-on-lid" },
      { label: "Deep black", picture: "workshop-film-black-pots-in-opened-matka" }
    ]
  },
  {
    kind: "photos",
    slug: "Udayagiri-Wooden-Cutlery",
    name: "Udayagiri Wooden Cutlery",
    claimId: "316e167d-3421-4678-bad0-b8cf7a8f5ed1",
    folder: "udayagiri-wooden-cutlery",
    frame: "2 / 1",
    credits: udayagiriCredits.pictures,
    steps: [
      { label: "Primary shaping", picture: "film-primary-shaping-hands" },
      { label: "Nakshi cutting", picture: "film-cutting-nakshi-close" },
      { label: "Finishing", picture: "film-final-finishing" }
    ]
  },
  {
    kind: "photos",
    slug: "Konark-Stone-Carving",
    name: "Konark Stone Carving",
    claimId: "a929a541-727b-514f-a827-67e105ba638d",
    folder: "konark-stone-carving",
    frame: "2 / 1",
    credits: konarkCredits.pictures,
    steps: [
      { label: "Outline incised", picture: "workshop-film-pink-block-outline-chiselled" },
      { label: "Unwanted stone removed", picture: "workshop-film-pink-relief-figures-emerging" },
      { label: "Figure brought out", picture: "workshop-film-pink-relief-near-finished" }
    ]
  }
];
