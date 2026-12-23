#!/usr/bin/env node
import { pathToFileURL } from "node:url";

const USAGE = `node slice.mjs --stage 1|2|3|turned|4|5|6 [--x 0] [--y 0] [--width 273] [--prefix sl] [--skin rough|worked|polished] [--grow 1] [--ghost] [--broken] [--outline] [--shut]
node slice.mjs --css "#making" [--prefix sl]
Prints one slab of stone, sawn out of a figure at chest height and seen from above and in front, to paste into a chapter's SVG.
The top is the cut face; the wall is the skin. The shape is ours, a plain torso with two arms. Height is width x 0.51.
--outline prints the bare top outlines alone. --ghost adds the block the slab came from. --broken moves the left arm off along a break.
--grow scales each body about its own middle, for a shape that is built up. --shut leaves the ornament out of stage 6.
--css prints the rules the paths need, scoped to a chapter or figure id. The slab holds dark stone, so lay it on --dye-mss-card.`;

const POINTS = 56;
const BLOCK = { width: 240, depth: 150, wall: 46, lean: 0.22, squash: 0.62 };
const FULL_WIDTH = BLOCK.width + BLOCK.lean * BLOCK.depth;
const mirror = (points) => points.map(([x, y]) => [BLOCK.width - x, y]).reverse();
const pair = (left, torso, middle) => ({ left, torso, right: mirror(left), middle });

const SHAPES = {
  1: pair([[0, 0], [72, 0], [72, 150], [0, 150]], [[72, 0], [168, 0], [168, 150], [72, 150]], { left: [36, 75], torso: [120, 75] }),
  2: pair([[12, 0], [72, 0], [72, 136], [46, 128], [12, 96]], [[72, 0], [168, 0], [168, 136], [148, 146], [92, 146], [72, 136]], { left: [40, 62], torso: [120, 75] }),
  3: pair([[16, 0], [72, 0], [72, 44], [61, 58], [61, 104], [50, 122], [30, 122], [16, 102]], [[72, 0], [168, 0], [168, 44], [171, 60], [168, 104], [148, 124], [92, 124], [72, 104], [69, 60], [72, 44]], { left: [42, 62], torso: [120, 70] }),
  turned: pair([[24, 62], [40, 54], [54, 62], [60, 80], [58, 100], [44, 114], [28, 110], [17, 90]], [[92, 48], [120, 42], [148, 48], [168, 66], [171, 88], [160, 112], [140, 124], [120, 121], [100, 124], [80, 112], [69, 88], [72, 66]], { left: [38, 84], torso: [120, 84] }),
};
const STAGES = {
  1: { shape: 1, skin: "rough", marks: "drawing" },
  2: { shape: 2, skin: "rough", marks: "saw" },
  3: { shape: 3, skin: "rough", marks: "pits" },
  turned: { shape: "turned", skin: "rough", marks: "pits" },
  4: { shape: "round", skin: "worked" },
  5: { shape: "round", skin: "polished" },
  6: { shape: "round", skin: "polished", marks: "ornament" },
};

const project = ([x, y]) => [x + BLOCK.lean * (BLOCK.depth - y), y * BLOCK.squash];

function alongRay(polygon, [mx, my], angle) {
  const [dx, dy] = [Math.cos(angle), Math.sin(angle)];
  let reach = 0;
  polygon.forEach(([ax, ay], index) => {
    const [bx, by] = polygon[(index + 1) % polygon.length];
    const [ex, ey] = [bx - ax, by - ay];
    const cross = dx * ey - dy * ex;
    if (Math.abs(cross) < 1e-9) return;
    const far = ((ax - mx) * ey - (ay - my) * ex) / cross;
    const share = ((ax - mx) * dy - (ay - my) * dx) / cross;
    if (far > reach && share >= -1e-9 && share <= 1 + 1e-9) reach = far;
  });
  return [mx + dx * reach, my + dy * reach];
}

const angles = Array.from({ length: POINTS }, (_, index) => (index * 2 * Math.PI) / POINTS);
const softened = (value) => Math.sign(value) * Math.abs(value) ** 0.86;

