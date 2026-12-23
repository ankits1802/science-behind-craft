import { fileURLToPath } from "node:url";

const USAGE = "usage: node nodule.mjs [--width 300] [--x 0] [--y 0] [--detail full|small|tiny] [--prefix n]";
const LAYERS = [
  ["rind", 1], ["d", 0.965], ["l", 0.945], ["m", 0.925], ["l", 0.872], ["d", 0.86], ["m", 0.848], ["h", 0.82], ["l", 0.79], ["o", 0.772],
  ["h", 0.745], ["h", 0.72], ["l", 0.7], ["d", 0.688], ["l", 0.67], ["o", 0.655], ["h", 0.63], ["h", 0.6], ["h", 0.57], ["m", 0.545], ["l", 0.525], ["d", 0.505], ["l", 0.492],
  ["o", 0.47], ["h", 0.44], ["h", 0.405], ["h", 0.37], ["h", 0.335], ["l", 0.3], ["o", 0.285], ["h", 0.25], ["l", 0.2], ["m", 0.182], ["d", 0.11], ["l", 0.092]
];
const fits = (kinds) => LAYERS.flatMap(([kind], at) => (kinds(kind, at) ? [at] : []));
const KEEP = {
  full: fits(() => true),
  small: fits((kind, at) => kind !== "h" && ![1, 5, 6, 13, 14, 19, 21, 22, 33, 34].includes(at)),
  tiny: [0, 3, 8, 9, 14, 15, 28, 29]
};
const POINTS = { full: 40, small: 22, tiny: 16 };
export const RATIO = 0.74;

function waves(angle, depth) {
  const skin = 0.05 * Math.sin(2 * angle + 0.7) + 0.035 * Math.sin(3 * angle + 2.1) + 0.014 * Math.sin(5 * angle + 0.4) + 0.009 * Math.sin(9 * angle + 1.3);
  const swell = 4 * depth * (1 - depth);
  const cusp = 0.085 * (0.5 - Math.abs(Math.sin(1.5 * angle + 0.9))) + 0.05 * (0.5 - Math.abs(Math.sin(2.5 * angle + 2.2)));
  const drift = 0.075 * Math.sin(angle + 0.4) + 0.045 * Math.sin(4 * angle + 2.6) + 0.02 * Math.sin(7 * angle + 5 * depth);
  return skin * (1 - 0.4 * depth) + swell * (cusp + drift);
}

function outline(scale, box, count) {
  const depth = 1 - scale;
  const middle = [box.x + box.width * (0.5 + 0.115 * depth), box.y + box.width * RATIO * (0.5 + 0.1 * depth)];
  const points = [];
  for (let at = 0; at < count; at += 1) {
    const angle = (2 * Math.PI * at) / count;
    const reach = scale * (1 + waves(angle, depth)) * 0.94;
    points.push([middle[0] + Math.cos(angle) * reach * box.width * 0.5, middle[1] + Math.sin(angle) * reach * box.width * RATIO * 0.5]);
  }
  return points;
}

const said = (value) => String(Math.round(value * 10) / 10);

function smooth(points) {
  const n = points.length;
  const at = (index) => points[(index + n) % n];
  let path = `M${said(points[0][0])} ${said(points[0][1])}C`;
  const parts = [];
  for (let index = 0; index < n; index += 1) {
    const [before, from, to, after] = [at(index - 1), at(index), at(index + 1), at(index + 2)];
    parts.push([from[0] + (to[0] - before[0]) / 6, from[1] + (to[1] - before[1]) / 6, to[0] - (after[0] - from[0]) / 6, to[1] - (after[1] - from[1]) / 6, to[0], to[1]].map(said).join(" "));
  }
  path += parts.join(" ");
  return `${path}Z`;
}

export function nodule({ width = 300, x = 0, y = 0, detail = "full", prefix = "n" } = {}) {
  const box = { x, y, width };
  return KEEP[detail].map((at) => {
    const [kind, scale] = LAYERS[at];
    return { kind, scale, path: smooth(outline(scale, box, POINTS[detail])), points: outline(scale, box, POINTS[detail]), name: `${prefix}-${kind}` };
  });
}

export function markup(options) {
  return nodule(options).map((layer) => `<path class="${layer.name}" d="${layer.path}"/>`).join("");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const chosen = {};
  for (let at = 2; at < process.argv.length; at += 2) {
    const name = process.argv[at].replace(/^--/, "");
    const value = process.argv[at + 1];
    if (!["width", "x", "y", "detail", "prefix"].includes(name) || value === undefined) {
      console.error(USAGE);
      process.exit(1);
    }
    chosen[name] = ["width", "x", "y"].includes(name) ? Number(value) : value;
  }
  console.log(markup(chosen));
}
