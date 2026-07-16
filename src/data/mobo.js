// Données de la page Carte mère — GIGABYTE B850 AORUS ELITE WIFI7.

export const moboHero = {
  name: 'B850 AORUS ELITE',
  variant: 'GIGABYTE · WIFI7 · ATX',
  tagline: 'Socket AM5 · PCIe 5.0 · DDR5 · WiFi 7',
  acronym: 'MOBO',
  term: 'moboAcronym',
  price: '240 €',
  punchline:
    "En clair : c'est le système nerveux du PC — chaque composant s'y branche, et c'est elle qui fait circuler tous les messages entre eux.",
};

export const moboSpecs = [
  {
    label: 'Chipset',
    value: 'AMD B850',
    detail: 'La génération actuelle AM5, réf. B850 A ELITE WF7',
    tip: 'chipset',
  },
  {
    label: 'Socket',
    value: 'AM5',
    detail: 'Ryzen 7000/9000 — et les prochains',
    tip: 'socket',
  },
  {
    label: 'Mémoire',
    value: '4 × DDR5',
    detail: 'Dual-channel · profils AMD EXPO',
    tip: 'ddr5',
  },
  {
    label: 'Extension',
    value: 'PCIe 5.0',
    detail: 'x16 pour le GPU · M.2 NVMe nouvelle génération',
    tip: 'pcie5',
  },
  {
    label: 'Réseau',
    value: 'WiFi 7',
    detail: 'Bluetooth + Ethernet 2,5 Gb/s',
    tip: 'wifi7',
  },
  {
    label: 'Format',
    value: 'ATX',
    detail: '2,13 kg · garantie 3 ans',
    tip: 'atx',
  },
];

// Composants de l'animation d'assemblage (vue du dessus). Positions en % du
// conteneur ; `from` : direction d'arrivée. L'ordre du tableau = ordre de pose.
export const assemblyParts = [
  { id: 'cpu', label: 'CPU', x: 20, y: 22, w: 13, h: 15, color: '#f59e0b', from: [-120, -60] },
  { id: 'ram1', label: 'RAM', x: 41, y: 10, w: 4, h: 42, color: '#ec4899', from: [80, -120] },
  { id: 'ram2', label: 'RAM', x: 47, y: 10, w: 4, h: 42, color: '#ec4899', from: [140, -120] },
  { id: 'ssd1', label: 'SSD', x: 22, y: 47, w: 16, h: 4.5, color: '#8b5cf6', from: [-160, 40] },
  { id: 'ssd2', label: 'SSD', x: 22, y: 84, w: 16, h: 4.5, color: '#8b5cf6', from: [-160, 120] },
  { id: 'gpu', label: 'GPU', x: 8, y: 58, w: 48, h: 15, color: '#22d3ee', from: [-60, 200] },
  {
    id: 'aio',
    label: 'AIO',
    x: 17.5,
    y: 17,
    w: 18,
    h: 24,
    color: '#14b8a6',
    from: [-40, -200],
    round: true,
    // Posé PAR-DESSUS le CPU : étiquette en bas du cercle pour laisser lire « CPU ».
    labelAtBottom: true,
  },
  { id: 'hdd', label: 'HDD', x: 72, y: 12, w: 22, h: 18, color: '#64748b', from: [220, -40] },
  { id: 'psu', label: 'ALIM', x: 72, y: 64, w: 24, h: 24, color: '#f43f5e', from: [220, 120] },
];

// Liaisons « communication » une fois le PC assemblé : centres en %.
export const assemblyLinks = [
  { from: [26.5, 29], to: [44.5, 30], color: '#ec4899' }, // CPU ↔ RAM
  { from: [26.5, 29], to: [32, 65], color: '#22d3ee' }, // CPU ↔ GPU
  { from: [26.5, 29], to: [30, 49], color: '#8b5cf6' }, // CPU ↔ SSD1
  { from: [51, 76], to: [30, 86], color: '#8b5cf6' }, // chipset ↔ SSD2
  { from: [51, 76], to: [83, 21], color: '#64748b' }, // chipset ↔ HDD
  { from: [84, 76], to: [62, 40], color: '#f43f5e' }, // ALIM → carte (24 broches)
];
