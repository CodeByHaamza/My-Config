// Données de la page Stockage — le duo SSD NVMe (vitesse) + HDD (capacité).
// Specs : docs/config.md. Débits/temps indicatifs, arrondis de tests presse.

export const storageHero = {
  name: 'SSD + HDD',
  variant: 'Samsung 990 EVO Plus ×2 · Seagate IronWolf',
  tagline: '4 To NVMe ultra-rapides + 8 To d’archives = 12 To au total',
  acronym: 'SSD',
  term: 'ssd',
  price: '970 €',
  punchline:
    "En clair : c'est la mémoire à long terme du PC — le SSD est l'étagère à portée de main, le disque dur la grande armoire du fond.",
};

// Les deux appareils affichables dans le hero (toggle).
export const storageDevices = [
  {
    id: 'ssd',
    label: 'SSD NVMe',
    model: '/assets/models/ssd_samsung_990.glb',
    caption: 'Samsung 990 — modèle réel (variante Pro 1 To de notre EVO Plus 2 To)',
    targetSize: 4.2,
  },
  {
    id: 'hdd',
    label: 'Disque dur',
    model: '/assets/models/hdd_35.glb',
    caption: 'Disque 3,5" (illustratif — le nôtre est un Seagate IronWolf 8 To)',
    targetSize: 3.8,
  },
];

export const storageSpecs = [
  {
    label: 'SSD — capacité',
    value: '2 × 2 To',
    detail: 'Samsung 990 EVO Plus, M.2 2280',
    tip: 'ssd',
  },
  {
    label: 'SSD — débit',
    value: '7250 Mo/s',
    detail: 'NVMe PCIe 5.0 ×2 / 4.0 ×4 · 6300 Mo/s en écriture',
    tip: 'nvme',
  },
  {
    label: 'SSD — endurance',
    value: '1200 TBW',
    detail: 'Garantie 5 ans · V-NAND TLC',
    tip: 'tbw',
  },
  {
    label: 'HDD — capacité',
    value: '8 To',
    detail: 'Seagate IronWolf 3,5" (pensé NAS)',
    tip: 'hdd',
  },
  {
    label: 'HDD — mécanique',
    value: '7200 tr/min',
    detail: 'Cache 256 Mo · SATA III · CMR',
    tip: 'rpm',
  },
  {
    label: 'Total',
    value: '12 To',
    detail: 'Jeux et projets sur SSD, archives sur HDD',
    tip: 'strategieStockage',
  },
];

// Course de chargement : le même « jeu » se lance sur 3 supports.
// `speed` : Mo/s séquentiel indicatif → détermine la durée relative.
export const loadRacers = [
  { id: 'nvme', label: 'SSD NVMe', sub: 'notre 990 EVO Plus', speed: 7250, isMine: true },
  { id: 'sata', label: 'SSD SATA', sub: 'SSD d’ancienne génération', speed: 550 },
  { id: 'hdd', label: 'Disque dur', sub: 'notre IronWolf (archives)', speed: 230, isMine: true },
];

// Convertisseur « que tient-on dans 12 To ? »
export const CAPACITY_GB = 12000;

export const capacityUnits = [
  {
    id: 'games',
    label: 'Jeux AAA',
    unitGb: 90,
    singular: 'jeu',
    emojiPath:
      'M6 9h4M8 7v4M15 8h.01M17.5 10h.01M5 8c-1.5 4-2.5 8-1 9s3.5-1 4.5-3h7c1 2 3 4 4.5 3s.5-5-1-9c-1-2.5-2-3-4-3H9C7 5 6 5.5 5 8Z',
  },
  {
    id: 'movies',
    label: 'Films 4K',
    unitGb: 15,
    singular: 'film',
    emojiPath: 'M4 5h16v14H4zM4 9h16M8 5v4M16 5v4M8 19l2-4M16 19l-2-4',
  },
  {
    id: 'photos',
    label: 'Photos',
    unitGb: 0.005,
    singular: 'photo',
    emojiPath: 'M4 7h3l2-2h6l2 2h3v12H4zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z',
  },
  {
    id: 'songs',
    label: 'Musiques',
    unitGb: 0.008,
    singular: 'titre',
    emojiPath: 'M9 18a2.5 2.5 0 1 1-2-2.45V6l11-2v11a2.5 2.5 0 1 1-2-2.45V7.5L11 9',
  },
];
