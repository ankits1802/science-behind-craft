import { inGeneral, named, ofCraft, panel, said, type IdeaDepth } from "@/lib/scienceDepth";
import { CARVERS_FILM_CREDIT, pictureOf, plate } from "@/lib/scienceDepths/plates";

const SPOON = "Udayagiri-Wooden-Cutlery";
const ROOT = "Bamboo-Root-Carving";
const TOY = "Channapatna-Toys-Dolls";
const RINGAL = "Uttarakhand-Ringal-Craft";
const BAREILLY = "Bareilly-Cane-Bamboo-Craft";

const JIYAS = "Photo: Jiyas N., Sasidharan I., Bindu Kumar K., Gopakumar B., Dan M., Sabulal B., CC BY 4.0";

export const MOISTURE_DEPTH: IdeaDepth = {
  happening: {
    title: "Water leaves by the ends, and the wood pulls itself apart",
    figure: {
      title: "A piece of wood as it dries",
      note: "Drawn by us as a guide, not to scale. The tubes are the wood's own cells, seen from the side.",
      keys: [
        { swatch: "var(--plate-wood)", label: "Wood" },
        { swatch: "color-mix(in srgb, var(--dye-cobalt) 60%, var(--dye-quartz-white))", label: "Water" }
      ],
      panels: [
        panel("wood-along", "Water runs along the grain", "Water held in the walls of the cells moves about 10 to 15 times faster along the grain than across it.", "e28c617c-fd6f-441d-9161-283789f036ab"),
        panel("wood-ends", "So the ends dry first", "The ends dry very quickly. The strain builds up there until the wood gives way.", "99718521-c379-4478-9084-299ef0278fde"),
        panel("wood-shrinks", "The rest shrinks too", "Drying wood shrinks. The strain can open cracks on the surface, and inside as well.", "fabf8213-b9ca-43c5-8904-a5690c9fe67f")
      ]
    },
    paragraphs: [
      [
        said("Wood is never quite dry. It takes water from damp air and gives it back to dry air. At 32.2 °C it settles at 12.6 per cent moisture when the humidity is 70 per cent, and at 15.4 per cent when it is 80.", "8faceca6-a235-4a70-a4ce-e3459a30d31c"),
        said("Each time it swells or shrinks it can warp and split. That is why a tool's handle comes loose.", "e80d4e26-a02f-423d-b3ad-f352cc8573bb")
      ],
      [
        said("It does not shrink evenly. Neem from Uttar Pradesh lost 4.5 per cent from the centre outwards and 6.2 per cent around the rings as it dried.", "0f86de5f-306a-4c64-a3fe-afe46012318c"),
        said("Drying has a reward as well. The same timber was stronger air-dry than green: a beam broke at 913.9 kg per square cm, not 728.7.", "cca11159-5767-4c6b-943a-8d039e0359df")
      ],
      [
        said("Bamboo holds far more water than that. A green stem can hold up to 150 per cent of its own dry weight, most of it on the inside of the wall.", "3dd51786-a13b-4ab2-832b-2dce22ff3f71"),
        said("The outer skin then shrinks by 15 per cent and the inside by 10, and the stem may crack or cave in.", "c654e92b-c030-4424-abbd-045b58f50a92"),
        said("Barak bamboo, Bambusa balcooa, shrinks less than many. In a test in Manipur its volume fell by 10.53 per cent.", "18184945-8ae1-4123-bdf4-9e66504ffea4")
      ]
    ]
  },
  steps: {
    title: "Three ways to manage the water",
    crafts: [
      {
        craft: SPOON,
        steps: [
          named("Let the new wood rest", "Large blocks lie in a dry place for about ten days.", "c1c59736-7239-41ca-b069-65125d350f30"),
          named("Soak the shaped piece", "It lies in plain water for four days. The water is changed every morning, or it smells.", "e9e59e85-4f09-457c-94ab-39b59c0221ff"),
          named("Dry it in the shade", "Four more days pass inside the house or in the shade of the workshop.", "5e83fa74-6c62-48f5-89ff-eca3a180b0ed")
        ]
      },
      {
        craft: TOY,
        steps: [
          named("Cut it short", "Logs are cut into small billets, and stored for ten days to a month where air can move and the sun cannot reach.", "6d053b71-5a03-548d-9e52-d71f6d4a0abe"),
          named("Take off the bark", "The dry billet is trimmed to a cylinder with an adze and a chisel.", "99d30b97-aa76-5953-8ea5-28e9843488d2"),
          named("Turn it", "Hale wood holds very little moisture or oil. The low oil gives a fine finish.", "660ccc9b-7f6e-5450-9812-72e2b7f06117")
        ]
      },
      {
        craft: ROOT,
        steps: [
          named("Choose an old stem", "Tripura's carvers use only bamboo that is 3 years old or more.", "21da047e-aa28-4e74-84d4-0058c5c8dc0a"),
          named("Know it by eye", "On a mature plant the roots grow thinner, the colour changes and the outside is no longer rough.", "b1605a31-0165-49b3-98d9-71aa77b0ded6"),
          named("Shade for a month", "In Sundargarh, Odisha, the knobbly root pieces dry in the shade for a month.", "a94cc574-c5c8-4e67-a55f-74239eb0288e")
        ]
      }
    ],
    plates: [
      plate(pictureOf("bamboo-root-carving", "barak-bamboo-wall-outer-jiyas-2023-500", [500, 404], "Magnified cut face of bamboo with many small dark bundles packed together", JIYAS), "The outer part of a bamboo wall, cut across. Bamboo has no rays, the lines that run outward in wood, and so it shrinks more through the wall than around it.", "80ab2365-f02d-46a6-8ac4-974f318b0bbb"),
      plate(pictureOf("udayagiri-wooden-cutlery", "film-final-finishing-960", [960, 486], "Hands finishing a wooden spoon with a pierced handle", CARVERS_FILM_CREDIT), "Finishing a spoon at Udayagiri. One carver wipes on a little coconut oil, and says that an oiled piece does not crack in summer.", "a951bfcf-3c5c-4cf1-8431-5ef75077f0ac")
    ]
  },
  controls: {
    title: "Season, shade, soak and grain",
    rows: [
      ofCraft(SPOON, "The months to buy", "Udayagiri orders no wood in April, May or June. In that heat it dries right through and cracks.", "1759e943-b063-449a-a8d2-b680f950a80c"),
      ofCraft(SPOON, "Rain", "In a very wet spell the soaked pieces wait one more day before they are carved.", "45088510-fb6a-4924-a96c-734ec5621688"),
      ofCraft(SPOON, "With the grain or across", "A cut along the grain is clean, but the blade may run off after a fibre. A cut across needs more control and may tear.", "bff091f7-fc67-4217-b9c9-30de341a90c4"),
      ofCraft(RINGAL, "Give the water back", "Splits that have dried out are soaked before they are woven into a winnowing tray.", "2517cbb5-4a67-59bf-89eb-924a759df027"),
      ofCraft(BAREILLY, "Damp enough to slice", "Bamboo slices smoothly down its fibres, so long as the stem has the moisture it needs.", "e5913f0e-87ef-5539-970f-69ba27168e2a"),
      inGeneral("Any bamboo", "Smoke", "Stems kept over the hearth dry out until rot cannot live in them, and the smoke leaves a coat on the skin.", "0476cd63-822f-5a17-8855-c96e18b3614a"),
      inGeneral("Rattan", "Hot oil", "Rattan is dipped in hot oil. That drives out moisture and turns the skin ivory white.", "7dcafea1-5bc2-5870-8a1c-96db667254b7")
    ]
  },
  faults: {
    title: "Splits, shrinkage and rot",
    rows: [
      ofCraft(SPOON, "Never soaked", "Wood that is not put in water cracks, a carver says.", "40f63b8a-af81-40c5-9545-93a468d26219"),
      ofCraft(SPOON, "Too wet or too dry", "The Centre's report offers two likely causes. Wood that stays soft may hold too much water; wood that turns hard under the knife has dried too far.", "a144211d-c3bc-4bf5-9ec5-e7c1648ccbeb"),
      inGeneral("Any wood", "Round a knot", "The fibres bend aside there, and cracks often start as the wood dries.", "36bc9742-5d59-4f2e-8f5a-6a955043a29c"),
      inGeneral("Any wood", "Rough again when wet", "Fibres crushed by a plane spring back when they are wetted. Sanding after that makes the wood smooth.", "f3f3312f-8276-48ee-8154-6c4d24dc1452"),
      ofCraft(ROOT, "Raw bamboo", "Pieces carved from it shrink as they dry and are ruined.", "4a46aafc-7ae3-4dd6-bc42-63f06a5b0595"),
      ofCraft(ROOT, "A crack found late", "Sometimes a flaw shows only when most of the carving is done, and all of it is thrown away.", "d6190de9-ec59-481b-b59a-11e329e15a19"),
      inGeneral("Any bamboo", "Rot", "Fungus grows fastest in bamboo at 40 to 80% moisture. Below 20% it does not grow.", "6369c0b1-4ad1-4795-a93f-99f3a9994533"),
      inGeneral("Any bamboo", "Too young", "Stems under 3 years old usually cave in as they dry.", "edbf528f-9a5e-547c-9c15-8f4d22ef9cc9")
    ]
  },
  found: {
    title: "Weighed month by month",
    lines: [
      said("In Jorhat, Assam, one kind of bamboo was cut every month and its moisture measured. July was the wettest, at 38.86%, and November the driest, at 25.19%.", "0923db48-3cdf-4886-b068-d6504c851a0d"),
      said("That is far less than the 97 to 146% that a book of plants gives for green Barak bamboo. The two were not measured alike: Jorhat's are monthly averages for another kind, Bambusa tulda, and the book's is the range for green stems 2 to 5 years old.", "0923db48-3cdf-4886-b068-d6504c851a0d", "9b927c37-b3e6-46b9-91bf-1ec4d318bdc1"),
      said("Bamboo cannot be hurried in a kiln, since even mild heat makes more of it crack. In the open air it takes 6 to 12 weeks.", "a959f354-09e9-4602-998c-fd240140582e"),
      said("Udayagiri's carvers judge by experience, without instruments. The Centre's report guesses at the signs, such as weight, coolness or the feel of the first cut.", "e4ae4f60-28f4-4936-ae85-01703b5d4e42")
    ]
  },
  differ: {
    title: "When to cut bamboo",
    questions: [
      {
        question: "Which season is best?",
        readings: [
          said("Winter, says a manual. The stem holds less water then, and is less likely to split later.", "73715bce-6d3f-4e7b-a10e-5e78603c1e69"),
          said("During the rains or after them, says a review. In dry months there is more starch, and fungus attacks more.", "a133e8b1-4eb6-4934-b8ab-fc86ff797054")
        ]
      }
    ]
  },
  unknown: {
    title: "Why four days?",
    lines: [
      said("Nobody has yet tested the rest of eight to ten days or the four-day soak. The Centre's report lists both as practices still to be checked.", "53a5f022-4af4-451e-9df2-2cea5a3e35c9"),
      said("It suggests a cheap moisture meter, to set a reading beside the carver's own judgement and not in place of it.", "3018e8ff-c786-48b7-bf93-a84ebf03c3df")
    ]
  },
  related: [
    { slug: "heat-softens-for-shaping", why: "what warmth adds once the stem is damp." },
    { slug: "fire-turns-clay-to-pottery", why: "clay, too, cracks if its water leaves in a rush." },
    { slug: "harder-stone-cuts-softer", why: "stone splits along a line the carver chooses." }
  ]
};
