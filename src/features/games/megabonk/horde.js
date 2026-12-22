import { createRandom, pick } from '@/shared/lib/random.js';

// Un ventirad contre une invasion de bugs. Jeu original : tout est simulé ici,
// sans rendu, pour rester testable.
export const DURATION = 90;
export const ARENA = 26;
export const MAX_BUGS = 160;

export const UPGRADES = [
  { id: 'fan', name: 'Ventilo de plus', text: 'Une hélice de plus tourne autour de toi.' },
  { id: 'clock', name: 'Overclock', text: 'L’onde de choc part 20 % plus souvent.' },
  { id: 'fins', name: 'Ailettes larges', text: 'L’onde de choc porte 20 % plus loin.' },
  { id: 'power', name: 'Alim 1000 W', text: 'Tous les dégâts augmentent d’un tiers.' },
  { id: 'cable', name: 'Câbles gainés', text: 'Tu te déplaces 15 % plus vite.' },
  { id: 'paste', name: 'Pâte thermique', text: 'Tu récupères 40 points de vie.' },
];

export function newGame(seed = 1) {
  return {
    random: createRandom(seed),
    time: 0,
    over: null, // 'win' | 'lose'
    x: 0,
    z: 0,
    heading: 0,
    hp: 100,
    level: 1,
    xp: 0,
    need: 6,
    kills: 0,
    choices: null,
    stats: { fans: 1, cooldown: 1.15, radius: 3.4, damage: 12, speed: 6 },
    pulse: { left: 0.6, age: 9 },
    spawn: 0,
    bugs: [],
    chips: [],
  };
}

function spawnBug(g) {
  // La moitié des bugs arrive par devant : tourner en rond ne suffit pas.
  const ahead = g.random() < 0.5;
  const angle = ahead
    ? Math.PI / 2 - g.heading + (g.random() - 0.5) * 1.6
    : g.random() * Math.PI * 2;
  const big = g.time > 25 && g.random() < 0.1;
  const tough = 1 + g.time / 40;
  g.bugs.push({
    x: g.x + Math.cos(angle) * 15,
    z: g.z + Math.sin(angle) * 15,
    hp: (big ? 70 : 12) * tough,
    size: big ? 1.7 : 0.7 + g.random() * 0.35,
    speed: big ? 3 : 3.6 + g.random() * 1.7 + g.time / 50,
    hit: 0,
    turn: angle,
  });
}

function hurt(g, bug, amount, push) {
  bug.hp -= amount;
  bug.hit = 0.16;
  const d = Math.hypot(bug.x - g.x, bug.z - g.z) || 1;
  bug.x += ((bug.x - g.x) / d) * push;
  bug.z += ((bug.z - g.z) / d) * push;
}

export const fanAt = (g, i) => {
  const a = g.time * 3.4 + (i / g.stats.fans) * Math.PI * 2;
  return { x: g.x + Math.cos(a) * 2.3, z: g.z + Math.sin(a) * 2.3 };
};

// input : { x, z } de longueur ≤ 1
export function step(g, input, dt) {
  if (g.over || g.choices) return g;
  g.time += dt;
  const length = Math.hypot(input.x, input.z);
  if (length > 0.05) {
    const k = (g.stats.speed * dt) / Math.max(1, length);
    g.x = Math.min(ARENA, Math.max(-ARENA, g.x + input.x * k));
    g.z = Math.min(ARENA, Math.max(-ARENA, g.z + input.z * k));
    g.heading = Math.atan2(input.x, input.z);
  }

  g.spawn -= dt;
  if (g.spawn <= 0 && g.bugs.length < MAX_BUGS) {
    const pack = 1 + Math.floor(g.time / 16);
    for (let i = 0; i < pack; i++) spawnBug(g);
    g.spawn = Math.max(0.28, 0.85 - g.time / 160);
  }

  g.pulse.left -= dt;
  g.pulse.age += dt;
  if (g.pulse.left <= 0) {
    g.pulse = { left: g.stats.cooldown, age: 0 };
    for (const bug of g.bugs)
      if (Math.hypot(bug.x - g.x, bug.z - g.z) < g.stats.radius + bug.size * 0.5)
        hurt(g, bug, g.stats.damage, 1.1 / bug.size);
  }
  for (let i = 0; i < g.stats.fans; i++) {
    const fan = fanAt(g, i);
    for (const bug of g.bugs)
      if (bug.hit <= 0 && Math.hypot(bug.x - fan.x, bug.z - fan.z) < 0.6 + bug.size * 0.5)
        hurt(g, bug, g.stats.damage * 0.7, 0.5 / bug.size);
  }

  for (const bug of g.bugs) {
    bug.hit -= dt;
    const dx = g.x - bug.x;
    const dz = g.z - bug.z;
    const d = Math.hypot(dx, dz) || 1;
    bug.turn = Math.atan2(dx, dz);
    if (d > 0.7) {
      bug.x += (dx / d) * bug.speed * dt;
      bug.z += (dz / d) * bug.speed * dt;
    }
    if (d < 0.75 + bug.size * 0.4) g.hp -= 7 * bug.size * dt;
  }
  g.bugs = g.bugs.filter((bug) => {
    if (bug.hp > 0) return true;
    g.kills += 1;
    g.chips.push({ x: bug.x, z: bug.z, value: bug.size > 1.5 ? 5 : 1 });
    return false;
  });

  g.chips = g.chips.filter((chip) => {
    const d = Math.hypot(g.x - chip.x, g.z - chip.z);
    if (d < 0.8) {
      g.xp += chip.value;
      return false;
    }
    if (d < 3.6) {
      chip.x += ((g.x - chip.x) / d) * 11 * dt;
      chip.z += ((g.z - chip.z) / d) * 11 * dt;
    }
    return true;
  });
  if (g.chips.length > 200) g.chips.splice(0, g.chips.length - 200);

  if (g.hp <= 0) {
    g.hp = 0;
    g.over = 'lose';
  } else if (g.time >= DURATION) {
    g.over = 'win';
  } else if (g.xp >= g.need) {
    g.xp -= g.need;
    g.level += 1;
    g.need = Math.round(g.need * 1.32 + 2);
    const pool = [...UPGRADES];
    g.choices = Array.from({ length: 3 }, () => {
      const choice = pick(g.random, pool);
      pool.splice(pool.indexOf(choice), 1);
      return choice;
    });
  }
  return g;
}

export function upgrade(g, id) {
  const s = g.stats;
  if (id === 'fan') s.fans += 1;
  if (id === 'clock') s.cooldown *= 0.8;
  if (id === 'fins') s.radius *= 1.2;
  if (id === 'power') s.damage *= 1.34;
  if (id === 'cable') s.speed *= 1.15;
  if (id === 'paste') g.hp = Math.min(100, g.hp + 40);
  g.choices = null;
}
