import { fileURLToPath } from "node:url";

const USAGE = "usage: node bead.mjs [--length 200] [--width 90] [--x 0] [--y 0] [--profile barrel|sphere|bicone|tube] [--bore 9] [--left 0.5] [--right 0.5] [--step 0] [--tilt 0] [--bands 13] [--prefix b]";
const PROFILES = {
  barrel: (t) => 0.46 + 0.54 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t), 2.2)), 0.7),
  sphere: (t) => Math.sqrt(Math.max(0, 1 - 0.93 * t * t)),
  bicone: (t) => 0.24 + 0.76 * (1 - Math.pow(Math.abs(t), 1.25)),
  tube: (t) => 0.86 + 0.14 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t), 6)), 0.5)
};
const STRIPES = [0.06, 0.085, 0.11, 0.118, 0.17, 0.235, 0.262, 0.272, 0.33, 0.352, 0.41, 0.42, 0.47, 0.545, 0.575, 0.584, 0.64, 0.668, 0.71, 0.72, 0.765, 0.82, 0.85, 0.858, 0.9, 0.925];
const said = (value) => String(Math.round(value * 10) / 10);
const polygon = (points) => `M${points.map(([x, y]) => `${said(x)} ${said(y)}`).join("L")}Z`;

export function radius(profile, t) {
  return PROFILES[profile](Math.max(-1, Math.min(1, t)));
}

export function bead({ length = 200, width = 90, x = 0, y = 0, profile = "barrel", bore = 9, left = 0.5, right = 0.5, step = 0, tilt = 0, bands = 13, prefix = "b" } = {}) {
  const half = width / 2;
  const middle = y + half;
  const reach = (px) => half * radius(profile, (2 * (px - x)) / length - 1);
  const along = Array.from({ length: 41 }, (_, at) => x + (length * at) / 40);
  const body = [...along.map((px) => [px, middle - reach(px)]), ...along.toReversed().map((px) => [px, middle + reach(px)])];
  const layers = [{ name: `${prefix}-body`, path: polygon(body) }];
  const stripe = (place, s) => x + length * (place + 0.05 * (0.5 - s * s) + 0.014 * Math.sin(2.7 * s + 0.8 + 2 * place) + 0.005 * Math.sin(7.3 * s + 9 * place));
  const side = (place) => Array.from({ length: 17 }, (_, at) => -1 + at / 8).map((s) => {
    const px = Math.max(x, Math.min(x + length, stripe(place, s)));
    return [px, middle + s * reach(px)];
  });
  for (let at = 0; at < Math.min(bands, STRIPES.length / 2); at += 1) {
    layers.push({ name: `${prefix}-band ${prefix}-band-${at % 2 ? "b" : "a"}`, path: polygon([...side(STRIPES[2 * at]), ...side(STRIPES[2 * at + 1]).toReversed()]) });
  }
  const hole = (from, depth, shift, lean) => {
    const start = from === "left" ? x : x + length;
    const sign = from === "left" ? 1 : -1;
    const end = start + sign * depth * length;
    const centre = (px) => middle + shift + lean * Math.abs(px - start);
    const lines = [];
    for (let px = start + sign * bore * 0.7; (end - px) * sign > bore * 0.3; px += sign * bore * 0.62) lines.push(`M${said(px)} ${said(centre(px) - bore / 2)}V${said(centre(px) + bore / 2)}`);
    return { path: polygon([[start, centre(start) - bore / 2], [end, centre(end) - bore / 2], [end, centre(end) + bore / 2], [start, centre(start) + bore / 2]]), lines: lines.join("") };
  };
  for (const [from, depth, shift, lean] of [["left", left, 0, tilt], ["right", right, step, 0]]) {
    if (depth <= 0) continue;
    const cut = hole(from, depth, shift, lean);
    layers.push({ name: `${prefix}-bore ${prefix}-bore-${from}`, path: cut.path });
    layers.push({ name: `${prefix}-ring ${prefix}-ring-${from}`, path: cut.lines });
  }
  layers.push({ name: `${prefix}-edge`, path: polygon(body) });
  return layers.filter((layer) => layer.path);
}

export function markup(options) {
  return bead(options).map((layer) => `<path class="${layer.name}" d="${layer.path}"/>`).join("");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const words = new Set(["profile", "prefix"]);
  const numbers = new Set(["length", "width", "x", "y", "bore", "left", "right", "step", "tilt", "bands"]);
  const chosen = {};
  for (let at = 2; at < process.argv.length; at += 2) {
    const name = process.argv[at].replace(/^--/, "");
    const value = process.argv[at + 1];
    if (value === undefined || !(words.has(name) || (numbers.has(name) && Number.isFinite(Number(value))) ) || (name === "profile" && !PROFILES[value])) {
      console.error(USAGE);
      process.exit(1);
    }
    chosen[name] = words.has(name) ? value : Number(value);
  }
  console.log(markup(chosen));
}
