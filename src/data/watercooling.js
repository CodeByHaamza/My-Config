// Données de la page Watercooling — specs (source : docs/config.md) + scénarios
// de charge pour le circuit de refroidissement interactif.

export const wcHero = {
  name: 'ROG Ryuo IV SLC',
  variant: 'Asus · AIO 360 mm ARGB',
  tagline: 'Écran AMOLED 6,67" 2K · pompe 3200 RPM · 3 × ventilateurs ARGB',
  acronym: 'AIO',
  term: 'aio',
  price: '380 €',
  punchline:
    "En clair : c'est le climatiseur du processeur — il aspire la chaleur des calculs et la rejette hors du boîtier pour garder le CPU au frais.",
};

export const wcSpecs = [
  {
    label: 'Type',
    value: 'AIO 360 mm',
    detail: 'Watercooling tout-en-un, scellé et prêt à poser',
    tip: 'aio',
  },
  {
    label: 'Écran',
    value: 'AMOLED 6,67"',
    detail: '2K coulissant · temp CPU & animations en direct',
    tip: 'ecranAmoled',
  },
  {
    label: 'Pompe',
    value: '3200 RPM',
    detail: 'Fait circuler le liquide · plaque froide cuivre',
    tip: 'pompe',
  },
  {
    label: 'Radiateur',
    value: '360 mm',
    detail: 'Aluminium · tubes FEP gainés 200 mm',
    tip: 'radiateur',
  },
  {
    label: 'Ventilateurs',
    value: '3 × ARGB',
    detail: 'ROG MF-12C 120 mm · 71,44 CFM · 39,6 dBA',
    tip: 'argb',
  },
  {
    label: 'Compatibilité',
    value: 'AM5 / LGA 1700',
    detail: 'AM4 · LGA 1851 · garantie 6 ans',
    tip: 'socket',
  },
];

// Scénarios de charge pour le circuit interactif. `cpuTemp` : température CPU
// stabilisée AVEC le watercooling. `pump`/`fan` : régimes (pour la vitesse des
// animations). `withoutWc` : ce qu'atteindrait le CPU SANS refroidissement
// (throttling à Tjmax 95 °C).
export const wcLoads = [
  {
    id: 'idle',
    label: 'Repos',
    description: 'Bureau, navigation : le CPU chauffe à peine, la pompe tourne au ralenti.',
    cpuTemp: 38,
    pump: 1800,
    fan: 800,
    withoutWc: 50,
  },
  {
    id: 'gaming',
    label: 'Gaming',
    description: 'En jeu, le CPU monte en température ; le watercooling encaisse sans forcer.',
    cpuTemp: 62,
    pump: 2600,
    fan: 1600,
    withoutWc: 85,
  },
  {
    id: 'max',
    label: 'Charge max',
    description:
      'Rendu 3D, tous les cœurs à fond : la pompe et les ventilateurs passent à plein régime.',
    cpuTemp: 82,
    pump: 3200,
    fan: 2650,
    withoutWc: 95,
  },
];
