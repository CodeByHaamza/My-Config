import { describe, it, expect } from 'vitest';
import { components, findComponent } from './specs.js';

describe('specs', () => {
  it('charge la config avec au moins un composant par catégorie clé', () => {
    expect(components.length).toBeGreaterThan(0);
    expect(findComponent('Processeur')).toBeDefined();
    expect(findComponent('Carte graphique')).toBeDefined();
  });

  it('a un prix numérique positif pour chaque composant', () => {
    for (const component of components) {
      expect(typeof component.price).toBe('number');
      expect(component.price).toBeGreaterThan(0);
    }
  });
});
