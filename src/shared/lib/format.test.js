import { expect, it } from 'vitest';
import { decimal, euros, inSentence, rounded } from './format.js';

const plain = (text) => text.replace(/\s/g, ' ');

it('écrit les nombres et les prix à la française', () => {
  expect(plain(euros(1480))).toBe('1 480 €');
  expect(decimal(2, 1)).toBe('2,0');
  expect(plain(rounded(25600))).toBe('25 600');
});

it('met une phrase au milieu d’une autre sans abîmer les sigles', () => {
  expect(inSentence('Pirate Night City')).toBe('pirate Night City');
  expect(inSentence('AAA games')).toBe('AAA games');
});
