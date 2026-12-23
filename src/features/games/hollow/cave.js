import { createRandom, pick } from '@/shared/lib/random.js';

// Une grotte tirée d'une graine. On voit à trois pas, on se souvient de ce
// qu'on a vu, mais la carte ne s'encre qu'assis sur un banc.
export const COLS = 21;
export const ROWS = 13;
export const LIGHTS = 5;
const SIGHT = 3;
const DIRS = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];

export const keyOf = (x, y) => y * COLS + x;
export const cellOf = (key) => [key % COLS, Math.floor(key / COLS)];

function carve(random) {
  const open = new Set([keyOf(1, 1)]);
  const stack = [[1, 1]];
  while (stack.length) {
    const [x, y] = stack.at(-1);
    const next = DIRS.map(([dx, dy]) => [x + dx * 2, y + dy * 2, x + dx, y + dy]).filter(
      ([a, b]) => a > 0 && b > 0 && a < COLS - 1 && b < ROWS - 1 && !open.has(keyOf(a, b)),
    );
    if (!next.length) {
      stack.pop();
      continue;
    }
    const [a, b, mx, my] = pick(random, next);
    open.add(keyOf(mx, my)).add(keyOf(a, b));
    stack.push([a, b]);
  }
  // Quelques passages en plus : on peut tourner en rond, donc se perdre.
  for (let i = 0; i < 14; i++) {
    const x = 1 + Math.floor(random() * (COLS - 2));
    const y = 1 + Math.floor(random() * (ROWS - 2));
    if ((x + y) % 2) open.add(keyOf(x, y));
  }
  return open;
}

export function distances(open, from, max = Infinity) {
  const dist = new Map([[from, 0]]);
  for (const key of dist.keys()) {
    const d = dist.get(key);
    if (d >= max) continue;
    const [x, y] = cellOf(key);
    for (const [dx, dy] of DIRS) {
      const next = keyOf(x + dx, y + dy);
      if (open.has(next) && !dist.has(next)) dist.set(next, d + 1);
    }
  }
  return dist;
}

export function newCave(seed) {
  const random = createRandom(seed);
  const open = carve(random);
  const start = keyOf(1, 1);
  const dist = distances(open, start);
  const rooms = [...dist.keys()].filter((k) => cellOf(k).every((v) => v % 2));
  const far = [...rooms].sort((a, b) => dist.get(b) - dist.get(a));
  // Chaque lueur est la salle la plus éloignée de tout ce qui est déjà placé.
  const placed = [start];
  const gap = (key) =>
    Math.min(
      ...placed.map((p) => {
        const [ax, ay] = cellOf(p);
        const [bx, by] = cellOf(key);
        return Math.abs(ax - bx) + Math.abs(ay - by);
      }),
    );
  while (placed.length <= LIGHTS + 1)
    placed.push(far.reduce((best, key) => (gap(key) > gap(best) ? key : best)));
  const [, bench, ...lights] = placed;
  return look({
    open,
    at: start,
    benches: [start, bench],
    lights,
    taken: [],
    seen: new Set(),
    drawn: new Set(),
    done: false,
  });
}

function look(cave) {
  for (const key of distances(cave.open, cave.at, SIGHT).keys()) cave.seen.add(key);
  if (cave.lights.includes(cave.at) && !cave.taken.includes(cave.at)) cave.taken.push(cave.at);
  return cave;
}

export function move(cave, dx, dy) {
  const [x, y] = cellOf(cave.at);
  const next = keyOf(x + dx, y + dy);
  if (cave.done || !cave.open.has(next)) return false;
  cave.at = next;
  look(cave);
  return true;
}

export const onBench = (cave) => cave.benches.includes(cave.at);

export function rest(cave) {
  if (!onBench(cave)) return false;
  cave.drawn = new Set(cave.seen);
  cave.done = cave.taken.length === cave.lights.length;
  return true;
}