function roundBody(name) {
  if (name !== "torso") {
    const middle = name === "left" ? 38 : BLOCK.width - 38;
    return angles.map((angle) => [middle + 20 * softened(Math.cos(angle)), 84 + 25 * softened(Math.sin(angle))]);
  }
  return angles.map((angle) => {
    const x = 120 + 50 * softened(Math.cos(angle));
    const dip = Math.exp(-(((x - 120) / 17) ** 2));
    return [x, 84 + 38 * softened(Math.sin(angle)) - (Math.sin(angle) > 0 ? 5 : -6) * dip];
  });
}

export function bodies(shape) {
  if (shape === "round") return ["left", "torso", "right"].map((name) => ({ name, points: roundBody(name) }));
  const held = SHAPES[shape];
  const middles = { ...held.middle, right: [BLOCK.width - held.middle.left[0], held.middle.left[1]] };
  return ["left", "torso", "right"].map((name) => {
    const points = angles.map((angle) => alongRay(held[name], middles[name], angle));
    for (const corner of held[name]) {
      const gaps = points.map((point) => Math.hypot(point[0] - corner[0], point[1] - corner[1]));
      points[gaps.indexOf(Math.min(...gaps))] = corner;
    }
    return { name, points };
  });
}

const middleOf = (points) => [0, 1].map((axis) => points.reduce((sum, point) => sum + point[axis], 0) / points.length);
const grown = (points, share) => {
  const middle = middleOf(points);
  return points.map((point) => point.map((value, axis) => middle[axis] + (value - middle[axis]) * share));
};

function frontOf(points, x) {
  let front = null;
  points.forEach(([ax, ay], index) => {
    const [bx, by] = points[(index + 1) % points.length];
    if ((ax - x) * (bx - x) > 0 || ax === bx) return;
    const y = ay + ((by - ay) * (x - ax)) / (bx - ax);
    if (front === null || y > front) front = y;
  });
  return front;
}

