export type QrModules = readonly (readonly boolean[])[];

export const QR_QUIET_ZONE = 4;

type Blocks = readonly [ecPerBlock: number, short: number, shortData: number, long: number];

const LEVEL_M: readonly Blocks[] = [
  [10, 1, 16, 0],
  [16, 1, 28, 0],
  [26, 1, 44, 0],
  [18, 2, 32, 0],
  [24, 2, 43, 0],
  [16, 4, 27, 0],
  [18, 4, 31, 0],
  [22, 2, 38, 2],
  [22, 3, 36, 2],
  [26, 4, 43, 1]
];

const ALIGNMENT: readonly (readonly number[])[] = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];

const MASKS: readonly ((x: number, y: number) => boolean)[] = [
  (x, y) => (x + y) % 2 === 0,
  (_, y) => y % 2 === 0,
  (x) => x % 3 === 0,
  (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
  (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
  (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0
];

type Grid = { size: number; dark: boolean[][]; fixed: boolean[][] };

const dataWords = ([, short, shortData, long]: Blocks): number => short * shortData + long * (shortData + 1);

const countBits = (version: number): number => (version < 10 ? 8 : 16);

function multiply(a: number, b: number): number {
  let product = 0;
  for (let bit = 7; bit >= 0; bit -= 1) {
    product = (product << 1) ^ ((product >>> 7) * 0x11d);
    product ^= ((b >>> bit) & 1) * a;
  }
  return product;
}

export function errorWords(data: readonly number[], degree: number): number[] {
  const divisor = new Array<number>(degree).fill(0);
  divisor[degree - 1] = 1;
  for (let i = 0, root = 1; i < degree; i += 1, root = multiply(root, 2)) {
    for (let j = 0; j < degree; j += 1) divisor[j] = multiply(divisor[j], root) ^ (divisor[j + 1] ?? 0);
  }
  const remainder = new Array<number>(degree).fill(0);
  for (const word of data) {
    const factor = word ^ (remainder.shift() ?? 0);
    remainder.push(0);
    divisor.forEach((coefficient, i) => (remainder[i] ^= multiply(coefficient, factor)));
  }
  return remainder;
}

function paddedData(bytes: Uint8Array, version: number): number[] {
  const capacity = dataWords(LEVEL_M[version - 1]);
  const bits: number[] = [];
  const push = (value: number, length: number) => {
    for (let i = length - 1; i >= 0; i -= 1) bits.push((value >>> i) & 1);
  };
  push(4, 4);
  push(bytes.length, countBits(version));
  bytes.forEach((byte) => push(byte, 8));
  push(0, Math.min(4, capacity * 8 - bits.length));
  push(0, (8 - (bits.length % 8)) % 8);
  for (let pad = 0xec; bits.length < capacity * 8; pad ^= 0xec ^ 0x11) push(pad, 8);
  return Array.from({ length: capacity }, (_, word) => bits.slice(word * 8, word * 8 + 8).reduce((value, bit) => (value << 1) | bit, 0));
}

function interleaved(data: readonly number[], [ecPerBlock, short, shortData, long]: Blocks): number[] {
  let at = 0;
  const blocks = Array.from({ length: short + long }, (_, index) => {
    const block = data.slice(at, at + shortData + (index < short ? 0 : 1));
    at += block.length;
    return { data: block, error: errorWords(block, ecPerBlock) };
  });
  const across = (rows: readonly (readonly number[])[], length: number) => Array.from({ length }, (_, i) => rows.flatMap((row) => (i < row.length ? [row[i]] : []))).flat();
  return [...across(blocks.map((block) => block.data), shortData + 1), ...across(blocks.map((block) => block.error), ecPerBlock)];
}

function set(grid: Grid, x: number, y: number, dark: boolean): void {
  if (x < 0 || y < 0 || x >= grid.size || y >= grid.size) return;
  grid.dark[y][x] = dark;
  grid.fixed[y][x] = true;
}

function square(grid: Grid, cx: number, cy: number, reach: number, light: readonly number[]): void {
  for (let dy = -reach; dy <= reach; dy += 1) {
    for (let dx = -reach; dx <= reach; dx += 1) set(grid, cx + dx, cy + dy, !light.includes(Math.max(Math.abs(dx), Math.abs(dy))));
  }
}

function checked(value: number, checkBits: number, generator: number): number {
  let remainder = value;
  for (let i = 0; i < checkBits; i += 1) remainder = (remainder << 1) ^ ((remainder >>> (checkBits - 1)) * generator);
  return (value << checkBits) | remainder;
}

export const formatBits = (mask: number): number => checked(mask, 10, 0x537) ^ 0x5412;

export const versionBits = (version: number): number => checked(version, 12, 0x1f25);

function drawFormat(grid: Grid, mask: number): void {
  const bits = formatBits(mask);
  const bit = (i: number) => ((bits >>> i) & 1) === 1;
  const last = grid.size - 1;
  const near = [0, 1, 2, 3, 4, 5, 7, 8];
  near.forEach((y, i) => set(grid, 8, y, bit(i)));
  [...near].reverse().slice(1).forEach((x, i) => set(grid, x, 8, bit(8 + i)));
  for (let i = 0; i < 8; i += 1) set(grid, last - i, 8, bit(i));
  for (let i = 8; i < 15; i += 1) set(grid, 8, grid.size - 15 + i, bit(i));
  set(grid, 8, grid.size - 8, true);
}

function drawVersion(grid: Grid, version: number): void {
  if (version < 7) return;
  const bits = versionBits(version);
  for (let i = 0; i < 18; i += 1) {
    const dark = ((bits >>> i) & 1) === 1;
    const along = grid.size - 11 + (i % 3);
    const down = Math.floor(i / 3);
    set(grid, along, down, dark);
    set(grid, down, along, dark);
  }
}

function patterned(version: number): Grid {
  const size = version * 4 + 17;
  const blank = () => Array.from({ length: size }, () => new Array<boolean>(size).fill(false));
  const grid: Grid = { size, dark: blank(), fixed: blank() };
  for (let i = 0; i < size; i += 1) {
    set(grid, 6, i, i % 2 === 0);
    set(grid, i, 6, i % 2 === 0);
  }
  for (const [x, y] of [[3, 3], [size - 4, 3], [3, size - 4]]) square(grid, x, y, 4, [2, 4]);
  const centres = ALIGNMENT[version - 1];
  const last = centres.at(-1);
  for (const x of centres) {
    for (const y of centres) {
      const onFinder = (x === 6 && (y === 6 || y === last)) || (x === last && y === 6);
      if (!onFinder) square(grid, x, y, 2, [1]);
    }
  }
  drawFormat(grid, 0);
  drawVersion(grid, version);
  return grid;
}

function placeWords(grid: Grid, words: readonly number[]): void {
  let at = 0;
  let upward = true;
  for (let right = grid.size - 1; right > 0; right -= 2) {
    const column = right <= 6 ? right - 1 : right;
    for (let step = 0; step < grid.size * 2; step += 1) {
      const x = column - (step % 2);
      const y = upward ? grid.size - 1 - (step >> 1) : step >> 1;
      if (grid.fixed[y][x] || at >= words.length * 8) continue;
      grid.dark[y][x] = ((words[at >> 3] >>> (7 - (at % 8))) & 1) === 1;
      at += 1;
    }
    upward = !upward;
  }
}

function masked(grid: Grid, mask: number): Grid {
  const dark = grid.dark.map((row, y) => row.map((module, x) => (grid.fixed[y][x] ? module : module !== MASKS[mask](x, y))));
  const next = { size: grid.size, dark, fixed: grid.fixed.map((row) => [...row]) };
  drawFormat(next, mask);
  return next;
}

function linePenalty(line: string): number {
  const runs = line.match(/0{5,}|1{5,}/g) ?? [];
  const lookalikes = `0000${line}0000`.match(/(?=00001011101|10111010000)/g) ?? [];
  return runs.reduce((sum, run) => sum + run.length - 2, 0) + lookalikes.length * 40;
}

function penalty({ dark, size }: Grid): number {
  const rows = dark.map((row) => row.map(Number).join(""));
  const columns = Array.from({ length: size }, (_, x) => rows.map((row) => row[x]).join(""));
  let score = [...rows, ...columns].reduce((sum, line) => sum + linePenalty(line), 0);
  for (let y = 1; y < size; y += 1) {
    for (let x = 1; x < size; x += 1) {
      const here = dark[y][x];
      if (here === dark[y][x - 1] && here === dark[y - 1][x] && here === dark[y - 1][x - 1]) score += 3;
    }
  }
  const share = (dark.flat().filter(Boolean).length * 100) / (size * size);
  return score + Math.floor(Math.abs(share - 50) / 5) * 10;
}

export function qrModules(text: string, mask?: number): QrModules {
  const bytes = new TextEncoder().encode(text);
  const version = LEVEL_M.findIndex((blocks, index) => 4 + countBits(index + 1) + bytes.length * 8 <= dataWords(blocks) * 8) + 1;
  if (version === 0) throw new RangeError(`Too long for a QR code: ${text}`);
  const grid = patterned(version);
  placeWords(grid, interleaved(paddedData(bytes, version), LEVEL_M[version - 1]));
  if (mask !== undefined) return masked(grid, mask).dark;
  return MASKS.map((_, index) => masked(grid, index))
    .map((candidate) => ({ candidate, score: penalty(candidate) }))
    .reduce((best, next) => (next.score < best.score ? next : best)).candidate.dark;
}

export function qrPath(modules: QrModules): string {
  return modules.flatMap((row, y) => row.flatMap((dark, x) => (dark ? [`M${x + QR_QUIET_ZONE} ${y + QR_QUIET_ZONE}h1v1h-1z`] : []))).join("");
}

export function qrSide(modules: QrModules): number {
  return modules.length + QR_QUIET_ZONE * 2;
}
