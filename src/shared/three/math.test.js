import { describe, expect, it } from 'vitest';
import { damp, plateau, ramp, sampleShots, stagger } from './math.js';

describe('courbes d’animation', () => {
  it('ramp et plateau restent bornés entre 0 et 1', () => {
    expect(ramp(-1, 0, 1)).toBe(0);
    expect(ramp(2, 0, 1)).toBe(1);
    expect(plateau(0.5, 0.1, 0.2, 0.8, 0.9)).toBe(1);
    expect(plateau(0.95, 0.1, 0.2, 0.8, 0.9)).toBe(0);
  });

  it('fait partir les pièces dans l’ordre et les amène toutes au bout', () => {
    expect(stagger(0.4, 0)).toBeGreaterThan(stagger(0.4, 0.8));
    expect(stagger(1, 1)).toBe(1);
    expect(stagger(0, 0)).toBe(0);
  });

  it('interpole les plans de caméra et tient les extrémités', () => {
    const shots = [
      { at: 0, az: 0, zoom: 1 },
      { at: 1, az: 90, zoom: 2 },
    ];
    expect(sampleShots(shots, 0.5).az).toBeCloseTo(45);
    expect(sampleShots(shots, 5).zoom).toBe(2);
  });

  it('amortit de la même façon quel que soit le pas de temps', () => {
    const once = damp(0, 1, 5, 0.1);
    const twice = damp(damp(0, 1, 5, 0.05), 1, 5, 0.05);
    expect(once).toBeCloseTo(twice, 6);
  });
});
