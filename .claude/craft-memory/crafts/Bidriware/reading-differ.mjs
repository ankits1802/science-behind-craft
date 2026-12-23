import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const CRAFT = dirname(fileURLToPath(import.meta.url));
const PAGE = join(CRAFT, "../../../../frontend/public/monographs/bidriware");
const CHAPTERS = join(PAGE, "chapters");
const held = JSON.parse(readFileSync(join(CRAFT, "citations.json"), "utf8"));
const titles = JSON.parse(readFileSync(join(CRAFT, "source-titles.json"), "utf8"));
const OWN = ["20-reading.html", "21-differ.html"];
const OWN_FIGURES = new Set(["fig-languages", "fig-terms", "fig-ask", "fig-quiz", "fig-differ"]);

const fact = (short) => {
  const keys = Object.keys(held.facts).filter((key) => key.startsWith(short));
  if (keys.length !== 1) throw new Error(`fact ${short} matches ${keys.length}`);
  return held.facts[keys[0]];
};
const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const cite = (ids, text) => { ids.split(" ").forEach(fact); return `<span class="s" data-src="${ids}">${text}</span>`; };

function figuresOf(html) {
  const found = [];
  const open = [];
  for (const tag of html.matchAll(/<figure\b[^>]*>|<\/figure>/g)) {
    if (tag[0] === "</figure>") { const figure = open.pop(); if (figure) figure.end = tag.index; continue; }
    const id = /\bid="(fig-[a-z0-9-]+)"/.exec(tag[0])?.[1];
    const figure = { id, start: tag.index, end: html.length, facts: /data-facts="([^"]*)"/.exec(tag[0])?.[1].split(/\s+/) ?? [] };
    open.push(figure);
    if (id && /\bkv-fig\b/.test(tag[0])) found.push(figure);
  }
  return found;
}
const told = {};
const named = {};
const planned = {};
for (const file of readdirSync(CHAPTERS).filter((name) => /^\d\d-.*\.html$/.test(name) && !OWN.includes(name)).sort()) {
  const html = readFileSync(join(CHAPTERS, file), "utf8");
  const figures = figuresOf(html);
  for (const span of html.matchAll(/class="s"[^>]*\bdata-src="([^"]+)"/g)) {
    const inside = figures.find((figure) => figure.start < span.index && span.index < figure.end);
    const near = inside ?? figures.find((figure) => figure.start > span.index) ?? figures.at(-1);
    if (near) for (const id of span[1].split(/\s+/)) told[id.slice(0, 8)] ??= near.id;
  }
  for (const figure of figures) for (const id of figure.facts) named[id.slice(0, 8)] ??= figure.id;
}
let heading = "";
for (const line of readFileSync(join(CRAFT, "storyboard.md"), "utf8").split(/\r?\n/)) {
  if (/^#{2,3} /.test(line)) heading = "";
  heading ||= /^`(fig-[a-z0-9-]+)`/.exec(line)?.[1] ?? "";
  const homes = /\*\*Home facts:\*\*([^*]*)/.exec(line)?.[1];
  if (heading && homes) for (const id of homes.matchAll(/`([0-9a-f]{8})`/g)) planned[id[1]] ??= heading;
}
const guessed = [];
const home = (id) => {
  const figure = told[id] ?? (OWN_FIGURES.has(planned[id]) ? undefined : planned[id]) ?? named[id];
  if (!told[id]) guessed.push(`${id} ${figure ?? "no home"}`);
  return figure;
};
const link = (id, fixed) => { const figure = fixed ?? home(id); return figure ? `<a class="kv-figref inline" href="#${figure}" data-fig-ref></a>` : ""; };

const template = readFileSync(join(CHAPTERS, "04-alloy.html"), "utf8");
const common = (id) => template.slice(template.indexOf("<style>") + 8, template.indexOf("#fig-ruler .rl-c {")).replaceAll("#alloy", `#${id}`);
const figure = ({ id, title, dek, facts, body, script }) => `<div class="spread"><figure class="kv-fig wide" id="${id}"${script ? ` data-script="/monographs/bidriware/figures/${id}.js"` : ""} data-facts="${facts}" aria-labelledby="${id}-t">
<figcaption>
<p class="fig-no">Fig. <b data-fig-no></b></p>
<h3 class="chart-title" id="${id}-t">${title}</h3>
<p class="chart-dek">${dek}</p>
</figcaption>
<div class="fig-body">${body}</div>
<div class="fig-foot">
<p class="fig-status" data-fig-status role="status" aria-live="polite"></p>
<p class="src-line" data-src-line></p>
</div>
</figure></div>`;
const toolbar = (label, choices) => `<div class="kv-pick" role="toolbar" aria-label="${label}" hidden>${choices.map(([key, text], index) => `<button class="kv-btn sm" type="button" data-c="${key}" aria-pressed="${index === 0}">${text}</button>`).join("")}</div>`;

const SHORT = [
  ["What turns black?", "5daf44e5", "Dipped in hot fort earth and sal ammoniac, the zinc alloy turns black and the silver keeps its colour.", "fig-bath"],
  ["What is the metal?", "ba429e0f", "Sixteen parts of zinc to one of copper, by the census and the GI papers.", "fig-ruler"],
  ["Why any copper?", "50559522", "The black forms on zinc with 2 to 10 per cent copper, and not on pure zinc or on brass.", "fig-bath"],
  ["What is the black?", "4d03f226 9f1f3308 3021ebdb", "Three teams give three answers: tiny needles that swallow light, a finely spread zinc oxide, or two oxides of copper.", "fig-three-answers"],
  ["Why the fort’s earth?", "6dbcdd56", "A Bidar master wants it from deep in the fort’s old buildings, where neither sun nor rain has reached for hundreds of years."],
  ["How does the silver stay?", "1bbc056a", "The wire is held on the cut line with a flat chisel, and hammered in.", "fig-groove"],
  ["How old is it?", "04dbc628", "Tradition says the 15th century; no document has been found from before the middle of the 17th."],
  ["Who still makes it?", "a6519d3a", "One maker reckons that 40 to 50 active artisans are left."]
];

const STEPS = [["all", "All the words"], ["name", "The name"], ["mould", "Casting"], ["cut", "Drawing and cutting"], ["silver", "The silver"], ["kind", "Kinds of work"], ["bath", "The bath"], ["thing", "Objects and patterns"]];
const TERMS = [
  ["name", "bidri", "018cccdc", "From Bidar, the city; and Bidar, it is said, from <i>bidiru</i>, bamboo.", ["ಬಿದ್ರಿ ಕಲೆ", "bidri art, the title of Rehaman Patel’s Kannada book of 2016"]],
  ["name", "bidar", "28ff8d15", "Damascene-work, in a glossary of northern India’s trades."],
  ["name", "koftgari", "4d1b5bf2", "What one newspaper says bidri is called locally."],
  ["name", "koftagiri", "8c78c802", "One paper’s word for the damascene work it counts bidri among."],
  ["mould", "darza", "f5e0939c", "The hollow iron frame that holds the clay of the mould."],
  ["cut", "kalam", "3955c079", "The sharp iron point that draws the design on the metal."],
  ["cut", "chilne-ki-kalam", "ba123671", "The chisel for chasing."],
  ["cut", "khodna", "31b59f80", "To engrave the line to its full depth."],
  ["silver", "pautha", "ec261a6d", "Also <i>tarpatti</i>: the steel plate of small holes that thins the wire."],
  ["silver", "bithana", "1bbc056a", "To make sit: hammering the wire into its groove."],
  ["silver", "tagadu", "c10a3994", "Lifting silver leaf into the empty places, often a student’s job.", ["ತಗಡಿನ", "as the same book prints it"]],
  ["silver", "pardashkari", "91b1f0f5", "Fine detail over the silver. One master says it was <i>prakashkari</i>, from <i>prakash</i>, light."],
  ["kind", "tarkashi", "5f0c9141", "Inlay with wire: Persian <i>tar</i>, wire, and <i>kashidan</i>, to draw."],
  ["kind", "tehnishan", "15c54b33", "Inlay sunk flush: Persian <i>teh</i>, below, and <i>nishan</i>, mark. Also <i>teh nashin</i> and <i>tainishan</i>."],
  ["kind", "zarnishan", "1461a76f", "A pattern slightly raised. <i>Zar</i> is gold, though most of it is silver."],
  ["kind", "zarbuland", "5fb19dde", "High relief, one of five kinds the census lists."],
  ["kind", "aftabi", "a5b01cfb", "Silver for the background, the pattern left dark: from <i>aftab</i>, sun."],
  ["kind", "Ganga-Jamuna", "f88ce472", "Copper and silver on one piece."],
  ["bath", "navsadar", "65628841", "Sal ammoniac, ammonium chloride, the salt that goes in with the earth."],
  ["thing", "farshi", "4089928d", "The flat-bottomed huqqa: from <i>farsh</i>, carpet."],
  ["thing", "chilam, mohnal", "309a7c8c", "A huqqa’s fire cup, and its mouthpiece."],
  ["thing", "sailabchi", "1a63600b", "The wide-rimmed basin that catches the water when hands are washed."],
  ["thing", "phooljhadi", "0a27a0f7", "Star work, the best known pattern in wire."],
  ["thing", "kairi, mahi-pusht", "71a0c8f9", "Mango shapes, and fish scale."]
];

const TERM_HOMES = { "018cccdc": "fig-pandan", "5f0c9141": "fig-five", "15c54b33": "fig-five", "1461a76f": "fig-five", "a5b01cfb": "fig-aftabi" };

const ASK = [
  ["Is it real silver?", "54d37743", "The quality mark set for Hyderabad’s bidri asked for silver at least 96 per cent pure."],
  ["Is the black a paint?", "5daf44e5", "No. The metal itself turns black, in a hot bath of fort earth and sal ammoniac.", "fig-bath"],
  ["Will it rust?", "1f5aa2b2", "The black holds up fairly well, but damp storage raises grey and white blisters that can lift the inlay."],
  ["How do I clean it?", "c167eae7", "One care note says silver polish on the silver, then pure vegetable oil rubbed over the whole."],
  ["May I wash it?", "0bfaf08e", "Water can mark it: a short time in water left white corrosion on one bidri disc, though not on a box that may have been waxed."],
  ["Is there lead in it?", "2deab667", "In some pieces: lead, tin or iron turns up in some of the alloys tested."],
  ["Is it ever gold?", "e0737219", "Rarely. The census found gold inlay still practised, but little used, for its cost."],
  ["Do they really taste the earth?", "6dd28125", "Yes, they say, for a sharp taste that tells the right kind."],
  ["Is there fake bidri?", "65741968", "Yes. Fakes have been made and sold in Hyderabad, and the makers fear them."],
  ["Is it made only in Bidar?", "f75f262e", "No. Bidar and Hyderabad are named together as its chief centres today."],
  ["Do women make it?", "328b9142", "Yes, though few: just over 6 per cent of 144 artisans who answered a survey in Bidar."],
  ["Is it still made?", "10fb8ecb", "Yes. At Bidar’s Bidri colony, people as old as 80 work about twelve hours a day."]
];

const GROUPS = [["all", "All"], ["start", "Beginnings"], ["metal", "The metal"], ["bath", "The bath and the black"], ["bench", "The bench"], ["now", "The makers now"]];
const DIFFER = [
  { group: "start", q: "Who brought it?", say: ["04fbf245 368f6cb3 0c8794ac e9fd2514", "Iran by way of Ajmer, Iraq, Persia and Syria, or the Moguls: each account has its own road."], settle: "A dated piece, or a document, from before the 17th century.",
    reads: [["From Iran, by Ajmer", "04fbf245", 0], ["From Iraq, about 900 years ago", "368f6cb3", 1], ["Persian and Syrian artisans", "0c8794ac", 0], ["The Moguls", "e9fd2514", 0]] },
  { group: "start", q: "Under which king?", say: ["ad7f6717 6922b472", "Two Bahmani kings are named, and their reigns follow one another."], settle: "An inscription or an order that names the king and the craft.",
    reads: [["Ahmed Shah, 1422 to 1436", "ad7f6717", 1], ["Alauddin Ahmad II, 1436 to 1458", "6922b472", 0], ["Ahmed Shah, but 400 years ago", "5774404a", 0]] },
  { group: "start", q: "What is the first sure sign of it?", say: ["e5f363ac 60eb8e0e 04dbc628", "A painting of about 1625, a book of 1759, or a document of the middle of the 17th century."], settle: "Agreement on what counts: a picture, a piece or a word.",
    reads: [["A painting of about 1625", "e5f363ac", 0], ["A Persian history of 1759", "60eb8e0e", 0], ["Nothing on paper before the mid-17th century", "04dbc628", 1], ["Pieces of the early 17th century", "f8eff1d0", 0]] },
  { group: "start", q: "What is the work called?", say: ["8c78c802 4d1b5bf2 28ff8d15", "Koftagiri in a paper, koftgari in a newspaper, damascene-work in a glossary of northern India’s trades."], settle: "Asking at the benches in Bidar, and writing the word down as it is said.",
    reads: [["Koftagiri", "8c78c802", 0], ["Koftgari", "4d1b5bf2", 0], ["Bidar, for damascene-work", "28ff8d15", 1]] },
  { group: "metal", q: "How much copper?", say: ["ba429e0f b0a25287 91516d2c 0dcab299", "Most give about one part in seventeen; museum tests found from 2 to 10 per cent, one writer says 12, and an account of 1813 calls the metal tin."], settle: "More old pieces tested, with their towns and dates known.",
    reads: [["One part in seventeen", "ba429e0f", 3], ["From 2 to 10 per cent", "b0a25287", 0], ["Twelve per cent, and lead", "91516d2c", 0], ["Mostly tin", "0dcab299", 0]] },
  { group: "metal", q: "How hot is the melt?", say: ["2931b0bd fe3ef7ee", "One workshop account says 800F; a laboratory heated the same mixture to 1200 °C."], settle: "A thermometer in a Bidar crucible.",
    reads: [["800F", "2931b0bd", 1], ["1200 °C", "fe3ef7ee", 1, [["1200oC", "1200°C"], ["1083oC", "1083°C"], ["420oC", "420°C"], ["pint", "point"]]]] },
  { group: "bath", q: "How hot is the bath?", say: ["8fd7c6e4 3e2dd201 10cd9edd", "About 80 degrees, 110 to 150 °C, or no heat at all."], settle: "The same alloy dipped at each heat, in the same earth.",
    reads: [["About 80 degrees", "8fd7c6e4", 0, [["80oC", "80°C"]]], ["From 110 to 150 °C", "3e2dd201", 0], ["Boiling, or cold and slow", "10cd9edd", 1]] },
  { group: "bath", q: "How long is the dip?", say: ["3ee77244 88ce11ec", "At once in a laboratory’s made-up bath; about a minute in one Bidar workshop’s mud."], settle: "A clock at the workshop bath, on pieces of one size.",
    reads: [["At once", "3ee77244", 0], ["About a minute", "88ce11ec", 1], ["Twenty-four seconds, in a test", "1ff7f764", 0]] },
  { group: "bath", q: "What is the black?", say: ["9f1f3308 3021ebdb 4d03f226", "A zinc oxide, two copper oxides, or no black substance at all."], settle: "One set of pieces, seen by all three methods.",
    reads: [["A finely spread zinc oxide", "9f1f3308", 1], ["Two oxides of copper", "3021ebdb", 1], ["The shape and size of the particles", "4d03f226", 0]] },
  { group: "bath", q: "How thick is it?", say: ["a54d3409 2e906c8d 5704d0a9", "Half a micrometre, about three, or from three to ten."], settle: "The same cut made through several pieces, old and new.",
    reads: [["About 0.5 micrometres", "a54d3409", 1], ["About 3 micrometres", "2e906c8d", 3], ["From three to ten micrometres", "5704d0a9", 0, [["cross- section", "cross-section"]]]] },
  { group: "bath", q: "Does it have to be the fort’s earth?", say: ["69eaefa4 9373be2b acb14b0f", "Several sources say it must; a thesis that made the black without it says the clay hardly matters."], settle: "Pieces from both baths, set side by side for years.",
    reads: [["Only the fort’s", "69eaefa4", 2], ["The clay is not crucial", "9373be2b", 0]] },
  { group: "bath", q: "Why is that earth rich?", say: ["6dbcdd56 49b157d5", "A master says neither sun nor rain has reached it; a thesis points to a latrine."], settle: "Earth from inside and outside the old walls, tested for nitrate.",
    reads: [["Shelter from sun and rain", "6dbcdd56", 0], ["A latrine nearby", "49b157d5", 0]] },
  { group: "bath", q: "What goes on with the earth?", say: ["65628841 b68da6b4 ed275586", "Sal ammoniac alone, or with saltpetre, salt and even copper sulphate; one catalogue leaves the earth out."], settle: "The vessel of a working bath, tested.",
    reads: [["Sal ammoniac", "65628841", 0], ["Four salts with the mud", "b68da6b4", 0], ["No earth: rape seed oil and charcoal", "ed275586", 1]] },
  { group: "bench", q: "Which oil at the end?", say: ["fa19c799 7368f3d0 28e9ca86", "Groundnut in the GI papers, groundnut or coconut in a Kannada book, coconut in a laboratory."], settle: "Asking at each bench in Bidar.",
    reads: [["Groundnut", "fa19c799", 0], ["Groundnut or coconut", "7368f3d0", 0], ["Coconut", "28e9ca86", 1]] },
  { group: "bench", q: "How many steps?", say: ["ba8947ff abcda45b", "Thirty-six in one newspaper; a paper says four, and lists three."], settle: "One piece followed from ingot to polish.",
    reads: [["Thirty-six", "ba8947ff", 0], ["Four, with three listed", "abcda45b", 0]] },
  { group: "bench", q: "Is zarnishan the same as zarbuland?", say: ["81efeb0d 5fb19dde", "The GI papers join them as one kind; the census keeps them apart, low relief and high."], settle: "Pieces named by the people who made them.",
    reads: [["One kind", "81efeb0d", 1], ["Two kinds", "5fb19dde", 0]] },
  { group: "now", q: "How many makers are left?", say: ["e8903357 b95c4c9e 3af5f29f b45d0bdb a6519d3a", "Between 40 and 250, as five people and papers count."], settle: "A count that says who it counts.",
    reads: [["Some 200, in 2011", "e8903357", 0], ["150 to 160, in 2021", "b95c4c9e", 0], ["About 150 registered, in 2022", "3af5f29f", 0], ["Only 250, in 2023", "b45d0bdb", 0], ["40 to 50 active, in 2026", "a6519d3a", 1]] },
  { group: "now", q: "Do many women work at it?", say: ["20899dc7 328b9142", "Many, says a newspaper; about one in sixteen, says a survey."], settle: "A count that takes in work done at home.",
    reads: [["Many", "20899dc7", 0], ["6.25 per cent", "328b9142", 0, [["isengaging", "is engaging"]]]] },
  { group: "now", q: "When did the GI come?", say: ["b052bd5c c0cafbbf", "January 2006 on the registry’s certificate; the beginning of 2008 in an article."], settle: "The registry’s certificate settles it.",
    reads: [["In 2006", "b052bd5c", 0], ["In 2008", "c0cafbbf", 0]] },
  { group: "now", q: "Where is it made today?", say: ["f75f262e", "Two chief centres among others, or two and no more."], settle: "A visit to the towns that once made it.",
    reads: [["Two of the chief centres", "f75f262e", 0], ["Only two", "f75f262e", 1]] },
  { group: "now", q: "How many have gum disease?", say: ["0e9c5316 5d5c72db", "One paper gives two totals: 96 per cent in its results, 92.1 in its discussion."], settle: "A word from the paper’s authors.",
    reads: [["96 per cent", "0e9c5316", 1], ["92.1 per cent", "5d5c72db", 0]] }
];

const QUIZ = [
  { file: "black-flowers-on-silver-lacma-468", size: [468, 616], at: [160, 150, 130], from: "fig-aftabi", q: "A pale ground and a black flower. Which part is the silver?", say: ["The flower", "*The ground", "Both"], id: "da08c645", text: "In aftabi work the silver covers the ground and the design is left in black." },
  { file: "star-net-detail-960", size: [960, 641], at: [320, 290, 120], from: "fig-motifs", q: "The best known design in wire alone. What is it called?", say: ["*Phooljhadi, star work", "Mahi-pusht, fish scale", "Kairi, the mango"], id: "0a27a0f7", text: "Phooljhadi, also called star work, is the best known of the wire designs." },
  { file: "huqqa-base-brass-plants-honolulu-960", size: [960, 1040], at: [330, 800, 170], from: "fig-brass", q: "Yellow leaves among the silver. When did brass go out of favour?", say: ["*About 1700 to 1725", "About 1850", "In the 1960s"], id: "cc917b24", text: "Brass was favoured at first; silver took its place around 1700 to 1725." },
  { file: "wire-meets-tile-detail-960", size: [960, 617], at: [500, 390, 150], from: "fig-groove", q: "The wire is in and the chisel stands on it. What keeps the wire there?", say: ["Glue", "Solder", "*Hammer blows"], id: "0be170f7", text: "Wire is laid into the cut, sheet is trimmed to its shape, and both are gently hammered in." },
  { file: "fish-plate-lucknow-lacma-960", size: [960, 969], at: [484, 495, 150], from: "fig-pad", q: "Two fish, nose to tail. Which town made fish its own ornament?", say: ["Bidar", "*Lucknow", "Hyderabad"], id: "64616ba3", text: "Boxes shaped as fish come from Lucknow and Bidar both; fish as ornament belongs to Lucknow." },
  { file: "piece-after-bath-rolla-316", size: [316, 372], at: [128, 285, 62], from: "fig-bath", q: "Straight from the mud. A visitor timed another piece in it: how long to go black?", say: ["*About a minute", "A night", "Four days"], id: "88ce11ec", text: "Rasheed Qadri put a dull grey vase into boiling mud, stirred, and lifted it out black about a minute later." },
  { file: "salver-lost-silver-detail-580", size: [580, 440], at: [380, 262, 110], from: "fig-ageing", q: "The wires stop at a bare patch. What does Chennai’s museum put lost inlay back with?", say: ["Hot wax", "*Acrylic resin", "New solder"], id: "bf738891", text: "The Government Museum in Chennai says to refit lost inlay with acrylic resin, and to store the piece dry." },
  { file: "huqqa-base-poppies-lacma-960", size: [960, 1104], at: [470, 860, 220], from: "fig-huqqa", q: "A flat foot, made to stand on the floor. Its name, farshi, comes from the Persian for what?", say: ["A bell", "A poppy", "*A carpet"], id: "4089928d", text: "Farshi is from farsh, the Persian word for carpet." }
];

const quoted = (text, repairs = []) => repairs.reduce((out, [from, to]) => {
  if (!out.includes(from)) throw new Error(`"${from}" is not in the quote`);
  return out.replace(from, `[${to}]`);
}, escape(text.replace(/\s+/g, " ").trim()));
const byline = (citation) => {
  const source = held.sources[citation.sourceId];
  const given = titles[source.url] ?? {};
  const title = (given.title ?? source.title).replace(/\s+/g, " ").trim();
  const year = given.year ?? source.year;
  return escape([title, year && !title.includes(String(year)) ? String(year) : "", citation.locator.split(";")[0]].filter(Boolean).join(", "));
};
const reading = ([claim, id, index, repairs]) => {
  const citation = fact(id).citations[index];
  if (!citation) throw new Error(`${id} has no quote ${index}`);
  return `<li><p class="dr-v">${claim}</p><blockquote${/[\u0c80-\u0cff]/.test(citation.quote) ? ' lang="kn" data-script="Knda"' : ""}><p>${quoted(citation.quote, repairs)}</p></blockquote><p class="dr-by">${byline(citation)}</p></li>`;
};
const card = (one, index) => {
  const drawn = [...new Set(one.reads.map((read) => home(read[1])).filter(Boolean))];
  const rest = one.reads.slice(1);
  return `<article class="dr-card" data-group="${one.group}" aria-labelledby="fig-differ-${index}"><h4 class="dr-q" id="fig-differ-${index}">${one.q}</h4><p class="dr-s">${cite(...one.say)}</p><details class="dr-more"><summary>${one.reads.length} readings, word for word</summary><ol>${[one.reads[0], ...rest].map(reading).join("")}</ol></details><p class="dr-e"><b>What would settle it.</b> ${one.settle}</p><p class="dr-f">${drawn.map((id) => `<a class="kv-figref inline" href="#${id}" data-fig-ref></a>`).join(" ")}</p></article>`;
};
const ids = (list) => [...new Set(list.join(" ").split(" "))].join(" ");

const script = (id, item, toolbarHost, noun) => {
  const model = readFileSync(join(PAGE, "figures/fig-ruler.js"), "utf8");
  const pick = model.slice(model.indexOf("  function pick("), model.indexOf("  var box ="));
  writeFileSync(join(PAGE, `figures/${id}.js`), `BP.figure('${id}', function (fig, kit) {
  'use strict';
${pick}  var bar = fig.querySelector('${toolbarHost}');
  var items = Array.prototype.slice.call(fig.querySelectorAll('${item}'));
  if (!bar || !items.length) return;
  pick(bar, function (choice) {
    var shown = items.filter(function (one) {
      one.hidden = choice !== 'all' && one.getAttribute('data-group') !== choice;
      return !one.hidden;
    }).length;
    kit.say(shown + (shown === 1 ? ' ${noun[0]}' : ' ${noun[1]}') + ' shown.');
  });
});
`);
};
script("fig-terms", ".tm > div", '[role="toolbar"]', ["word", "words"]);
script("fig-differ", ".dr-card", '[role="toolbar"]', ["question", "questions"]);

const languages = figure({ id: "fig-languages", title: "The page in eight sentences", facts: ids(SHORT.map((one) => one[1])),
  dek: "One question from each part of the page, and the shortest true answer to it.",
  body: `<ol class="ei">${SHORT.map(([q, id, text, at]) => `<li><h4>${q}</h4><p>${cite(id, text)} ${link(id.split(" ")[0], at)}</p></li>`).join("")}</ol>` });
const terms = figure({ id: "fig-terms", title: "The bench’s words", script: true, facts: ids(TERMS.map((one) => one[2])),
  dek: "In the order of the work, not the alphabet. Each is spelled as its source spells it.",
  body: `${toolbar("Show the words of one step", STEPS)}<dl class="tm">${TERMS.map(([step, term, id, text, own]) => `<div data-group="${step}"><dt>${term}${own ? `<span class="tm-k"><bdi lang="kn" data-script="Knda">${own[0]}</bdi> ${own[1]}</span>` : ""}</dt><dd>${cite(id, text)} ${link(id, TERM_HOMES[id])}</dd></div>`).join("")}</dl>` });
const ask = figure({ id: "fig-ask", title: "Questions people ask", facts: ids(ASK.map((one) => one[1])),
  dek: "Twelve, each with one answer and the figure it comes from.",
  body: `<div class="qa">${ASK.map(([q, id, text, at]) => `<details><summary>${q}</summary><p>${cite(id, text)} ${link(id, at)}</p></details>`).join("")}</div>` });

const loupe = ({ file, size: [w, h], at: [x, y, r] }, index) => {
  const k = 100 / r;
  return `<svg class="qz-l" viewBox="0 0 208 208" aria-hidden="true" focusable="false"><defs><clipPath id="fig-quiz-c${index}"><circle cx="104" cy="104" r="100"/></clipPath></defs><circle class="qz-g" cx="104" cy="104" r="100"/><g clip-path="url(#fig-quiz-c${index})"><image data-href="/monographs/bidriware/img/${file}.jpg" x="${(104 - x * k).toFixed(1)}" y="${(104 - y * k).toFixed(1)}" width="${(w * k).toFixed(1)}" height="${(h * k).toFixed(1)}"/></g><circle class="qz-r" cx="104" cy="104" r="100"/></svg>`;
};
const quiz = figure({ id: "fig-quiz", title: "Eight looks through a loupe", script: true, facts: ids(QUIZ.map((one) => one.id)),
  dek: "Each circle is a close view from a photograph already on this page. Look first, then choose. The answer opens under it, with its source.",
  body: `<ol class="qz-list">${QUIZ.map((one, index) => `<li class="qz">${loupe(one, index)}<div class="qz-b"><p class="qz-q" id="fig-quiz-q${index}"><b>${index + 1}</b> ${one.q}</p><div class="qz-o" role="toolbar" aria-labelledby="fig-quiz-q${index}">${one.say.map((text) => `<button class="kv-btn sm" type="button" aria-pressed="false"${text.startsWith("*") ? " data-ok" : ""}>${text.replace("*", "")}</button>`).join("")}</div><details class="qz-a"><summary>The answer</summary><p><b>${one.say.find((text) => text.startsWith("*")).slice(1)}.</b> ${cite(one.id, one.text)} The picture is from ${link(one.id, one.from)}.</p></details></div></li>`).join("")}</ol><p class="qz-t" data-tally hidden></p>` });

const readingCss = `
#reading a[data-fig-ref] { white-space: nowrap; }
#fig-languages .ei { display: grid; gap: var(--space-5) var(--space-6); counter-reset: ei; }
#fig-languages .ei li { counter-increment: ei; display: grid; grid-template-columns: 44px minmax(0, 1fr); grid-template-rows: auto 1fr; column-gap: var(--space-3); }
#fig-languages .ei li::before { content: counter(ei); display: grid; place-items: center; grid-row: 1 / span 2; width: 44px; height: 44px; background: var(--dye-bidri-black); color: var(--dye-bidri-silver); border: 2px solid var(--dye-bdr-card); font: 400 1.25rem/1 var(--font-headline); font-variant-numeric: lining-nums; }
#fig-languages .ei h4 { font: 600 var(--text-label)/1.4 var(--font-ui); color: var(--ink-2); }
#fig-languages .ei p { font: 400 var(--text-body)/1.45 var(--font-reading); color: var(--ink-1); }
#fig-terms .kv-pick { margin-bottom: var(--space-5); }
#fig-terms .tm { display: grid; }
#fig-terms .tm > div { display: grid; gap: 2px var(--space-5); align-content: start; padding-block: var(--space-3); border-top: 1px solid var(--rule); }
#fig-terms .tm > div[hidden] { display: none; }
#fig-terms dt { font: italic 400 var(--text-body)/1.35 var(--font-reading); color: var(--ink-1); }
#fig-terms dd { font: 400 var(--text-body-sm)/1.5 var(--font-reading); color: var(--ink-1); }
#fig-terms .tm-k { display: block; margin-top: 2px; font: 400 var(--text-label)/1.5 var(--font-ui); color: var(--ink-2); }
#fig-terms .tm-k bdi { font-size: 1.35em; margin-inline-end: 4px; color: var(--ink-1); }
#fig-ask .qa { display: grid; column-gap: var(--space-6); align-items: start; }
#fig-ask details { border-top: 1px solid var(--rule); }
#fig-ask summary { display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); min-height: 48px; font: 500 var(--text-ui-lg)/1.35 var(--font-ui); color: var(--indigo); cursor: pointer; list-style: none; }
#fig-ask summary::-webkit-details-marker { display: none; }
#fig-ask summary::after { content: ""; flex: none; width: 9px; height: 9px; margin-inline-end: 4px; border-inline-end: 2px solid currentColor; border-block-end: 2px solid currentColor; transform: rotate(45deg); }
#fig-ask details[open] summary::after { transform: rotate(-135deg); }
#fig-ask details p { padding-bottom: var(--space-4); font: 400 var(--text-body-sm)/1.5 var(--font-reading); color: var(--ink-1); }
#fig-quiz .qz-list { display: grid; gap: var(--space-6); }
#fig-quiz .qz { display: grid; gap: var(--space-3) var(--space-4); align-content: start; }
#fig-quiz .qz-l { width: 200px; height: 200px; }
#fig-quiz .qz-g { fill: var(--dye-bdr-card); }
#fig-quiz .qz-r { fill: none; stroke: var(--dye-bdr-line); stroke-width: 5; }
#fig-quiz .qz-q { font: 400 var(--text-body)/1.45 var(--font-reading); color: var(--ink-1); }
#fig-quiz .qz-q b { margin-inline-end: 4px; font: 480 var(--text-h4)/1 var(--font-headline); font-variant-numeric: lining-nums; }
#fig-quiz .qz-o { display: flex; flex-wrap: wrap; gap: var(--space-2); margin-top: var(--space-3); }
#fig-quiz .qz-o button { min-height: var(--target); }
#fig-quiz .qz-o button[aria-pressed="true"] { border-color: var(--ink-1); border-width: 2px; }
#fig-quiz .done .qz-o [data-ok] { border-color: var(--indigo); background: var(--indigo-wash); color: var(--indigo-hover); }
#fig-quiz .qz-a summary { min-height: 44px; display: flex; align-items: center; font: 500 var(--text-ui)/1.3 var(--font-ui); color: var(--indigo); cursor: pointer; }
#fig-quiz .qz-a p { font: 400 var(--text-body-sm)/1.5 var(--font-reading); color: var(--ink-1); }
#fig-quiz .qz-t { margin-top: var(--space-5); font: 480 var(--text-h4)/1.3 var(--font-headline); color: var(--ink-1); }
@media (min-width: 640px) {
#fig-quiz .qz { grid-template-columns: 180px minmax(0, 1fr); }
#fig-quiz .qz-l { width: 180px; height: 180px; }
#fig-ask .qa { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 768px) {
#fig-languages .ei { grid-template-columns: repeat(2, minmax(0, 1fr)); }
#fig-terms .tm { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: var(--space-6); }
}
@media (min-width: 1200px) {
#fig-quiz .qz-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
#fig-terms .tm { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media print {
#fig-quiz .qz-a::details-content { content-visibility: visible; display: block; }
#fig-ask details::details-content { content-visibility: visible; display: block; }
}`;
writeFileSync(join(CHAPTERS, "20-reading.html"), `<section class="kv-ch" id="reading" data-label="Reading tools" data-rail="Reading" aria-labelledby="reading-h">
<style>
${common("reading")}${readingCss.trim()}
</style>
<div class="kv-wrap kv-chapter">
<div class="spread">
<div class="rail"><span class="numeral" data-ch-no></span></div>
<div class="main">
<p class="chapter-no in-main">Chapter <span data-ch-no></span></p>
<h2 class="t-h2" id="reading-h">Reading tools</h2>
<p class="t-lede">The page in short, its words, the questions a visitor brings to the shop, and a last look at the pieces with their names taken off.</p>
</div>
</div>
${languages}
${terms}
${ask}
${quiz}
</div>
</section>
`);

const differCss = `
#differ-h { margin-block: var(--space-7) 0; }
#differ .spread + .spread { margin-top: 0; }
#fig-differ { margin-top: var(--space-4); }
#fig-differ .kv-pick { display: flex; flex-wrap: wrap; gap: var(--space-2); margin-bottom: var(--space-5); }
#fig-differ .kv-pick[hidden] { display: none; }
#fig-differ .kv-pick button { min-height: var(--target); }
#fig-differ .kv-pick [aria-pressed="true"] { border-color: var(--indigo); background: var(--indigo-wash); color: var(--indigo-hover); }
#fig-differ .dr { display: grid; gap: var(--space-5) var(--space-5); align-items: start; }
#fig-differ .dr-card { min-width: 0; padding-top: var(--space-3); border-top: 2px solid var(--madder); }
#fig-differ .dr-card[hidden] { display: none; }
#fig-differ .dr-q { font: 400 1.25rem/1.3 var(--font-headline); color: var(--ink-1); }
#fig-differ .dr-s { margin-top: var(--space-2); font: 400 var(--text-body-sm)/1.5 var(--font-reading); color: var(--ink-1); }
#fig-differ summary { display: flex; align-items: center; gap: var(--space-2); min-height: 44px; font: 500 var(--text-ui)/1.3 var(--font-ui); color: var(--indigo); cursor: pointer; list-style: none; }
#fig-differ summary::-webkit-details-marker { display: none; }
#fig-differ summary::before { content: ""; flex: none; width: 8px; height: 8px; border-inline-end: 2px solid currentColor; border-block-end: 2px solid currentColor; transform: rotate(-45deg); }
#fig-differ details[open] summary::before { transform: rotate(45deg); }
#fig-differ li + li::before { content: ""; display: block; height: 8px; margin-block: var(--space-3); background: repeating-linear-gradient(135deg, var(--chart-differ) 0 1.25px, transparent 1.25px 6px); }
#fig-differ .dr-v { font: 600 var(--text-ui)/1.4 var(--font-ui); color: var(--ink-1); }
#fig-differ blockquote { margin-top: 2px; font: italic 400 var(--text-body-sm)/1.5 var(--font-reading); color: var(--ink-1); overflow-wrap: anywhere; }
#fig-differ blockquote[data-script="Knda"] { font: normal 400 var(--text-body-sm)/1.8 var(--font-knda-reading); }
#fig-differ blockquote p::before { content: "\\201C"; }
#fig-differ blockquote p::after { content: "\\201D"; }
#fig-differ .dr-by { margin-top: 2px; font: 400 var(--text-label)/1.4 var(--font-ui); color: var(--ink-3); overflow-wrap: anywhere; }
#fig-differ .dr-e { margin-top: var(--space-2); font: 400 var(--text-label)/1.5 var(--font-ui); color: var(--ink-2); }
#fig-differ .dr-e b { font-weight: 600; color: var(--ink-1); }
#fig-differ .dr-f { display: flex; flex-wrap: wrap; gap: 0 var(--space-3); margin-top: var(--space-1); font: 500 var(--text-label)/1.5 var(--font-ui); }
#fig-differ .dr-f a { font: inherit; }
@media (min-width: 768px) {
#fig-differ .dr { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 1200px) {
#fig-differ .dr { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media print {
#fig-differ .dr-card[hidden] { display: block; }
#fig-differ details::details-content { content-visibility: visible; display: block; }
}`;
const differ = figure({ id: "fig-differ", title: `${DIFFER.length} questions this craft has not agreed on`, script: true,
  facts: ids(DIFFER.flatMap((one) => [one.say[0], ...one.reads.map((read) => read[1])])),
  dek: "Every reading is in its source’s own words; a word its copy garbles is set right in square brackets.",
  body: `${toolbar("Show the questions of one part", GROUPS)}<div class="dr">${DIFFER.map(card).join("")}</div>` });
writeFileSync(join(CHAPTERS, "21-differ.html"), `<section class="kv-part kv-ch-part" id="differ" data-label="Where the sources differ" data-rail="Differ" aria-labelledby="differ-h">
<style>
${differCss.trim()}
</style>
<div class="spread"><div class="main"><h3 class="t-h3" id="differ-h">Where the sources differ</h3></div></div>
${differ}
</section>
`);
console.log(`${SHORT.length} sentences, ${TERMS.length} words, ${ASK.length} questions, ${DIFFER.length} disputes with ${DIFFER.reduce((sum, one) => sum + one.reads.length, 0)} readings`);
console.log(`home taken from data-facts or the storyboard, not from a citing sentence: ${[...new Set(guessed)].join(", ") || "none"}`);
