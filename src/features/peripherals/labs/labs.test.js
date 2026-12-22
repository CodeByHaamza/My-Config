import { describe, expect, it } from 'vitest';
import { fromSlider, travel } from './dpi.js';
import { estimateHz, held } from './hertz.js';
import { judge } from './parry.js';
import { resolveDirection } from './speedTap.js';

describe('ateliers des périphériques', () => {
  it('DPI : un pouce de main vaut exactement le réglage', () => {
    expect(travel(1600, 2.54)).toBe(1600);
    expect(travel(25600)).toBe(10079);
    expect(fromSlider(0)).toBe(100);
    expect(fromSlider(1)).toBe(25600);
  });

  it('Speed Tap : la dernière touche gagne, sinon elles s’annulent', () => {
    expect(resolveDirection(['left', 'right'], true)).toBe(1);
    expect(resolveDirection(['right', 'left'], true)).toBe(-1);
    expect(resolveDirection(['left', 'right'], false)).toBe(0);
    expect(resolveDirection(['left'], false)).toBe(-1);
  });

  it('parade : la fenêtre parfaite est plus serrée que le blocage', () => {
    expect(judge(0.05)).toBe('parfait');
    expect(judge(-0.12)).toBe('bloque');
    expect(judge(0.4)).toBe('rate');
  });

  it('hertz : médiane insensible aux images perdues, et image tenue', () => {
    expect(estimateHz([...Array(40).fill(1000 / 144), 60, 80])).toBe(144);
    expect(estimateHz([16])).toBeNull();
    expect(held(0.99 / 60, 60)).toBe(0);
    expect(held(1.5 / 60, 60)).toBeCloseTo(1 / 60);
  });
});
