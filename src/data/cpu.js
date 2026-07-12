// Données de la page CPU — specs d'affichage (source : docs/config.md,
// fiche technique AMD). Chaque spec porte un `tip` : la clé du glossaire
// (src/data/glossaire.js) qui vulgarise le terme.

export const cpuHero = {
  name: 'Ryzen 9 9950X3D',
  variant: 'AMD · Zen 5 « Granite Ridge »',
  tagline: '16 cœurs / 32 threads · jusqu’à 5.7 GHz · 128 Mo de 3D V-Cache',
  acronym: 'CPU',
  term: 'cpuAcronym',
  price: '700 €',
  punchline:
    "En clair : c'est le cerveau du PC — il réfléchit pour tout le monde, et il pense à 16 choses en même temps.",
};

// Coupe stylisée du processeur X3D, de haut en bas. La couche 3D V-Cache est
// la techno signature : du cache empilé en plus, collé au die des cœurs.
export const vcacheLayers = [
  {
    id: 'ihs',
    label: 'Capot (IHS)',
    highlight: false,
    desc: 'La plaque métallique qui protège la puce et évacue la chaleur vers le watercooling.',
  },
  {
    id: 'cores',
    label: 'Die des cœurs',
    highlight: false,
    desc: "La galette de silicium où vivent les 16 cœurs — c'est là que les calculs se font.",
  },
  {
    id: 'vcache',
    label: '3D V-Cache (+64 Mo)',
    highlight: true,
    desc: 'La couche de cache supplémentaire empilée en 3D, la signature des X3D. Elle triple le cache disponible et donne aux jeux un accès quasi instantané aux données.',
  },
  {
    id: 'l3',
    label: 'Cache L3 de base (32 Mo)',
    highlight: false,
    desc: 'Le cache « normal » intégré au die. Avec le V-Cache par-dessus, on atteint 128 Mo au total.',
  },
  {
    id: 'substrate',
    label: 'Substrat',
    highlight: false,
    desc: 'La base du processeur, avec les contacts qui se clipsent sur le socket AM5 de la carte mère.',
  },
];

export const cpuSpecs = [
  {
    label: 'Cœurs / Threads',
    value: '16 / 32',
    detail: 'SMT : chaque cœur mène 2 tâches de front',
    tip: 'coeurs',
  },
  {
    label: 'Fréquence',
    value: '5.7 GHz boost',
    detail: 'Base 4.3 GHz · Precision Boost 2',
    tip: 'boost',
  },
  {
    label: 'Cache L3',
    value: '128 Mo',
    detail: '3D V-Cache 2e génération, empilé verticalement',
    tip: 'cache3d',
  },
  {
    label: 'Architecture',
    value: 'Zen 5',
    detail: 'Gravure TSMC 4 nm · lancé en mars 2025',
    tip: 'architecture',
  },
  {
    label: 'TDP',
    value: '170 W',
    detail: 'Tjmax 95 °C — watercooling recommandé',
    tip: 'tdp',
  },
  {
    label: 'Plateforme',
    value: 'Socket AM5',
    detail: 'PCIe 5.0 (28 voies) · DDR5 dual-channel · EXPO',
    tip: 'socket',
  },
];

// Scénarios de charge simulée pour le visualiseur des 16 cœurs.
// `pattern` : niveau de charge cible (0-1) par cœur.
// `temp` / `clock` : température et fréquence effective visées (jauges live).
export const cpuWorkloads = [
  {
    id: 'idle',
    label: 'Repos',
    description: 'Bureau, navigation : quelques cœurs travaillent à peine, les autres dorment.',
    pattern: [0.12, 0.08, 0.05, 0.03, 0.02, 0.02, 0.01, 0.01, 0.01, 0.01, 0, 0, 0, 0, 0, 0],
    temp: 42,
    clock: 5.7,
  },
  {
    id: 'gaming',
    label: 'Gaming',
    description:
      'Un jeu sollicite surtout 6 à 8 cœurs — ceux collés au 3D V-Cache, le cache géant qui adore les jeux.',
    pattern: [
      0.9, 0.85, 0.8, 0.75, 0.7, 0.65, 0.5, 0.45, 0.15, 0.12, 0.1, 0.08, 0.08, 0.06, 0.05, 0.05,
    ],
    temp: 68,
    clock: 5.5,
  },
  {
    id: 'rendering',
    label: 'Rendu 3D',
    description:
      'Export vidéo, Blender : les 16 cœurs foncent à 100 % — c’est là que 16 cœurs écrasent 8.',
    pattern: [1, 1, 0.98, 1, 0.97, 1, 1, 0.99, 1, 0.98, 1, 1, 0.97, 1, 0.99, 1],
    temp: 87,
    clock: 5.1,
  },
];

// Benchmark comparatif : le 9950X3D face à d'autres processeurs. Indices
// relatifs (100 = le meilleur du comparatif) issus de moyennes de tests
// presse — indicatifs, ils varient selon les jeux/logiciels et les réglages.
export const cpuBenchmarks = [
  {
    id: 'gaming',
    label: 'Jeu (FPS moyen 1080p)',
    note: 'En pur gaming, les X3D dominent grâce au 3D V-Cache. Le 9800X3D (8 cœurs) est même l’égal du 9950X3D ici — mais il s’effondre dès qu’on lui demande autre chose (voir onglet suivant).',
    data: [
      { cpu: 'Ryzen 7 9800X3D', score: 100 },
      { cpu: 'Ryzen 9 9950X3D', score: 99, isMine: true },
      { cpu: 'Ryzen 9 7950X3D', score: 93 },
      { cpu: 'Intel Core i9-14900K', score: 90 },
      { cpu: 'Ryzen 9 9950X', score: 86 },
    ],
  },
  {
    id: 'multi',
    label: 'Création (multi-cœur)',
    note: 'Rendu 3D, export vidéo, compilation : les 16 cœurs prennent le large. Le 9800X3D, avec ses 8 cœurs, décroche nettement.',
    data: [
      { cpu: 'Ryzen 9 9950X3D', score: 100, isMine: true },
      { cpu: 'Ryzen 9 9950X', score: 99 },
      { cpu: 'Intel Core i9-14900K', score: 91 },
      { cpu: 'Ryzen 9 7950X3D', score: 86 },
      { cpu: 'Ryzen 7 9800X3D', score: 62 },
    ],
  },
  {
    id: 'single',
    label: 'Réactivité (mono-cœur)',
    note: 'La vitesse d’un seul cœur — ce qui rend le système « nerveux » au quotidien. Tout le haut de gamme se tient dans un mouchoir.',
    data: [
      { cpu: 'Ryzen 9 9950X3D', score: 100, isMine: true },
      { cpu: 'Ryzen 9 9950X', score: 99 },
      { cpu: 'Intel Core i9-14900K', score: 98 },
      { cpu: 'Ryzen 7 9800X3D', score: 96 },
      { cpu: 'Ryzen 9 7950X3D', score: 91 },
    ],
  },
];
