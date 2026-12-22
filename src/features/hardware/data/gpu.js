import { asset } from '@/shared/lib/asset.js';
// Données de la page GPU — specs d'affichage (source : docs/config.md) et
// benchmarks FPS (moyennes arrondies de tests presse de la RTX 5080 :
// TechPowerUp, Tom's Hardware, Les Numériques — à préciser au fil des relevés).
// Chaque spec porte un `tip` : la clé du glossaire (src/data/glossaire.js)
// qui vulgarise le terme pour les non-initiés.

export const gpuHero = {
  name: 'GeForce RTX 5080',
  variant: 'Gigabyte GAMING OC',
  tagline: '16 Go GDDR7 · Architecture Blackwell · DLSS 4.5',
  acronym: 'GPU',
  term: 'gpuAcronym',
  price: '1 480 €',
  punchline:
    "En clair : c'est l'artiste du PC, elle dessine chaque image que tu vois à l'écran, jusqu'à des centaines de fois par seconde.",
};

export const gpuSpecs = [
  {
    label: 'GPU',
    value: 'NVIDIA Blackwell',
    detail: 'Ray tracing 4e gén. · Tensor Cores 5e gén.',
    tip: 'blackwell',
  },
  {
    label: 'Mémoire',
    value: '16 Go GDDR7',
    detail: 'Bus 256-bit',
    tip: 'gddr7',
  },
  {
    label: 'Fréquence cœur',
    value: '2730 MHz',
    detail: 'Overclock usine (référence : 2617 MHz)',
    tip: 'overclock',
  },
  {
    label: 'Technologies',
    value: 'DLSS 4.5',
    detail: 'Multi Frame Generation · Reflex · NVIDIA ACE',
    tip: 'dlss',
  },
  {
    label: 'Refroidissement',
    value: 'WINDFORCE',
    detail: 'Ventilateurs Hawk · vapor chamber · mode 0dB',
    tip: 'vaporChamber',
  },
  {
    label: 'RGB Halo',
    value: 'Triple anneau',
    detail: 'Sync GIGABYTE CONTROL CENTER · Dual BIOS',
    tip: 'dualBios',
  },
];

// FPS moyens (RT/Ultra) — rendu natif vs DLSS (mode Qualité + Frame Generation).
export const gpuBenchmarks = [
  {
    id: 'cyberpunk',
    game: 'Cyberpunk 2077',
    settings: 'Ray Tracing Ultra',
    note: 'Le pire cauchemar des cartes graphiques : ray tracing massif dans Night City.',
    data: [
      { resolution: '1080p', natif: 95, dlss: 168 },
      { resolution: '1440p', natif: 64, dlss: 128 },
      { resolution: '4K', natif: 33, dlss: 88 },
    ],
  },
  {
    id: 'rdr2',
    game: 'Red Dead Redemption 2',
    settings: 'Ultra',
    note: 'Monde ouvert très détaillé mais sans ray tracing : la carte respire.',
    data: [
      { resolution: '1080p', natif: 168, dlss: 196 },
      { resolution: '1440p', natif: 138, dlss: 172 },
      { resolution: '4K', natif: 92, dlss: 121 },
    ],
  },
  {
    id: 'revillage',
    game: 'Resident Evil Village',
    settings: 'Ray Tracing max',
    note: 'Moteur RE très bien optimisé : ray tracing activé et ça reste ultra fluide.',
    data: [
      { resolution: '1080p', natif: 210, dlss: 240 },
      { resolution: '1440p', natif: 170, dlss: 205 },
      { resolution: '4K', natif: 105, dlss: 142 },
    ],
  },
];

// Comparateur RTX ON/OFF : captures officielles NVIDIA (paires réelles
// on/off), stockées dans public/assets/images/rtx/. Jaquettes officielles
// (CDN Steam) dans public/assets/images/covers/.
const COVERS = asset('/assets/images/covers');
const RTX = asset('/assets/images/rtx');

