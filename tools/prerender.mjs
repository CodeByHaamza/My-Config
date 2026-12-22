// Après `vite build` : un index.html par page, avec son titre, sa description et
// son image d'aperçu, plus 404.html, sitemap.xml et robots.txt. Un lien partagé
// montre donc la bonne page, et GitHub Pages répond 200 sur chaque adresse.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { PAGES, slug } from './pages.mjs';

const SITE = (process.env.SITE_URL ?? 'https://codebyhaamza.github.io/My-Config').replace(
  /\/$/,
  '',
);
const template = readFileSync('dist/index.html', 'utf8');

const INTRO = {
  '/': 'Mon PC en 3D, démontable pièce par pièce. Composants, périphériques, jeux et logiciels : 38 pages à manipuler.',
  '/composants': 'Les huit pièces du PC, à démonter en défilant.',
  '/peripheriques': 'Écrans, clavier, souris et manette, chacun avec son banc d’essai.',
  '/jeux': 'Neuf jeux, neuf pages, chacune dans son univers et avec quelque chose à jouer.',
  '/logiciels': 'Mes outils de tous les jours, chacun avec quelque chose à essayer.',
  '/profil': 'Hamza Karrouchi, étudiant et développeur full-stack en alternance à Nice.',
};
const describe = (page) =>
  INTRO[page.path] ??
  (page.model ? `${page.model}. ${page.spec}.` : `${page.title}. ${page.pitch}.`);

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const page of PAGES) {
  const title = page.path === '/' ? 'My Config' : `${page.title}, My Config`;
  const url = page.path === '/' ? `${SITE}/` : `${SITE}${page.path}/`;
  const local = `og/${slug(page.path)}.jpg`;
  const image = page.hero ?? `${SITE}/${local}`;
  if (!page.hero && !existsSync(`dist/${local}`))
    throw new Error(`Aperçu manquant : public/${local}`);
  const head = [
    `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="fr_FR" />',
    '<meta property="og:site_name" content="My Config" />',
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(describe(page))}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${escape(image)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
  ].join('\n    ');
  const html = template
    .replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`)
    .replace(/(name="description"\s+content=")[^"]*/, `$1${escape(describe(page))}`)
    .replace('<!-- apercu -->', head);
  const folder = `dist${page.path === '/' ? '' : page.path}`;
  mkdirSync(folder, { recursive: true });
  writeFileSync(`${folder}/index.html`, html);
}

writeFileSync(
  'dist/404.html',
  template.replace('<!-- apercu -->', '<meta name="robots" content="noindex" />'),
);
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGES.map(
    (p) => `  <url><loc>${SITE}${p.path === '/' ? '/' : `${p.path}/`}</loc></url>`,
  ).join('\n')}\n</urlset>\n`,
);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`${PAGES.length} pages prérendues pour ${SITE}`);
