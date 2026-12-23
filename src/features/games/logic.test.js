import { describe, expect, it } from 'vitest';
import { area, sliceRect } from './bleach/slice.js';
import { choose, createGrid, isUploaded, start } from './cyberpunk/breach.js';
import * as cave from './hollow/cave.js';
import { SCRAP, grab, loot, newHunt, quotaFor, stepHunt } from './lethal/hunt.js';
import { run } from './lethal/terminal.js';
import { DURATION, UPGRADES, newGame, step, upgrade } from './megabonk/horde.js';
import { moonPhase } from './persona3/moon.js';
import { SHADOWS, isHoldUp, newBattle, strike } from './persona5/battle.js';
import { cutLetters } from './persona5/ransom.js';
import { CHAMBERS, advance, createWorld } from './portal2/physics.js';
import { COLS, ITEMS, ROWS, canPlace, isFull, solve, usedCells } from './re4/inventory.js';
import { FOCUS, TOTAL, fire, mark, newRange, stepRange } from './rdr2/deadeye.js';
import * as ut from './undertale/fight.js';
import { scoreCircle } from './wukong/circle.js';

describe('Cyberpunk : casse-code', () => {
  it('a toujours une solution qui valide les trois séquences', () => {
    for (let seed = 1; seed <= 200; seed++) {
      const { grid, solution, sequences } = createGrid(seed);
      const end = solution.reduce((s, { row, col }) => choose(s, row, col, grid), start());
      expect(end.picks).toHaveLength(7);
      for (const sequence of sequences) expect(isUploaded(end.picks, sequence)).toBe(true);
    }
  });

  it('refuse une case hors de la ligne active', () => {
    const { grid } = createGrid(1);
    expect(choose(start(), 3, 3, grid).picks).toHaveLength(0);
  });
});

describe('Persona 3 : la Lune', () => {
  // Dates d'éphémérides ; la période moyenne peut s'écarter d'une demi-journée.
  it.each([
    ['2024-01-25T17:54Z', 'Pleine lune'],
    ['2024-04-08T18:21Z', 'Nouvelle lune'],
    ['2025-03-14T06:55Z', 'Pleine lune'],
  ])('%s : %s', (date, name) => {
    expect(moonPhase(new Date(date)).name).toBe(name);
  });
});

describe('Persona 5', () => {
  it('met tout le monde à terre en frappant les faiblesses', () => {
    const end = SHADOWS.reduce((b, s) => strike(b, s.id, s.weak), newBattle());
    expect(isHoldUp(end)).toBe(true);
    expect(end.mistakes).toBe(0);
  });

  it('compte les erreurs sans mettre à terre', () => {
    const battle = strike(newBattle(), SHADOWS[0].id, 'vent');
    expect(battle).toMatchObject({ down: [], mistakes: 1 });
  });

  it('découpe toujours la même carte pour le même texte', () => {
    expect(cutLetters('Ton cœur')).toEqual(cutLetters('Ton cœur'));
    expect(
      cutLetters('Ton cœur')
        .map((l) => l.char)
        .join('')
        .toLowerCase(),
    ).toBe('ton cœur');
  });
});

describe('Resident Evil 4 : la mallette', () => {
  it('se range entièrement', () => {
    const placed = solve();
    expect(isFull(placed)).toBe(true);
    expect(usedCells(placed)).toBeLessThanOrEqual(COLS * ROWS);
  });

  it('refuse ce qui dépasse ou se chevauche', () => {
    expect(canPlace({}, 'gpu', COLS - 1, 0, false)).toBe(false);
    expect(canPlace({ gpu: { x: 0, y: 0 } }, ITEMS[1].id, 1, 1, false)).toBe(false);
  });
});

describe('Portal 2 : les salles', () => {
  const portal = (nx, ny, x, y) => ({ nx, ny, x, y });
  const play = (index, moves) => {
    const world = createWorld(CHAMBERS[index]);
    for (let t = 0; t < 10 && !world.won; t += 0.05) {
      for (const [at, portals] of moves) if (t >= at) world.portals = portals;
      advance(world, 0.05);
    }
    return world.won;
  };

  it('ne se gagnent pas sans portail', () => {
    for (const i of CHAMBERS.keys()) expect(play(i, [])).toBe(false);
  });

  it('ont chacune une solution', () => {
    expect(play(0, [[0, [portal(0, -1, 2.95, 9), portal(0, 1, 18.45, 1)]]])).toBe(true);
    expect(play(1, [[0, [portal(0, -1, 4.45, 11), portal(1, 0, 1, 1.95)]]])).toBe(true);
    const floor = portal(0, -1, 3.95, 8);
    expect(
      play(2, [
        [0, [floor, portal(0, 1, 3.45, 1)]],
        [1.5, [floor, portal(1, 0, 1, 1.95)]],
      ]),
    ).toBe(true);
  });
});

