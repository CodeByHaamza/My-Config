// Données de la page Alimentation — Asus ROG Strix 1000P (1000 W, 80+ Platinum).

export const psuHero = {
  name: 'ROG STRIX 1000P',
  variant: 'ASUS · 1000 W · 80+ PLATINUM',
  tagline: 'ATX 3.1 · PCIe 5.0 · entièrement modulaire',
  acronym: 'PSU',
  term: 'psuAcronym',
  price: '250 €',
  punchline:
    "En clair : c'est le cœur qui envoie le courant à tout le reste. Elle transforme le 230 V de la prise en tensions propres et stables — et il faut de la marge pour ne jamais bricoler.",
};

export const psuSpecs = [
  {
    label: 'Puissance',
    value: '1000 W',
    detail: 'De quoi alimenter tout le build avec une grosse réserve',
    tip: 'wattage',
  },
  {
    label: 'Certification',
    value: '80+ Platinum',
    detail: '≈ 92 % de rendement — peu de pertes en chaleur',
    tip: 'rendement80plus',
  },
  {
    label: 'Norme',
    value: 'ATX 3.1',
    detail: 'Pics de charge GPU encaissés · MOSFET GaN',
    tip: 'atx31',
  },
  {
    label: 'Connecteur GPU',
    value: '12V-2×6',
    detail: 'Un seul câble 600 W pour la carte graphique',
    tip: 'connecteur12vhpwr',
  },
  {
    label: 'Modularité',
    value: '100 % modulaire',
    detail: 'On ne branche que les câbles utiles — boîtier propre',
    tip: 'modulaire',
  },
  {
    label: 'Silence',
    value: 'Mode 0 dB',
    detail: 'Ventilateur à l’arrêt sous charge légère · garantie 10 ans',
    tip: 'mode0db',
  },
];

// Répartition de la consommation par composant, pour l'animation de flux
// électrique. `watts` = pic réaliste sous charge ; `color` = couleur du flux.
// Total pic ≈ 690 W, à comparer aux 1000 W de l'alim (≈ 31 % de marge).
export const powerRails = [
  { id: 'gpu', label: 'GPU', sub: 'RTX 5080', watts: 360, color: '#22d3ee' },
  { id: 'cpu', label: 'CPU', sub: 'Ryzen 9', watts: 200, color: '#f59e0b' },
  { id: 'mobo', label: 'Carte mère', sub: '+ RAM', watts: 70, color: '#a78bfa' },
  { id: 'aio', label: 'Watercooling', sub: 'pompe + ventilos', watts: 35, color: '#14b8a6' },
  { id: 'storage', label: 'Stockage', sub: 'SSD + HDD', watts: 25, color: '#8b5cf6' },
];

export const PSU_CAPACITY = 1000;

// Scénarios de charge : facteur appliqué au pic de chaque composant.
export const loadScenarios = [
  { id: 'idle', label: 'Bureau', factor: 0.12, note: 'Navigation, vidéo, musique' },
  { id: 'gaming', label: 'Gaming 4K', factor: 0.82, note: 'Cyberpunk en ultra, ray tracing' },
  { id: 'full', label: 'Charge max', factor: 1, note: 'Rendu 3D + jeu en simultané' },
];
