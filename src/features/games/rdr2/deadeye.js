import { createRandom } from '@/shared/lib/random.js';

// Tir au vol. Terrain de 16 × 9, y vers le bas. Tant que le temps est ralenti,
// on marque des bouteilles ; en relâchant, elles partent dans l'ordre.
export const FIELD = { w: 16, h: 9 };
export const VOLLEYS = [3, 4, 5, 6, 6];
export const SLOW = 0.13;
export const FOCUS = 3.2; // secondes de temps ralenti par volée
const GRAVITY = 7.5;
const REACH = 0.85;
const SHOT_EVERY = 0.13;

export const TOTAL = VOLLEYS.reduce((a, b) => a + b);

export function newRange(seed) {
  const range = { random: createRandom(seed), volley: -1, broken: 0, over: false };
  return nextVolley(range);
}

function nextVolley(range) {
  const volley = range.volley + 1;
  if (volley >= VOLLEYS.length) return Object.assign(range, { over: true });
  const n = VOLLEYS[volley];
  const { random } = range;
  const bottles = Array.from({ length: n }, (_, i) => {
    const x = 2 + ((i + 0.5) / n) * 12 + (random() - 0.5) * 1.2;
    return {
      id: `${volley}-${i}`,
      x,
      y: 9.6,
      vx: (8 - x) * 0.12 + (random() - 0.5) * 1.4,
      vy: -(8.6 + random() * 2.2),
      turn: random() * 6,
      spin: (random() - 0.5) * 7,
      wait: 0.5 + i * 0.09,
      state: 'vol', // vol, marque, cassee, perdue
    };
  });
  return Object.assign(range, { volley, bottles, marks: [], queue: null, since: 0, focus: FOCUS });
}

const flying = (b) => b.state === 'vol' || b.state === 'marque';

export function mark(range, x, y) {
  if (range.queue || range.focus <= 0) return null;
  let best = null;
  let near = REACH;
  for (const b of range.bottles) {
    const d = Math.hypot(b.x - x, b.y - y);
    if (b.state === 'vol' && b.wait <= 0 && d < near) [best, near] = [b, d];
  }
  if (!best) return null;
  best.state = 'marque';
  range.marks.push(best);
  return best;
}

export function fire(range) {
  if (range.queue || !range.marks.length) return;
  range.queue = [...range.marks];
  range.since = SHOT_EVERY;
}

// Avance de dt secondes réelles ; rend les bouteilles cassées pendant ce pas.
export function stepRange(range, dt, aiming) {
  if (range.over) return [];
  const slow = range.queue || (aiming && range.focus > 0);
  if (slow && !range.queue) {
    range.focus = Math.max(0, range.focus - dt);
    if (range.focus === 0) fire(range);
  }
  const hits = [];
  if (range.queue) {
    range.since += dt;
    while (range.queue.length && range.since >= SHOT_EVERY) {
      range.since -= SHOT_EVERY;
      const bottle = range.queue.shift();
      bottle.state = 'cassee';
      range.broken += 1;
      hits.push(bottle);
    }
    if (!range.queue.length) Object.assign(range, { queue: null, marks: [] });
  }
  const time = dt * (slow ? SLOW : 1);
  for (const b of range.bottles) {
    if (!flying(b)) continue;
    b.wait -= time;
    if (b.wait > 0) continue;
    b.vy += GRAVITY * time;
    b.x += b.vx * time;
    b.y += b.vy * time;
    b.turn += b.spin * time;
    if (b.y > 9.8 && b.vy > 0) b.state = 'perdue';
  }
  if (!range.bottles.some(flying) && !range.queue) nextVolley(range);
  return hits;
}
