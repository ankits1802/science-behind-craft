import { LANDING_CRAFT_NAME, LANDING_CRAFT_SLUG } from "@/components/landing/landingContent";
import blueCredits from "@/public/monographs/blue-pottery-of-jaipur/img/credits.json";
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
    credits: nizamabadCredits.pictures,
    steps: [
      { label: "Dipped in slip", picture: "workshop-film-hands-dipping-pot-in-slip" },
      { label: "The clay pot furnace", picture: "workshop-film-clay-coated-matka-on-grass" },
      { label: "Out black", picture: "workshop-film-black-pots-in-opened-matka" }
    ]
  },
  {
    kind: "photos",
    slug: "Udayagiri-Wooden-Cutlery",
    name: "Udayagiri Wooden Cutlery",
    claimId: "316e167d-3421-4678-bad0-b8cf7a8f5ed1",
    folder: "udayagiri-wooden-cutlery",
    credits: udayagiriCredits.pictures,
    steps: [
      { label: "Shaping", picture: "film-primary-shaping-hands" },
      { label: "Nakshi cutting", picture: "film-cutting-nakshi-close" },
      { label: "Block to spoon", picture: "film-sequence-block-to-spoon" }
    ]
  },
  {
    kind: "photos",
    slug: "Blue-Pottery-Of-Jaipur",
    name: "Blue Pottery of Jaipur",
    claimId: "ab3382a7-8c28-5bfc-b1fa-75d6f812cb18",
    folder: "blue-pottery-of-jaipur",
    credits: blueCredits.pictures,
    steps: [
      { label: "Painted with oxide", picture: "design-filled-with-oxide-colours" },
      { label: "Into the kiln", picture: "pieces-stacked-in-kiln" },
      { label: "A finished piece", picture: "designer-vase-jaipur" }
    ]
  },
  {
    kind: "photos",
    slug: "Konark-Stone-Carving",
    name: "Konark Stone Carving",
    claimId: "061239a4-e7a1-4119-89a7-7fe5911a2797",
    folder: "konark-stone-carving",
    credits: konarkCredits.pictures,
    steps: [
      { label: "Rough work", picture: "workshop-film-pink-block-roughing-out" },
      { label: "Figures emerge", picture: "workshop-film-pink-relief-figures-emerging" },
      { label: "Carved", picture: "workshop-film-pink-relief-near-finished" }
    ]
  }
];
