#!/usr/bin/env node
const USAGE = `node grain.mjs --width 296 --height 160 --cell 16 [--x 0] [--y 0] [--kinds 3] [--seed 7] [--gap 0] [--prefix g] [--bounds]
Prints one <path class="g0" .../> for each kind of grain, to paste into a chapter's SVG.
The same seed cuts the same stone. --cell is the mean width of a grain in drawing units.
--gap draws each grain in by that much, so the joints show. --bounds adds one path of the joints alone.`;
const args = Object.fromEntries(process.argv.slice(2).join(" ").split("--").filter(Boolean).map((part) => {
  const [name, value] = part.trim().split(/\s+/);
  return [name, value === undefined ? true : /^-?[\d.]+$/.test(value) ? Number(value) : value];
}));
if (args.help || !args.width || !args.height || !args.cell) {
  console.log(USAGE);
  process.exit(args.help ? 0 : 1);
}
const { width, height, cell, x = 0, y = 0, kinds = 3, seed = 7, gap = 0, prefix = "g", bounds = false } = args;

let state = seed * 2654435761 >>> 0;
function random() {
  state = (state + 0x6d2b79f5) >>> 0;
  let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
  mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
  return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
}

const seeds = [];
const columns = Math.ceil(width / cell) + 2;
const rows = Math.ceil(height / cell) + 2;
for (let row = -1; row < rows; row += 1)
  for (let column = -1; column < columns; column += 1)
    seeds.push({
      px: (column + 0.5 + (row % 2 ? 0.25 : -0.25) + (random() - 0.5) * 0.85) * cell,
      py: (row + 0.5 + (random() - 0.5) * 0.85) * cell,
      kind: Math.floor(random() * kinds),
    });

function keepNearer(shape, own, other, inset) {
  const dx = other.px - own.px;
  const dy = other.py - own.py;
  const length = Math.hypot(dx, dy);
  const limit = length / 2 - inset;
  const depth = ([ax, ay]) => ((ax - own.px) * dx + (ay - own.py) * dy) / length - limit;
  const kept = [];
  shape.forEach((point, index) => {
    const next = shape[(index + 1) % shape.length];
    const here = depth(point);
    const there = depth(next);
    if (here <= 0) kept.push(point);
    if (here < 0 !== there < 0) {
      const share = here / (here - there);
      kept.push([point[0] + (next[0] - point[0]) * share, point[1] + (next[1] - point[1]) * share]);
    }
  });
  return kept;
}

function grain(own) {
  let shape = [[0, 0], [width, 0], [width, height], [0, height]];
  for (const other of seeds) {
    if (other === own || Math.hypot(other.px - own.px, other.py - own.py) > cell * 4) continue;
    shape = keepNearer(shape, own, other, gap / 2);
    if (shape.length < 3) return null;
  }
  return shape;
}

const round = (value) => Number(value.toFixed(1));
const outline = (shape) => `M${shape.map(([ax, ay]) => `${round(ax + x)} ${round(ay + y)}`).join("L")}Z`;
const cut = seeds.map((own) => ({ kind: own.kind, shape: grain(own) })).filter((entry) => entry.shape);
for (let kind = 0; kind < kinds; kind += 1)
  console.log(`<path class="${prefix}${kind}" d="${cut.filter((entry) => entry.kind === kind).map((entry) => outline(entry.shape)).join("")}"/>`);
if (bounds) console.log(`<path class="${prefix}-joints" d="${cut.map((entry) => outline(entry.shape)).join("")}"/>`);