export function slab({ stage, x = 0, y = 0, width = FULL_WIDTH, prefix = "sl", skin, grow = 1, ghost = false, broken = false, outline = false, shut = false }) {
  const plan = STAGES[stage];
  if (!plan) throw new Error(`--stage ${stage} is not a stage\n${USAGE}`);
  const scale = width / FULL_WIDTH;
  const round = (value) => Number(value.toFixed(1));
  const spot = ([px, py], down = 0) => `${round(px * scale + x)} ${round((py + down) * scale + y)}`;
  const run = (points, down = 0) => points.map((point) => spot(point, down)).join("L");
  const named = (kind, d, extra = "") => (d ? `<path class="${prefix}-${kind}"${extra} d="${d}"/>` : "");
  const parts = [];
  const cut = bodies(plan.shape).map((body) => {
    const points = grow === 1 ? body.points : grown(body.points, grow);
    return { ...body, points: broken && body.name === "left" ? points.map(([px, py]) => [px - 13, py + 12]) : points };
  });
  if (outline) return cut.map((body) => named("outline", `M${run(body.points.map(project))}Z`)).join("");
  const corner = [[0, 0], [BLOCK.width, 0], [BLOCK.width, BLOCK.depth], [0, BLOCK.depth]].map(project);
  if (ghost) parts.push(named("ghost", `M${run(corner)}ZM${spot(corner[3])}L${spot(corner[3], BLOCK.wall)}L${spot(corner[2], BLOCK.wall)}L${spot(corner[1], BLOCK.wall)}L${spot(corner[1])}M${spot(corner[2])}L${spot(corner[2], BLOCK.wall)}`));
  for (const { points } of cut) {
    const shown = points.map(project);
    const whole = [];
    const tones = [[], [], [], [], []];
    shown.forEach((from, index) => {
      const to = shown[(index + 1) % shown.length];
      const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
      if (dx >= -1e-6) return;
      const quad = `M${spot(from)}L${spot(to)}L${spot(to, BLOCK.wall)}L${spot(from, BLOCK.wall)}Z`;
      whole.push(quad);
      tones[Math.min(4, Math.max(0, Math.round((dy / Math.hypot(dx, dy) + 1) * 2)))].push(quad);
    });
    parts.push(named(`wall ${prefix}-${skin ?? plan.skin}`, whole.join("")));
    tones.forEach((tone, index) => parts.push(named(`tone${index}`, tone.join(""))));
    parts.push(named(plan.shape === "round" || plan.shape === "turned" ? "top" : `top ${prefix}-flat`, `M${run(shown)}Z`));
    const inside = ([px, py]) => points.reduce((odd, [ax, ay], index) => {
      const [bx, by] = points[(index + 1) % points.length];
      return ay > py !== by > py && px < ((bx - ax) * (py - ay)) / (by - ay) + ax ? !odd : odd;
    }, false);
    const flecks = Array.from({ length: 150 }, (_, step) => [(step * step * 31.7 + step * 7.3) % 240, (step * 61.803 + 11) % 150]).filter(inside);
    for (const kind of [0, 1]) parts.push(named(`fleck${kind}`, flecks.filter((_, index) => index % 2 === kind).map((fleck) => `M${spot(project(fleck))}h${kind ? 2 : 0.01}`).join("")));
  }
  const onWall = (body, px, share) => {
    const front = frontOf(body.points, px);
    return front === null ? null : spot(project([px, front]), share * BLOCK.wall);
  };
  const line = (body, from, to, depthAt) => {
    const spots = Array.from({ length: 25 }, (_, step) => from + ((to - from) * step) / 24).map((px) => onWall(body, px, depthAt(px))).filter(Boolean);
    return spots.length > 1 ? `M${spots.join("L")}` : "";
  };
  const dots = (body, from, to, count, depthAt) => Array.from({ length: count }, (_, step) => from + ((to - from) * step) / (count - 1)).map((px) => onWall(body, px, depthAt(px))).filter(Boolean).map((at) => `M${at}h0.01`).join("");
  const [left, torso, right] = cut;
  const swag = (deep) => (px) => 0.1 + deep * (1 - ((px - 120) / 42) ** 2);
  if (plan.marks === "drawing") {
    const upright = (body, px) => `M${onWall(body, px, 0.04)}L${onWall(body, px, 0.96)}`;
    parts.push(named("kaavi", [upright(left, 18), upright(left, 58), upright(torso, 76), upright(torso, 164), upright(right, 182), upright(right, 222), line(torso, 78, 162, swag(0.55))].join("")));
  }
  if (plan.marks === "saw") parts.push(named("score", cut.flatMap((body) => Array.from({ length: 12 }, (_, step) => 14 + step * 19.2).map((px) => [onWall(body, px, 0.08), onWall(body, px, 0.92)]).filter(([from]) => from).map(([from, to]) => `M${from}L${to}`)).join("")));
  if (plan.marks === "pits") parts.push(named("score", cut.flatMap((body) => Array.from({ length: 66 }, (_, step) => [8 + ((step * 37) % 226), 0.1 + ((step * 23) % 80) / 100]).map(([px, share]) => [onWall(body, px, share), onWall(body, px + 3, share + 0.07)]).filter(([from, to]) => from && to && Math.abs(from.split(" ")[1] - to.split(" ")[1]) < 7 * scale).map(([from, to]) => `M${from}L${to}`)).join("")));
  if (plan.marks === "pits" && stage === "3") parts.push(named("hole", [[72, 18], [72, 34], [168, 18], [168, 34]].map(project).map((at) => `M${spot(at)}h0.01`).join("")));
  if (plan.marks === "ornament" && !shut) {
    const band = (body, from, to, share) => line(body, from, to, () => share);
    parts.push(named("cut", [line(torso, 80, 160, swag(0.34)), line(torso, 82, 158, swag(0.62)), band(left, 19, 57, 0.3), band(left, 19, 57, 0.62), band(right, 183, 221, 0.3), band(right, 183, 221, 0.62)].join("")));
    parts.push(named("bead", [dots(torso, 84, 156, 13, swag(0.48)), dots(left, 23, 53, 6, () => 0.46), dots(right, 187, 217, 6, () => 0.46)].join("")));
  }
  if (broken) {
    const crack = [[104, 48], [111, 60], [101, 72], [113, 86], [103, 99], [112, 109]];
    const foot = [[112, 0], [105, 0.28], [114, 0.52], [106, 0.76], [111, 1]].map(([px, share]) => onWall(torso, px, share));
    parts.push(named("crack", `M${run(crack.map(project))}`), named("crack-down", `M${foot.join("L")}`));
  }
  return parts.filter(Boolean).join("");
}

