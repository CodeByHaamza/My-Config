import { createRandom } from '@/shared/lib/random.js';

// Un combat au tour par tour contre un vieux ventilateur. On peut le casser, ou
// comprendre ce qui ne va pas. L'esquive se joue dans une boîte de 12 × 6.
export const BOX = { w: 12, h: 6 };
export const MAX_HP = 20;
export const FOE_HP = 30;
export const DODGE_TIME = 6;
const HEART = 0.28;
const SAFE = 0.9; // secondes d'invulnérabilité après un coup

export const ACTS = [
  {
    id: 'depoussierer',
    label: 'Dépoussiérer',
    text: 'Tu passes un doigt sur ses pales. Trois ans de poussière s’envolent. Il éternue, puis tourne un peu mieux.',
  },
  {
    id: 'complimenter',
    label: 'Complimenter',
    text: 'Tu lui dis qu’il a gardé toute une tour au frais, et sans RGB. Il ralentit pour mieux entendre.',
  },
  {
    id: 'huiler',
    label: 'Huiler l’axe',
    text: 'Une goutte suffit. Le grincement s’arrête. C’est la première fois qu’il entend le silence.',
  },
];
export const newFight = () => ({
  hp: MAX_HP,
  foe: FOE_HP,
  acts: [],
  coffee: 2,
  turn: 0,
  end: null, // epargne, casse, perdu
});

export const canSpare = (fight) => fight.acts.length === ACTS.length;

// Rend le combat suivant et la phrase à lire. `power` : précision du coup, 0 à 1.
export function play(fight, action, power = 0) {
  const next = { ...fight, turn: fight.turn + 1 };
  const act = ACTS.find((a) => a.id === action);
  if (act) {
    if (fight.acts.includes(act.id))
      return [next, 'Il se souvient très bien. Il attend autre chose.'];
    next.acts = [...fight.acts, act.id];
    return [next, act.text];
  }
  if (action === 'attaquer') {
    const damage = Math.round(3 + power * 9);
    next.foe = Math.max(0, fight.foe - damage);
    if (next.foe === 0) {
      next.end = 'casse';
      return [next, 'Les pales s’arrêtent. Il fait plus chaud, tout à coup.'];
    }
    return [next, `${damage} points de dégâts. Une pale se tord. Il ne comprend pas.`];
  }
  if (action === 'cafe') {
    if (!fight.coffee) return [fight, 'Il n’y a plus de café. Tout le monde panique un peu.'];
    next.coffee -= 1;
    next.hp = Math.min(MAX_HP, fight.hp + 10);
    return [next, 'Tu bois un café tiède. Tu récupères 10 PV.'];
  }
  if (action === 'epargner') {
    if (!canSpare(fight))
      return [next, 'Tu lui proposes d’en rester là. Il n’est pas encore prêt.'];
    next.end = 'epargne';
    return [next, 'Il se pose sur ton bureau et se met à souffler doucement. Personne n’a perdu.'];
  }
  throw new Error(`Action inconnue : ${action}`);
}

/* Trois attaques qui tournent. Plus il est calmé, moins elles sont denses. */
const PATTERNS = [
  // La poussière tombe.
  (random) => ({ x: random() * 12, y: -0.4, vx: (random() - 0.5) * 1.2, vy: 2 + random() * 1.4 }),
  // Des rafales viennent des côtés.
  (random) => {
    const side = random() < 0.5 ? 1 : -1;
    return {
      x: side > 0 ? -0.4 : 12.4,
      y: 0.4 + random() * 5.2,
      vx: side * (3.2 + random() * 1.6),
      vy: 0,
    };
  },
  // Tout part du centre, en tournant.
  (random, n) => ({
    x: 6,
    y: 0.2,
    vx: Math.cos(0.35 + ((n * 0.9) % 2.44)) * 3,
    vy: Math.sin(0.35 + ((n * 0.9) % 2.44)) * 2.6,
  }),
];

export function newDodge(fight, seed) {
  return {
    random: createRandom(seed),
    pattern: PATTERNS[(fight.turn + PATTERNS.length - 1) % PATTERNS.length],
    every: 0.2 + fight.acts.length * 0.09,
    x: 6,
    y: 4.2,
    time: 0,
    spawn: 0.5,
    n: 0,
    safe: 0,
    hits: 0,
    dust: [],
  };
}

export function stepDodge(d, input, dt) {
  d.time += dt;
  d.safe = Math.max(0, d.safe - dt);
  d.x = Math.min(BOX.w - HEART, Math.max(HEART, d.x + input.x * 5.4 * dt));
  d.y = Math.min(BOX.h - HEART, Math.max(HEART, d.y + input.y * 5.4 * dt));
  d.spawn -= dt;
  while (d.spawn <= 0 && d.time < DODGE_TIME - 0.8) {
    d.dust.push({ ...d.pattern(d.random, d.n), r: 0.16 + d.random() * 0.14 });
    d.n += 1;
    d.spawn += d.every;
  }
  for (const p of d.dust) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    if (!d.safe && Math.hypot(p.x - d.x, p.y - d.y) < p.r + HEART * 0.7) {
      d.hits += 1;
      d.safe = SAFE;
    }
  }
  d.dust = d.dust.filter((p) => p.x > -1 && p.x < 13 && p.y < 7);
  return d.time >= DODGE_TIME;
}

export const HIT = 4;
