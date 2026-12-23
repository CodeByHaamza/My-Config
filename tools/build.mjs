// Le site complet : une compilation par langue, en même temps, puis une page
// HTML par adresse. Les deux langues partagent images, modèles et bibliothèques.
import { spawn } from 'node:child_process';
import { cpSync, rmSync } from 'node:fs';

const node = (...args) =>
  new Promise((done, fail) => {
    // NODE_ENV fixé : `--mode en` reste une compilation de production.
    const env = { ...process.env, NODE_ENV: 'production' };
    spawn(process.execPath, args, { stdio: 'inherit', env }).on('exit', (code) =>
      code ? fail(new Error(`${args.join(' ')} : code ${code}`)) : done(),
    );
  });

const VITE = 'node_modules/vite/bin/vite.js';
const EN = 'node_modules/.cache/site-en';
await Promise.all([
  node(VITE, 'build', '--logLevel', 'warn'),
  node(VITE, 'build', '--logLevel', 'warn', '--mode', 'en', '--outDir', EN, '--emptyOutDir'),
]);
cpSync(`${EN}/assets`, 'dist/assets', { recursive: true });
cpSync(`${EN}/index.html`, 'dist/en/index.html');
rmSync(EN, { recursive: true });
await node('tools/prerender.mjs');
await node('tools/budget.mjs');
