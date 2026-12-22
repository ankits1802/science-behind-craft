import { LANDING_CRAFT_NAME, LANDING_CRAFT_SLUG } from "@/components/landing/landingContent";
import type { FilmTimes } from "@/components/landing/moments/filmSteps";

export type VatDefinition = { kind: "vat"; slug: string; name: string };

export type FilmCredit = { credit: string; source: string };

export type StepDefinition = FilmTimes & { label: string; shows: string; claimId?: string };

export type FilmDefinition = {
  kind: "film";
  slug: string;
  name: string;
  claimId: string;
  folder: string;
  film: FilmCredit;
  steps: readonly StepDefinition[];
};

export type MomentDefinition = VatDefinition | FilmDefinition;

const WORKSHOP = "the Centre's 2026 workshop, IIT Kharagpur";
const EPICTETUS = "the Centre's workshop, IIT Kharagpur; filmed by Epictetus Photography";

export const MOMENTS: readonly MomentDefinition[] = [
  { kind: "vat", slug: LANDING_CRAFT_SLUG, name: LANDING_CRAFT_NAME },
  {
    kind: "film",
    slug: "Nizamabad-Black-Pottery",
    name: "Nizamabad Black Pottery",
    claimId: "cca7886a-0407-4502-9b65-927ea3b594f0",
    folder: "nizamabad-black-pottery",
    film: { credit: WORKSHOP, source: "https://drive.google.com/file/d/1E08vBcdwkqcZaGMxrRnA5hv0BVtnL3Qm/view" },
    steps: [
      { from: 0, still: 2.6, label: "Into the clay pot", shows: "A hand sets a brown engraved pot among others inside a large clay pot" },
      { from: 4.02, still: 6, label: "Dung cakes and smoke", shows: "At night a stick pushes goat dung cakes into the glowing mouth of the large clay pot" },
      { from: 7.82, still: 10.24, label: "Deep black", shows: "A hand lifts a deep black dish out of the opened clay pot, over more black pottery" }
    ]
  },
  {
    kind: "film",
    slug: "Konark-Stone-Carving",
    name: "Konark Stone Carving",
    claimId: "a929a541-727b-514f-a827-67e105ba638d",
    folder: "konark-stone-carving",
    film: { credit: EPICTETUS, source: "https://drive.google.com/file/d/1DaIKjJVNqSk5wD_zI1d4BfxH9n_jp68e/view" },
    steps: [
      { from: 0, still: 1.5, label: "Outline incised", shows: "A chisel cuts the drawn outline of a figure into a block of pink stone" },
      { from: 3.12, still: 4.4, label: "Stone removed", shows: "A hammer drives a chisel and pink chips of stone come away" },
      { from: 5.46, still: 7.54, label: "Figure brought out", shows: "The figure stands out in relief from the pink block" }
    ]
  },
  {
    kind: "film",
    slug: "Agra-Marble-Inlay",
    name: "Agra Marble Inlay",
    claimId: "fbe2f6dc-2458-5bd5-b474-356e5fc299e5",
    folder: "agra-marble-inlay",
    film: { credit: EPICTETUS, source: "https://drive.google.com/file/d/1rHmeAkFjhAib3c7XX8K7m0oaUVCplYAk/view" },
    steps: [
      { from: 0, still: 1.5, label: "Outline marked", claimId: "fd8c4422-fbab-4daf-b6af-071eb21b8189", shows: "A hand marks an outline with a pointed tool on a marble plate coloured pink" },
      { from: 2.71, still: 4.4, label: "Grooves cut", claimId: "e948191f-4b41-58e4-a9e0-6389f9f322df", shows: "A chisel cuts a white recess into the pink face of a marble plate" },
      { from: 5.62, still: 8, label: "Filled with polished pieces", shows: "Another plate, finished: flowers of blue stone set level in white marble" }
    ]
  },
  {
    kind: "film",
    slug: "Mahabalipuram-Stone-Sculpture",
    name: "Mahabalipuram Stone Sculpture",
    claimId: "56562b5e-ca5e-5e5c-ad6a-db9ebe608e06",
    folder: "mahabalipuram-stone-sculpture",
    film: { credit: EPICTETUS, source: "https://drive.google.com/file/d/1llgz0N2qZ1ieMN2GUx8xukXPnDZ7r6tL/view" },
    steps: [
      { from: 0, still: 1.2, label: "Rough sketch", shows: "A block of stone with a figure sketched on it in red lines" },
      { from: 2.21, still: 3.2, label: "Edges chiselled away", shows: "A wooden mallet strikes a chisel held on the block, beside the red lines" },
      { from: 4, still: 5.62, label: "Figure standing out", shows: "The carved figure stands out from the block as a grinder works round it" }
    ]
  }
];

export const WAITING_MOMENTS: readonly FilmDefinition[] = [];