describe('Wukong : le cercle', () => {
  const circle = (squash = 1, turn = 1) =>
    Array.from({ length: 60 }, (_, i) => {
      const a = (i / 59) * Math.PI * 2 * turn;
      return [200 + Math.cos(a) * 100, 200 + Math.sin(a) * 100 * squash];
    });
  it('note un cercle parfait bien mieux qu’un ovale ou un arc', () => {
    expect(scoreCircle(circle()).score).toBeGreaterThan(95);
    expect(scoreCircle(circle(0.4)).score).toBeLessThan(60);
    expect(scoreCircle(circle(1, 0.5)).score).toBeLessThan(40);
    expect(scoreCircle([[0, 0]])).toBeNull();
  });
});

describe('Bleach : la coupe', () => {
  it('garde toute la surface', () => {
    const { halves } = sliceRect(400, 200, [30, 0], [310, 200]);
    expect(halves.map(area).reduce((a, b) => a + b)).toBeCloseTo(80000);
  });
});

describe('Lethal Company', () => {
  it('place un butin qui permet toujours d’atteindre le quota', () => {
    const total = SCRAP.reduce((sum, s) => sum + s.value, 0);
    for (let day = 1; day < 20; day++) expect(quotaFor(day)).toBeLessThan(total);
  });

  it('la chose avance dans le noir, se fige dans le faisceau, attrape de près', () => {
    const hunt = newHunt(4);
    const before = hunt.thing.x;
    stepHunt(hunt, 0.5);
    expect(hunt.thing.x).toBeLessThan(before);
    Object.assign(hunt.lamp, { x: hunt.thing.x - 1.5, y: hunt.thing.y });
    const frozen = hunt.thing.x;
    stepHunt(hunt, 0.5);
    expect(hunt.thing).toMatchObject({ x: frozen, lit: true });
    Object.assign(hunt.lamp, { x: hunt.thing.x, y: hunt.thing.y });
    expect(stepHunt(hunt, 0.1).caught).toBe(true);
  });

  it('ramasse ce qui est sous la lampe', () => {
    const hunt = newHunt(4);
    Object.assign(hunt.lamp, { x: hunt.items[0].x, y: hunt.items[0].y });
    expect(grab(hunt).id).toBe('gpu');
    expect(loot(hunt)).toBe(1480);
  });

  it('répond aux commandes du terminal', () => {
    expect(run(' Scan ').join()).toContain('RTX 5080');
    expect(run('danser')[0]).toMatch(/inconnue/);
  });
});

describe('Megabonk : la horde', () => {
  const playIdle = (seed) => {
    const g = newGame(seed);
    while (!g.over) {
      if (g.choices) upgrade(g, g.choices[0].id);
      step(g, { x: 0, z: 0 }, 1 / 30);
    }
    return g;
  };

  it('ne se gagne pas en restant immobile', () => {
    for (const seed of [1, 2, 3]) expect(playIdle(seed)).toMatchObject({ over: 'lose' });
  });

  it('propose trois améliorations différentes et se met en pause', () => {
    const g = newGame(3);
    g.xp = g.need;
    step(g, { x: 0, z: 0 }, 0.016);
    expect(new Set(g.choices.map((c) => c.id)).size).toBe(3);
    const { time } = g;
    step(g, { x: 1, z: 0 }, 0.016);
    expect(g.time).toBe(time);
  });

  it('se gagne à la fin du chrono', () => {
    const g = newGame(1);
    g.time = DURATION;
    expect(step(g, { x: 0, z: 0 }, 0.016).over).toBe('win');
  });

  it('applique chaque amélioration', () => {
    for (const { id } of UPGRADES) {
      const g = newGame(1);
      g.hp = 50;
      const before = JSON.stringify([g.stats, g.hp]);
      upgrade(g, id);
      expect(JSON.stringify([g.stats, g.hp]), id).not.toBe(before);
    }
  });
});

