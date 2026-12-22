import { describe, expect, it } from 'vitest';
import { startWaves, toYaml, withNeeds } from './compose.js';
import { branch, checkout, commit, isMerged, merge, newRepo } from './gitgraph.js';
import { relax, siteGraph } from './graph.js';
import { colorize } from './highlight.js';
import { LANGUAGES, OUTPUT } from './languages.js';
import { complete, execute } from './shell.js';
import { limitTabs } from './tabs.js';

describe('Docker', () => {
  it('ajoute les dépendances et démarre dans le bon ordre', () => {
    const ids = withNeeds(['site']);
    expect(ids).toEqual(['base', 'cache', 'api', 'site']);
    expect(startWaves(ids)).toEqual([['base', 'cache'], ['api'], ['site']]);
    expect(toYaml(ids)).toContain('depends_on: [postgres, redis]');
  });

  it('refuse de démarrer sans une dépendance', () => {
    expect(() => startWaves(['api'])).toThrow(/Dépendance/);
  });
});

describe('Git', () => {
  it('fusionne une branche une seule fois', () => {
    let repo = commit(branch(newRepo(), 'essai'), 'un');
    repo = merge(checkout(repo, 'main'), 'essai');
    expect(repo.commits.at(-1).parents).toHaveLength(2);
    expect(isMerged(repo, 'essai', 'main')).toBe(true);
    expect(merge(repo, 'essai')).toBe(repo);
  });
});

describe('Terminal', () => {
  it('navigue, lit et ouvre une page', () => {
    const { cwd } = execute('cd composants', []);
    expect(cwd).toEqual(['composants']);
    expect(execute('cat gpu.txt', cwd).out[0]).toContain('RTX 5080');
    expect(execute('open ../jeux/p5r.txt', cwd).open).toBe('/jeux/persona-5-royal');
    expect(execute('cd gpu.txt', cwd).out[0]).toMatch(/fichier/);
    expect(execute('cat rien', cwd).out[0]).toMatch(/n’existe pas/);
  });

  it('complète avec Tab', () => {
    expect(complete('cat composants/gp', [])).toBe('cat composants/gpu.txt');
    expect(complete('cd per', [])).toBe('cd peripheriques/');
  });
});

describe('Opera GX', () => {
  it('endort les plus lourds, jamais l’onglet actif', () => {
    const { tabs, fits } = limitTabs(['video', 'mail', 'app'], 'video', 1200);
    expect(fits).toBe(true);
    expect(tabs.filter((t) => t.asleep).map((t) => t.id)).toEqual(['app']);
    expect(limitTabs(['video'], 'video', 100).fits).toBe(false);
  });
});

describe('Obsidian', () => {
  it('relie toutes les pages et se stabilise', () => {
    const graph = siteGraph();
    expect(graph.links).toHaveLength(graph.nodes.length - 1);
    for (let i = 0; i < 600; i++) relax(graph);
    for (const n of graph.nodes) expect(Math.hypot(n.vx, n.vy)).toBeLessThan(0.5);
  });
});

describe('VS Code et langages', () => {
  it('colorie sans perdre un caractère', () => {
    const source = "// salut\nconst t = 60; log('ok', `a\nb`);";
    const lines = colorize(source);
    expect(lines.map((l) => l.map(([, text]) => text).join('')).join('\n')).toBe(source);
    expect(lines[0][0][0]).toBe('comment');
  });

  it('le programme JavaScript affiche bien la sortie annoncée', () => {
    const out = [];
    const run = new Function('console', LANGUAGES[0].code);
    run({ log: (...args) => out.push(args.join(' ')) });
    expect(out).toEqual(OUTPUT);
  });
});
