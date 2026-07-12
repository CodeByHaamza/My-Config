// Données de la page CPU — specs d'affichage (source : docs/config.md,
// fiche technique AMD). Chaque spec porte un `tip` : la clé du glossaire
// (src/data/glossaire.js) qui vulgarise le terme.

export const cpuHero = {
  name: 'Ryzen 9 9950X3D',
  variant: 'AMD · Zen 5 « Granite Ridge »',
  tagline: '16 cœurs / 32 threads · jusqu’à 5.7 GHz · 128 Mo de 3D V-Cache',
  punchline:
    "En clair : c'est le cerveau du PC — il réfléchit pour tout le monde, et il pense à 16 choses en même temps.",
};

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
export const cpuWorkloads = [
  {
    id: 'idle',
    label: 'Repos',
    description: 'Bureau, navigation : quelques cœurs travaillent à peine, les autres dorment.',
    pattern: [0.12, 0.08, 0.05, 0.03, 0.02, 0.02, 0.01, 0.01, 0.01, 0.01, 0, 0, 0, 0, 0, 0],
  },
  {
    id: 'gaming',
    label: 'Gaming',
    description:
      'Un jeu sollicite surtout 6 à 8 cœurs — ceux collés au 3D V-Cache, le cache géant qui adore les jeux.',
    pattern: [
      0.9, 0.85, 0.8, 0.75, 0.7, 0.65, 0.5, 0.45, 0.15, 0.12, 0.1, 0.08, 0.08, 0.06, 0.05, 0.05,
    ],
  },
  {
    id: 'rendering',
    label: 'Rendu 3D',
    description:
      'Export vidéo, Blender : les 16 cœurs foncent à 100 % — c’est là que 16 cœurs écrasent 8.',
    pattern: [1, 1, 0.98, 1, 0.97, 1, 1, 0.99, 1, 0.98, 1, 1, 0.97, 1, 0.99, 1],
  },
];
