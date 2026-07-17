// Données de la page Boîtier — be quiet! Shadow Base 800 FX (BGW63).

export const caseHero = {
  name: 'SHADOW BASE 800 FX',
  variant: 'be quiet! · Grand Tour · E-ATX',
  tagline: 'Verre trempé teinté · façade mesh · 4× Light Wings ARGB',
  acronym: 'E-ATX',
  term: 'eatx',
  price: '220 €',
  punchline:
    "En clair : c'est la maison de tous les composants — celle qui les protège, canalise l'air pour les garder au frais, et les met en valeur derrière sa vitre.",
};

export const caseSpecs = [
  {
    label: 'Type',
    value: 'Grand Tour',
    detail: 'Verre trempé teinté · façade mesh (airflow)',
    tip: 'airflowMesh',
  },
  {
    label: 'Format carte mère',
    value: 'E-ATX',
    detail: 'Des très grandes cartes mères au Mini-ITX',
    tip: 'eatx',
  },
  {
    label: 'Ventilation',
    value: '4 × 140 mm',
    detail: 'Light Wings PWM ARGB · < 20,6 dB',
    tip: 'argb',
  },
  {
    label: 'Watercooling',
    value: 'AIO 420 mm',
    detail: 'Radiateur en façade ou en haut',
    tip: 'radiateur',
  },
  {
    label: 'Connectique',
    value: 'USB-C',
    detail: '+ 2 × USB 3.1 · jacks micro/casque',
    tip: 'usbc',
  },
  {
    label: 'Dimensions',
    value: '550 × 247 × 503',
    detail: '12,3 kg · garantie 3 ans',
  },
];

// Vue à travers la vitre : chaque pièce du build à sa place dans le boîtier
// (coordonnées en % du conteneur). Cliquable → page du composant.
// L'ordre = ordre de rendu : la carte mère (fond) d'abord, le reste par-dessus.
export const caseParts = [
  {
    id: 'mobo',
    label: 'Carte mère',
    route: '/composants/carte-mere',
    x: 9,
    y: 14,
    w: 55,
    h: 62,
    color: '#a78bfa',
    backdrop: true,
  },
  {
    id: 'aio',
    label: 'Watercooling',
    route: '/composants/watercooling',
    x: 11,
    y: 4,
    w: 51,
    h: 8,
    color: '#14b8a6',
  },
  {
    id: 'cpu',
    label: 'CPU',
    route: '/composants/cpu',
    x: 23,
    y: 22,
    w: 13,
    h: 14,
    color: '#f59e0b',
  },
  {
    id: 'ram',
    label: 'RAM',
    route: '/composants/ram',
    x: 42,
    y: 17,
    w: 9,
    h: 27,
    color: '#ec4899',
  },
  {
    id: 'ssd',
    label: 'SSD',
    route: '/composants/stockage',
    x: 21,
    y: 40,
    w: 19,
    h: 4.5,
    color: '#8b5cf6',
  },
  {
    id: 'gpu',
    label: 'GPU',
    route: '/composants/gpu',
    x: 11,
    y: 49,
    w: 55,
    h: 13,
    color: '#22d3ee',
  },
  {
    id: 'psu',
    label: 'Alimentation',
    route: '/composants/alimentation',
    x: 9,
    y: 80,
    w: 55,
    h: 14,
    color: '#facc15',
  },
  {
    id: 'hdd',
    label: 'HDD',
    route: '/composants/stockage',
    x: 70,
    y: 62,
    w: 24,
    h: 17,
    color: '#64748b',
  },
];

// Ventilateurs de façade (intake) sur le bord droit du schéma (l'avant du
// boîtier), pour l'animation de flux d'air. y = centre en %.
export const caseFans = [{ cy: 16 }, { cy: 44 }, { cy: 72 }];

// Modes de ventilation : le cœur de la démo « flux d'air ». Chaque mode change
// le régime des ventilos, le bruit (dB) et les températures atteintes.
export const fanModes = [
  {
    id: 'silent',
    label: 'Silencieux',
    rpm: 600,
    db: 15,
    cpuTemp: 68,
    gpuTemp: 72,
    note: 'Quasi 0 dB — le mode be quiet! par défaut',
  },
  {
    id: 'balanced',
    label: 'Équilibré',
    rpm: 1000,
    db: 22,
    cpuTemp: 61,
    gpuTemp: 66,
    note: 'Le bon compromis bruit / température',
  },
  {
    id: 'perf',
    label: 'Performance',
    rpm: 1600,
    db: 34,
    cpuTemp: 54,
    gpuTemp: 60,
    note: 'Ventilos à fond — pour les grosses sessions',
  },
];

// Repères pour le sonomètre (dB → équivalent du quotidien).
export const dbReferences = [
  { db: 15, label: 'Chuchotement' },
  { db: 22, label: 'Bibliothèque' },
  { db: 34, label: 'Pluie légère' },
];

// « Est-ce que tout rentre ? » : limites du boîtier vs nos vraies pièces (mm).
export const clearances = [
  {
    id: 'gpu',
    label: 'Carte graphique',
    part: 'RTX 5080 GAMING OC',
    max: 430,
    actual: 340,
  },
  {
    id: 'radiator',
    label: 'Radiateur watercooling',
    part: 'AIO 360 mm',
    max: 420,
    actual: 360,
  },
  {
    id: 'psu',
    label: 'Alimentation',
    part: 'ROG Strix 1000P',
    max: 305,
    actual: 160,
  },
];

// Façade : ports d'entrée/sortie en haut du boîtier.
export const caseIO = [
  { port: 'USB-C', desc: '10 Gb/s, réversible' },
  { port: '2 × USB 3.1', desc: 'Périphériques rapides' },
  { port: 'Casque', desc: 'Jack 3,5 mm' },
  { port: 'Micro', desc: 'Jack 3,5 mm' },
  { port: 'Power', desc: 'Bouton + LED d’activité' },
];

// Customiseur ARGB de la vitre (réutilise le principe du customiseur RAM).
export const argbEffects = [
  { id: 'rainbow', label: 'Arc-en-ciel' },
  { id: 'static', label: 'Statique' },
  { id: 'breathing', label: 'Respiration' },
];

export const argbSwatches = ['#ff0080', '#22d3ee', '#a855f7', '#22c55e', '#f59e0b', '#ffffff'];
