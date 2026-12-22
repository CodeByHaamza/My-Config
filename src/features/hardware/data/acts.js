// Les trois temps de chaque scène éclatée. `at` : [début, fin] dans le
// défilement (0 = haut de page, 1 = fin de la scène).
export const ACTS = {
  gpu: [
    {
      at: [0.17, 0.38],
      title: 'On ouvre la bête',
      text: 'Trois ventilateurs, un radiateur traversé de caloducs et une chambre à vapeur : presque tout ce volume ne sert qu’à refroidir un carré de silicium.',
    },
    {
      at: [0.44, 0.62],
      title: 'Tout part de là',
      text: 'La puce GB203 tient dans la paume. C’est elle qui calcule chaque pixel, chaque reflet et chaque ombre, entourée de ses 16 Go de GDDR7.',
    },
    {
      at: [0.76, 0.99],
      title: '8 294 400 pixels',
      text: 'C’est ce qu’il faut calculer pour une seule image en 4K. Et il en faut 144 par seconde pour suivre mes écrans.',
    },
  ],
  cpu: [
    {
      at: [0.17, 0.36],
      title: 'On retire le capot',
      text: 'Sous le métal nickelé, il n’y a pas une puce mais trois : deux blocs de huit cœurs et un chef de gare qui gère les entrées et sorties.',
    },
    {
      at: [0.44, 0.72],
      title: '16 cœurs, réveillés un par un',
      text: 'Le cache 3D est glissé sous le premier bloc, au plus près des cœurs. Les données attendent sur place : c’est ce qui fait la différence en jeu.',
    },
    {
      at: [0.86, 0.99],
      title: '5,7 GHz',
      text: '5,7 milliards de battements par seconde, dans un carré de quatre centimètres.',
    },
  ],
  ram: [
    {
      at: [0.17, 0.38],
      title: 'Sous l’aluminium',
      text: 'Deux barrettes de 16 Go. Le dissipateur cache des puces DDR5 et un petit régulateur de tension, une nouveauté de cette génération.',
    },
    {
      at: [0.44, 0.64],
      title: '6000 mégatransferts',
      text: 'Six milliards d’échanges par seconde sur chaque ligne. C’est la vitesse idéale pour un Ryzen : au-dessus, il ne suit plus au même rythme.',
    },
    {
      at: [0.8, 0.99],
      title: 'Et la lumière',
      text: '24 segments pilotés un par un. Totalement inutile, donc indispensable.',
    },
  ],
  watercooling: [
    {
      at: [0.17, 0.36],
      title: 'Trois morceaux, un circuit',
      text: 'Une plaque de cuivre collée au processeur, une pompe derrière l’écran, un radiateur de 36 cm. Le liquide tourne en boucle entre les deux.',
    },
    {
      at: [0.44, 0.66],
      title: 'Chaud à l’aller, froid au retour',
      text: 'Le liquide emporte la chaleur du processeur, la dépose dans les ailettes, et trois ventilateurs la soufflent hors du boîtier.',
    },
    {
      at: [0.8, 0.99],
      title: 'Un écran sur la pompe',
      text: 'AMOLED, 6,67 pouces, 2K. Plus grand que certains téléphones, juste pour afficher une température.',
    },
  ],
  ssd: [
    {
      at: [0.17, 0.38],
      title: 'Aucune pièce mobile',
      text: 'Deux puces de mémoire et un contrôleur, sur une carte grande comme un chewing-gum.',
    },
    {
      at: [0.44, 0.72],
      title: '7250 Mo par seconde',
      text: 'Le contrôleur lit les deux puces en parallèle. Un film en 4K se copie en quelques secondes.',
    },
    {
      at: [0.86, 0.99],
      title: 'Deux fois 2 To',
      text: 'Un pour le système et le code, l’autre pour les jeux.',
    },
  ],
  hdd: [
    {
      at: [0.17, 0.36],
      title: 'Sous scellés',
      text: 'On n’ouvre jamais un disque dur : une poussière suffit à le tuer. Profites-en, ici c’est permis.',
    },
    {
      at: [0.44, 0.72],
      title: '7200 tours par minute',
      text: 'Les plateaux tournent 120 fois par seconde. La tête de lecture vole au-dessus, sans jamais les toucher.',
    },
    {
      at: [0.86, 0.99],
      title: '8 To d’archives',
      text: 'De quoi garder des animés qui ont duré vingt ans de diffusion.',
    },
  ],
  mobo: [
    {
      at: [0.16, 0.36],
      title: 'La carte, nue',
      text: 'Sous les blindages : le socket AM5, quatre emplacements mémoire, trois M.2 et de quoi brancher tout le reste.',
    },
    {
      at: [0.44, 0.8],
      title: 'Le PC se monte',
      text: 'Processeur, SSD, mémoire, pompe, carte graphique. Dans cet ordre, comme pour de vrai.',
    },
    {
      at: [0.88, 0.99],
      title: 'Tout le monde se parle',
      text: 'Chaque trait est un échange de données. C’est la carte mère qui fait passer les messages.',
    },
  ],
  psu: [
    {
      at: [0.17, 0.36],
      title: 'Un ventilateur qui sait se taire',
      text: 'Tant que la charge reste faible, il ne tourne pas du tout. 135 mm de silence.',
    },
    {
      at: [0.44, 0.68],
      title: '230 volts, domptés',
      text: 'Condensateurs, transformateur et transistors GaN découpent le courant de la prise en tensions propres et stables.',
    },
    {
      at: [0.84, 0.99],
      title: '1000 watts',
      text: 'La machine en demande rarement plus de 650. La marge, c’est ce qui évite les coupures quand la carte graphique s’emballe.',
    },
  ],
  case: [
    {
      at: [0.16, 0.34],
      title: 'On ouvre tout',
      text: 'Vitre, façade en maille, toit aéré, panneau insonorisé : chaque face se retire sans forcer.',
    },
    {
      at: [0.4, 0.68],
      title: 'À l’échelle réelle',
      text: 'Chaque modèle respecte les vraies cotes, au millimètre : si la carte graphique rentre ici, c’est qu’elle rentre chez moi.',
    },
    {
      at: [0.88, 0.99],
      title: 'Ça respire',
      text: 'L’air frais entre par la façade, traverse la machine et ressort par le haut et l’arrière.',
    },
  ],
};
