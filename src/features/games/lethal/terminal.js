import { HARDWARE, PERIPHERALS } from '@/shared/siteMap.js';

const line = (item) => `${item.model.padEnd(34, '.')} ${item.price.padStart(8, ' ')}`;

export const WELCOME = ['Terminal de bord. Bienvenue.', 'Tape AIDE pour voir les commandes.'];

// Une commande tapée → des lignes de texte. Pur, donc facile à tester.
export function run(input) {
  const command = input.trim().toLowerCase();
  switch (command) {
    case '':
      return [];
    case 'aide':
      return [
        'SCAN      liste le matériel à bord et sa valeur',
        'BUREAU    liste ce qui est posé sur la table',
        'LUNES     destinations disponibles',
        'QUOTA     ce que la direction attend de toi',
        'EFFACER   vide l’écran',
      ];
    case 'scan':
      return [...HARDWARE.map(line), '', `${HARDWARE.length} objets. Ne pas les vendre.`];
    case 'bureau':
      return PERIPHERALS.map(line);
    case 'lunes':
      return [
        'COULOIR 5 ....... juste en dessous, sombre, risque élevé',
        'COMPOSANTS ...... atmosphère respirable, un peu de RGB',
        'PÉRIPHÉRIQUES ... climat tempéré, bruit de clavier',
      ];
    case 'quota':
      return ['1 200 € le premier jour. Puis davantage. Toujours davantage.'];
    default:
      return [`Commande inconnue : ${input.trim()}. Tape AIDE.`];
  }
}