describe('Red Dead Redemption 2 : le tir', () => {
  const run = (aiming) => {
    const range = newRange(5);
    for (let i = 0; i < 20000 && !range.over; i++) aiming(range, i);
    return range;
  };

  it('laisse tomber les bouteilles qu’on ne vise pas', () => {
    expect(run((r) => stepRange(r, 1 / 60, false))).toMatchObject({ over: true, broken: 0 });
  });

  it('permet de tout casser en marquant puis en relâchant', () => {
    const range = run((r) => {
      // On attend que toute la volée soit en l'air.
      const ready = r.bottles.every((b) => b.state === 'marque' || (b.wait <= 0 && b.y < 7));
      if (ready) for (const b of r.bottles) mark(r, b.x, b.y);
      if (r.marks.length === r.bottles.length) fire(r);
      stepRange(r, 1 / 60, r.marks.length > 0);
    });
    expect(range.broken).toBe(TOTAL);
  });

  it('tire tout seul quand le temps ralenti est épuisé', () => {
    const range = newRange(2);
    while (range.bottles[0].wait > -0.4) stepRange(range, 1 / 60, false);
    expect(mark(range, range.bottles[0].x, range.bottles[0].y)).toBeTruthy();
    for (let t = 0; t < FOCUS + 0.3; t += 1 / 60) stepRange(range, 1 / 60, true);
    expect(range.broken).toBe(1);
  });
});

describe('Hollow Knight : la grotte', () => {
  it('garde les lueurs et les bancs atteignables, tous à une place différente', () => {
    for (let seed = 1; seed <= 60; seed++) {
      const c = cave.newCave(seed);
      const reach = cave.distances(c.open, c.at);
      const spots = [...c.benches, ...c.lights];
      expect(new Set(spots).size).toBe(cave.LIGHTS + 2);
      for (const key of spots) expect(reach.has(key)).toBe(true);
    }
  });

  it('ne dessine la carte que sur un banc, et finit avec toutes les lueurs', () => {
    const c = cave.newCave(3);
    expect(c.drawn.size).toBe(0);
    const [x, y] = cave.cellOf(c.at);
    const [dx, dy] = c.open.has(cave.keyOf(x + 1, y)) ? [1, 0] : [0, 1];
    expect(cave.move(c, -1, 0)).toBe(false);
    expect(cave.move(c, dx, dy)).toBe(true);
    expect(cave.rest(c)).toBe(false);
    cave.move(c, -dx, -dy);
    expect(cave.rest(c)).toBe(true);
    expect(c.drawn.size).toBe(c.seen.size);
    expect(c.done).toBe(false);
    c.taken = [...c.lights];
    cave.rest(c);
    expect(c.done).toBe(true);
  });
});

describe('Undertale : le ventilateur', () => {
  const act = (fight, ...actions) => actions.reduce((f, a) => ut.play(f, a, 1)[0], fight);

  it('ne s’épargne qu’après trois gestes différents', () => {
    const [a, b, c] = ut.ACTS.map(({ id }) => id);
    expect(act(ut.newFight(), a, a, a, 'epargner').end).toBeNull();
    expect(act(ut.newFight(), a, b, c, 'epargner').end).toBe('epargne');
  });

  it('se casse aussi, et le café a une fin', () => {
    expect(act(ut.newFight(), 'attaquer', 'attaquer', 'attaquer').end).toBe('casse');
    const hurt = { ...ut.newFight(), hp: 4 };
    expect(act(hurt, 'cafe', 'cafe', 'cafe')).toMatchObject({ hp: ut.MAX_HP, coffee: 0 });
  });

  it('touche un cœur immobile, au plus une fois par instant de répit', () => {
    for (let turn = 1; turn <= 3; turn++) {
      let hits = 0;
      for (let seed = 1; seed <= 8; seed++) {
        const d = ut.newDodge({ turn, acts: [] }, seed);
        while (!ut.stepDodge(d, { x: 0, y: 0 }, 1 / 60));
        expect(d.hits).toBeLessThan(7);
        hits += d.hits;
      }
      expect(hits, `attaque ${turn}`).toBeGreaterThan(0);
    }
  });
});
