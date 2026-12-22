import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { ROUTES } from '@/app/routes.jsx';
import {
  GAMES,
  HARDWARE,
  PERIPHERALS,
  SOFTWARE,
  UNIVERSES,
  findPage,
  getNeighbors,
} from './siteMap.js';

const pages = UNIVERSES.flatMap((u) => [u, ...(u.items ?? [])]);

describe('siteMap', () => {
  it('décrit exactement les routes du site', () => {
    const paths = pages.map((p) => p.path);
    expect(new Set(paths).size).toBe(paths.length);
    expect([...paths].sort()).toEqual(Object.keys(ROUTES).sort());
  });

  it('pointe vers des images locales qui existent, ou vers Steam', () => {
    for (const { poster } of [...HARDWARE, ...PERIPHERALS])
      expect(existsSync(`public${poster}`), poster).toBe(true);
    for (const { id, cover, hero, thumb } of GAMES)
      for (const url of [cover, hero, thumb])
        expect(url, id).toMatch(/^https:\/\/shared\.[a-z]+\.steamstatic\.com\//);
  });

  it('donne une couleur à chaque page, jamais deux fois la même dans une famille', () => {
    for (const items of [HARDWARE, PERIPHERALS, GAMES, SOFTWARE]) {
      const colors = items.map((i) => i.accent);
      expect(colors.every((c) => /^#[0-9a-f]{6}$/.test(c))).toBe(true);
      expect(new Set(colors).size).toBe(colors.length);
    }
  });

  it('retrouve une page malgré le slash final', () => {
    expect(findPage('/composants/gpu/')?.id).toBe('gpu');
    expect(findPage('/nulle-part')).toBeNull();
  });

  it('donne les voisins, et null aux extrémités', () => {
    expect(getNeighbors(HARDWARE, 'gpu').prev).toBeNull();
    expect(getNeighbors(HARDWARE, 'gpu').next.id).toBe('cpu');
    expect(getNeighbors(GAMES, GAMES.at(-1).id).next).toBeNull();
    expect(() => getNeighbors(GAMES, 'tetris')).toThrow(/Page inconnue/);
  });
});
