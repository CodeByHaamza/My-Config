// Après la compilation : un index.html par page et par langue, avec son titre, sa
// description et son image d'aperçu, plus 404.html, sitemap.xml et robots.txt.
// Un lien partagé montre la bonne page, et GitHub Pages répond 200 partout.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pagesOf, slug } from './pages.mjs';

const SITE = (process.env.SITE_URL ?? 'https://codebyhaamza.github.io/My-Config').replace(
  /\/$/,
  '',
);

const LANGS = {
  fr: {
    folder: '',
    locale: 'fr_FR',
    noscript: 'Ce site est en 3D : il a besoin de JavaScript pour s’afficher.',
    intro: {
      '/': 'Mon PC en 3D, démontable pièce par pièce. Composants, périphériques, jeux et logiciels : 41 pages à manipuler.',
      '/composants': 'Les huit pièces du PC, à démonter en défilant.',
      '/peripheriques': 'Écrans, clavier, souris et manette, chacun avec son banc d’essai.',
      '/jeux': 'Douze jeux, douze pages, chacune dans son univers et avec quelque chose à jouer.',
      '/logiciels': 'Mes outils de tous les jours, chacun avec quelque chose à essayer.',
      '/profil': 'Hamza Karrouchi, étudiant et développeur full-stack en alternance à Nice.',
    },
  },
  en: {
    folder: '/en',
    locale: 'en_GB',
    noscript: 'This site is in 3D: it needs JavaScript to show up.',
    intro: {
      '/': 'My PC in 3D, ready to take apart piece by piece. Components, peripherals, games and software: 41 pages to play with.',
      '/composants': 'The eight parts of the PC, taken apart as you scroll.',
      '/peripheriques': 'Monitors, keyboard, mouse and controller, each with its own test bench.',
      '/jeux': 'Twelve games, twelve pages, each in its own world and with something to play.',
      '/logiciels': 'My everyday tools, each with something to try.',
      '/profil': 'Hamza Karrouchi, student and full-stack developer in Nice, France.',
    },
  },
};

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const urlOf = (lang, path) => `${SITE}${LANGS[lang].folder}${path === '/' ? '/' : `${path}/`}`;

function render(template, lang, page) {
  const { intro, locale, noscript } = LANGS[lang];
  const title = page.path === '/' ? 'My Config' : `${page.title}, My Config`;
  const about =
    intro[page.path] ??
    (page.model ? `${page.model}. ${page.spec}.` : `${page.title}. ${page.pitch}.`);
  const url = urlOf(lang, page.path);
  const local = `og/${slug(page.path)}.jpg`;
  if (!page.hero && !existsSync(`dist/${local}`))
    throw new Error(`Aperçu manquant : public/${local}`);
  const head = [
    `<link rel="canonical" href="${url}" />`,
    ...Object.keys(LANGS).map(
      (other) => `<link rel="alternate" hreflang="${other}" href="${urlOf(other, page.path)}" />`,
    ),
    '<meta property="og:type" content="website" />',
    `<meta property="og:locale" content="${locale}" />`,
    '<meta property="og:site_name" content="My Config" />',
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(about)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${escape(page.hero ?? `${SITE}/${local}`)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
  ].join('\n    ');
  return template
    .replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`)
    .replace(/(name="description"\s+content=")[^"]*/, `$1${escape(about)}`)
    .replace(/<noscript>.*?<\/noscript>/, `<noscript>${noscript}</noscript>`)
    .replace('<!-- apercu -->', head);
}

const urls = [];
for (const lang of Object.keys(LANGS)) {
  const root = `dist${LANGS[lang].folder}`;
  const template = readFileSync(`${root}/index.html`, 'utf8');
  if (lang === 'fr')
    writeFileSync(
      'dist/404.html',
      template.replace('<!-- apercu -->', '<meta name="robots" content="noindex" />'),
    );
  for (const page of await pagesOf(lang)) {
    const folder = page.path === '/' ? root : root + page.path;
    mkdirSync(folder, { recursive: true });
    writeFileSync(`${folder}/index.html`, render(template, lang, page));
    urls.push(urlOf(lang, page.path));
  }
}

writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((url) => `  <url><loc>${url}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`${urls.length} pages prérendues pour ${SITE}`);
