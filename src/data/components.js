// Ordre des pages composant (source unique) — utilisé par la navigation
// précédent/suivant en bas de page. Même séquence que le déroulant de la
// navbar. Seules les pages réellement construites y figurent (les autres
// arrivent au fil des versions).
// `iconPath` : le tracé SVG (mêmes icônes que la page hub des composants).
export const BUILT_COMPONENTS = [
  {
    id: 'gpu',
    route: '/composants/gpu',
    name: 'Carte graphique',
    acronym: 'GPU',
    iconPath:
      'M3 7h18v10H7l-4 0zM3 7v12M8 17v2h3v-2M14 17v2h3v-2M10 10.5a2 2 0 1 0 0 3 2 2 0 0 0 0-3ZM16.5 10.5a2 2 0 1 0 0 3 2 2 0 0 0 0-3Z',
  },
  {
    id: 'cpu',
    route: '/composants/cpu',
    name: 'Processeur',
    acronym: 'CPU',
    iconPath: 'M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3M5 5h14v14H5zM9 9h6v6H9z',
  },
  {
    id: 'ram',
    route: '/composants/ram',
    name: 'Mémoire',
    acronym: 'RAM',
    iconPath:
      'M3 8h18v8H3zM6 16v2M10 16v2M14 16v2M18 16v2M6 8V6M12 8V6M18 8V6M6 11h2v3H6zM11 11h2v3h-2zM16 11h2v3h-2z',
  },
  {
    id: 'watercooling',
    route: '/composants/watercooling',
    name: 'Watercooling',
    acronym: 'AIO',
    iconPath:
      'M12 3c-3 4.5-6 7.5-6 11a6 6 0 0 0 12 0c0-3.5-3-6.5-6-11ZM9.5 14a2.5 2.5 0 0 0 2.5 2.5',
  },
  {
    id: 'stockage',
    route: '/composants/stockage',
    name: 'Stockage',
    acronym: 'SSD',
    iconPath: 'M3 10h18v4H3zM6 10v4M17 10V7h2M17 14v3h2M8 12h6',
  },
  {
    id: 'mobo',
    route: '/composants/carte-mere',
    name: 'Carte mère',
    acronym: 'MOBO',
    iconPath: 'M4 3h16v18H4zM7 6h5v5H7zM15 6h3v2h-3zM7 14h3v4H7zM13 13h5v2h-5zM13 17h5v1h-5z',
  },
  {
    id: 'alim',
    route: '/composants/alimentation',
    name: 'Alimentation',
    acronym: 'PSU',
    iconPath: 'M13 2 4 13h6l-1 9 9-12h-6l1-8Z',
  },
  {
    id: 'boitier',
    route: '/composants/boitier',
    name: 'Boîtier',
    acronym: 'E-ATX',
    iconPath: 'M6 2h12v20H6zM9 5h6M9 8h6M12 13a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z',
  },
];

// Garde-fou : getNeighbors sur un id absent renverrait des voisins faux
// (findIndex = -1 → next = premier élément). On préfère planter tôt en dev.

// Voisins d'un composant dans la séquence. `prev`/`next` valent null aux
// extrémités (la nav renvoie alors vers le hub).
export function getNeighbors(id) {
  const index = BUILT_COMPONENTS.findIndex((c) => c.id === id);
  if (index === -1) {
    throw new Error(`getNeighbors: composant inconnu « ${id} » — à ajouter dans BUILT_COMPONENTS`);
  }
  return {
    prev: index > 0 ? BUILT_COMPONENTS[index - 1] : null,
    next: index < BUILT_COMPONENTS.length - 1 ? BUILT_COMPONENTS[index + 1] : null,
  };
}