export function rules(scope, prefix = "sl") {
  const rule = (kind, body) => `${scope} .${prefix}-${kind} { ${body} }`;
  return [
    rule("top", "fill: var(--dye-mss-worked); stroke: var(--dye-mss-ink-2); stroke-width: 1; stroke-linejoin: round; vector-effect: non-scaling-stroke;"),
    rule("rough", "fill: var(--dye-mss-rough);"),
    rule("worked", "fill: var(--dye-mss-worked);"),
    rule("polished", "fill: var(--dye-mss-polished);"),
    rule("tone0", "fill: var(--dye-mss-salt); fill-opacity: 0.3;"),
    rule("tone1", "fill: var(--dye-mss-salt); fill-opacity: 0.12;"),
    rule("tone2", "fill: none;"),
    rule("tone3", "fill: var(--dye-mss-ink); fill-opacity: 0.14;"),
    rule("tone4", "fill: var(--dye-mss-ink); fill-opacity: 0.32;"),
    rule("ghost", "fill: none; stroke: var(--dye-mss-ink-2); stroke-width: 1.2; stroke-dasharray: 4 4; vector-effect: non-scaling-stroke;"),
    rule("kaavi", "fill: none; stroke: var(--dye-mss-kaavi); stroke-width: 3; stroke-linecap: round; vector-effect: non-scaling-stroke;"),
    rule("score", "fill: none; stroke: var(--dye-mss-ink); stroke-width: 2; stroke-linecap: round; vector-effect: non-scaling-stroke;"),
    rule("cut", "fill: none; stroke: var(--dye-mss-worked); stroke-width: 2.4; stroke-linecap: round; vector-effect: non-scaling-stroke;"),
    rule("bead", "fill: none; stroke: var(--dye-mss-worked); stroke-width: 5; stroke-linecap: round; vector-effect: non-scaling-stroke;"),
    rule("hole", "fill: none; stroke: var(--dye-mss-ink); stroke-width: 9; stroke-linecap: round; vector-effect: non-scaling-stroke;"),
    rule("flat", "stroke: var(--dye-mss-worked); stroke-width: 2;"),
    rule("fleck0", "fill: none; stroke: var(--dye-mss-ink-2); stroke-width: 2; stroke-linecap: round; vector-effect: non-scaling-stroke;"),
    rule("fleck1", "fill: none; stroke: var(--dye-mss-salt); stroke-width: 2; stroke-linecap: round; vector-effect: non-scaling-stroke;"),
    rule("crack", "fill: none; stroke: var(--dye-mss-ink); stroke-width: 4; stroke-linejoin: bevel; vector-effect: non-scaling-stroke;"),
    rule("crack-down", "fill: none; stroke: var(--dye-mss-salt); stroke-width: 4; stroke-linejoin: bevel; vector-effect: non-scaling-stroke;"),
    rule("outline", "fill: none; stroke: var(--dye-mss-ink); stroke-width: 2; vector-effect: non-scaling-stroke;"),
  ].join("\n");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const words = process.argv.slice(2);
  const chosen = {};
  for (let at = 0; at < words.length; at += 1) {
    const name = words[at].replace(/^--/, "");
    const next = words[at + 1];
    if (next === undefined || next.startsWith("--")) chosen[name] = true;
    else {
      chosen[name] = /^-?[\d.]+$/.test(next) && name !== "stage" ? Number(next) : next;
      at += 1;
    }
  }
  if (chosen.css) console.log(rules(chosen.css, chosen.prefix));
  else if (chosen.stage) console.log(slab(chosen));
  else {
    console.log(USAGE);
    process.exit(chosen.help ? 0 : 1);
  }
}