export const rtxScenes = [
  {
    id: 'cyberpunk',
    name: 'Cyberpunk 2077',
    meta: 'Path tracing · Phantom Liberty',
    cover: `${COVERS}/cyberpunk2077.jpg`,
    on: `${RTX}/cyberpunk_rtx_on.webp`,
    off: `${RTX}/cyberpunk_rtx_off.webp`,
    difference:
      'éclairage entièrement simulé (path tracing) : néons reflétés dans la rue, ombres douces, lumière qui rebondit sur chaque surface',
    credit: 'NVIDIA × CD PROJEKT RED',
  },
  {
    id: 'wukong',
    name: 'Black Myth: Wukong',
    meta: 'Full ray tracing · reflets',
    cover: `${COVERS}/wukong.jpg`,
    on: `${RTX}/wukong_rtx_on.jpg`,
    off: `${RTX}/wukong_rtx_off.jpg`,
    difference: "reflets fidèles dans l'eau et détails de lumière sur les surfaces mouillées",
    credit: 'NVIDIA × Game Science',
  },
  {
    id: 'half_life2',
    name: 'Half-Life 2 RTX',
    meta: 'Path tracing (remaster RTX)',
    cover: `${COVERS}/half_life2_rtx.jpg`,
    on: `${RTX}/half_life2_rtx_on.jpg`,
    off: `${RTX}/half_life2_rtx_off.jpg`,
    difference:
      'un classique de 2004 transfiguré : éclairage global réaliste, matériaux retravaillés, ombres naturelles',
    credit: 'NVIDIA × Valve (RTX Remix)',
  },
  {
    id: 'control',
    name: 'Control',
    meta: 'Ray tracing · reflets & GI',
    cover: `${COVERS}/control.jpg`,
    on: `${RTX}/control_rtx_on.jpg`,
    off: `${RTX}/control_rtx_off.jpg`,
    difference: 'reflets nets sur les vitres et sols polis, éclairage indirect des halls',
    credit: 'NVIDIA × Remedy',
  },
  {
    id: 'minecraft',
    name: 'Minecraft with RTX',
    meta: 'Path tracing complet',
    cover: `${COVERS}/minecraft_rtx.jpg`,
    on: `${RTX}/minecraft_rtx_on.jpg`,
    off: `${RTX}/minecraft_rtx_off.jpg`,
    difference:
      'même des cubes deviennent spectaculaires : lumière volumétrique, eau réfléchissante, ombres douces',
    credit: 'NVIDIA × Mojang',
  },
  {
    id: 'quake2',
    name: 'Quake II RTX',
    meta: 'Path tracing (1997 remasterisé)',
    cover: `${COVERS}/quake2_rtx.jpg`,
    on: `${RTX}/quake2_rtx_on.jpg`,
    off: `${RTX}/quake2_rtx_off.jpg`,
    difference: 'un jeu de 1997 entièrement ré-éclairé par le ray tracing en temps réel',
    credit: 'NVIDIA × id Software',
  },
];

// Vidéos YouTube pour « sentir » les FPS et voir de vrais benchmarks.
export const fpsVideos = [
  {
    id: 'cyberpunk',
    name: 'Cyberpunk 2077',
    meta: '30 FPS vs 60 FPS, sens la différence',
    cover: `${COVERS}/cyberpunk2077.jpg`,
    youtubeId: 'd6iNRbJbnpM',
  },
  {
    id: 'rdr2',
    name: 'Red Dead Redemption 2',
    meta: '1 → 60 FPS côte à côte',
    cover: `${COVERS}/rdr2.jpg`,
    youtubeId: 'ho10tht7WMA',
  },
  {
    id: 'forza',
    name: 'Forza Horizon 5',
    meta: '1 → 60 FPS côte à côte',
    cover: `${COVERS}/forza_horizon5.jpg`,
    youtubeId: 'yb29HUFseqw',
  },
  {
    id: 'gta5',
    name: 'GTA 5',
    meta: '1 → 100 FPS côte à côte',
    cover: `${COVERS}/gta5.jpg`,
    youtubeId: 'ESLdzYs8Bj4',
  },
  {
    id: 'multi',
    name: 'RTX 5080 vs RTX 5090',
    meta: 'Multi-jeux 1440p/4K, time codes par jeu dans la vidéo',
    cover: null,
    youtubeId: 'N35qSMIZJc0',
  },
];

// Jaquettes réutilisées par le sélecteur du graphique FPS.
export const gpuBenchCovers = {
  cyberpunk: `${COVERS}/cyberpunk2077.jpg`,
  rdr2: `${COVERS}/rdr2.jpg`,
  revillage: `${COVERS}/re_village.jpg`,
};
