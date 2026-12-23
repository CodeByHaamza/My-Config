// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { DICTIONARY, missing, modelLabels, sources } from '../../tools/i18n/liste.mjs';
import { findTexts, translate } from '../../tools/i18n/textes.mjs';
import { MODELS, lookupFor } from '../../tools/i18n/vite.mjs';
import { readFileSync } from 'node:fs';

const english = (code, words) => translate(code, 'essai.jsx', (key) => words[key]);

describe('le site en anglais', () => {
  it('a une traduction pour chaque texte du code', async () => {
    expect(await missing()).toEqual({});
  });

  it('ne garde aucune traduction qui ne sert plus', async () => {
    const used = { [MODELS]: new Set(modelLabels()) };
    for (const file of await sources())
      used[file] = new Set(findTexts(readFileSync(file, 'utf8'), file).map(({ key }) => key));
    const everywhere = new Set(Object.values(used).flatMap((keys) => [...keys]));
    const unused = Object.entries(DICTIONARY).flatMap(([file, words]) =>
      Object.keys(words).filter((key) => !(used[file] ?? everywhere).has(key)),
    );
    expect(unused).toEqual([]);
  });

  it('garde les mêmes valeurs dans les phrases à trous', () => {
    const holes = (text) => [...text.matchAll(/\{\d+\}/g)].map(String).sort();
    for (const words of Object.values(DICTIONARY))
      for (const [fr, en] of Object.entries(words)) expect(holes(en), fr).toEqual(holes(fr));
  });

  it('remplace les textes et laisse le code tranquille', () => {
    expect(
      english(`<p className="a" title="Prix">Le <b>PC</b> : {prix} €</p>`, {
        Prix: 'Price',
        Le: 'The',
        ':': '⌫:',
      }),
    ).toBe(`<p className="a" title={'Price'}>The <b>PC</b>: {prix} €</p>`);
    expect(
      english('`${n} pages sur ${t(`Bonjour`)}`', {
        '{0} pages sur {1}': '{1}, {0} pages',
        Bonjour: 'It’s',
      }),
    ).toBe("`${t('It’s')}, ${n} pages`");
  });

  it('ne traduit un mot seul que dans son propre fichier', () => {
    const lookup = lookupFor({ '*': { base: 'x' }, 'a.js': { envie: 'envy' } }, 'a.js');
    expect([lookup('base'), lookup('envie')]).toEqual([undefined, 'envy']);
    expect(lookup('base', 'jsx')).toBe('x');
  });
});
