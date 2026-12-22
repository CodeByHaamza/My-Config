// Fiches des périphériques. Les « pourquoi » viennent de
// docs/anecdotes-personnelles.md (mes mots, à peine raccourcis).
export const DEVICES = {
  ecrans: {
    hero: {
      name: 'Red Eagle ×2',
      acronym: '4K',
      term: 'resolution',
      price: '480 €',
      variant: 'iiyama G-Master GB2771UHSU-B1',
      tagline: 'Deux dalles IPS de 27 pouces, 4K à 144 Hz ou Full HD à 288 Hz',
      punchline:
        'En clair : deux personnalités dans le même écran. Très net pour coder, très rapide pour viser.',
    },
    acts: [
      {
        at: [0.17, 0.38],
        title: 'Une dalle, un pied, basta',
        text: 'Dalle IPS plate de 27 pouces, 1500:1 de contraste, 450 cd/m². Le pied monte, tourne et bascule en portrait.',
      },
      {
        at: [0.46, 0.7],
        title: '16,6 millions de pixels',
        text: 'Deux écrans 4K côte à côte. À gauche le jeu ou l’aperçu, à droite le code. Revenir à un seul écran est devenu impossible.',
      },
      {
        at: [0.8, 0.99],
        title: '144 images par seconde',
        text: 'Une image toutes les 7 millisecondes. Juste en dessous, tu peux mesurer ce que fait ton propre écran.',
      },
    ],
    why: 'Les écrans n’étaient pas la partie principale pour moi : ni entrée de gamme, ni haut de gamme, juste de bons écrans qui font de la 4K. J’aurais pu prendre de l’OLED ou de l’incurvé, mais ça serait revenu beaucoup trop cher pour ce que c’est.',
    specs: [
      ['Dalle', 'IPS 27" plate', 'Couleurs fidèles, même vues de côté.'],
      [
        'Définition',
        '3840 × 2160',
        '163 pixels par pouce : à distance de bureau, on ne les distingue plus.',
      ],
      [
        'Dual Mode',
        '144 Hz en 4K, 288 Hz en Full HD',
        'Un bouton pour passer de la netteté à la vitesse.',
      ],
      [
        'Réponse',
        '0,8 ms (MPRT)',
        'Le flou de mouvement ressenti, pas le temps de bascule d’un pixel.',
      ],
      [
        'Synchro',
        'FreeSync Premium, compatible G-SYNC',
        'L’écran attend la carte graphique : plus de déchirures.',
      ],
      ['Prises', 'DP 1.4, 2 × HDMI 2.1, 4 × USB', 'Le hub USB évite de passer derrière la tour.'],
    ],
  },
  clavier: {
    hero: {
      name: 'ROG Azoth 96 HE',
      acronym: '96 %',
      price: '380 €',
      variant: 'ASUS, disposition AZERTY',
      tagline: 'Touches magnétiques, écran OLED tactile, 8000 mesures par seconde',
      punchline: 'Vas-y, tape sur ton clavier : le mien suit, touche par touche.',
    },
    acts: [
      {
        at: [0.17, 0.4],
        title: 'Format 96 %, aucun compromis',
        text: 'Le pavé numérique est là, les flèches aussi. Tout est juste resserré pour laisser de la place à la souris.',
      },
      {
        at: [0.46, 0.7],
        title: 'Des aimants, pas des contacts',
        text: 'Sous chaque touche, un aimant et un capteur mesurent la profondeur exacte. C’est toi qui décides à quel millimètre ça se déclenche.',
      },
      {
        at: [0.8, 0.99],
        title: 'Écris ton nom',
        text: 'Ce que tu tapes s’affiche sur le petit écran OLED, en haut à droite.',
      },
    ],
    why: 'Je voulais quelque chose de simple, un beau clavier. Ce qui m’a surpris, c’est l’écran intégré. Et j’ai toutes les touches : je voulais pas faire de compromis là-dessus. Avec le petit écran, je peux mettre des petits trucs dessus. C’est magnifique.',
    specs: [
      ['Format', '96 %', '382 × 136 × 42 mm, repose-poignet inclus.'],
      ['Switches', 'ROG HFX V2', 'Magnétiques, remplaçables à chaud, 100 millions de frappes.'],
      ['Interrogation', '8000 Hz', 'L’état des touches est envoyé toutes les 0,125 ms.'],
      [
        'Connexion',
        '2,4 GHz, Bluetooth 5, USB-C',
        'Trois façons de se brancher, un curseur pour choisir.',
      ],
      ['Écran', 'OLED tactile 1,47"', 'En couleur, avec une molette à trois directions.'],
      [
        'Speed Tap',
        'Dernière touche prioritaire',
        'Changer de direction sans relâcher la première.',
      ],
    ],
  },
  souris: {
    hero: {
      name: 'G502 X Plus',
      acronym: 'DPI',
      price: '160 €',
      variant: 'Logitech G, sans fil LIGHTSPEED',
      tagline: '106 grammes, 13 commandes, capteur HERO 25K',
      punchline: 'Clique et fais tourner ta molette : celle à l’écran t’obéit.',
    },
    acts: [
      {
        at: [0.17, 0.4],
        title: 'La coque se soulève',
        text: 'Sous la main : des boutons hybrides. La lumière capte le clic, le métal donne la sensation.',
      },
      {
        at: [0.46, 0.7],
        title: 'Huit zones de lumière',
        text: 'La bande LIGHTSYNC traverse la paume. On ne la voit jamais en jouant, et c’est très bien comme ça.',
      },
      {
        at: [0.8, 0.99],
        title: '25 600 points par pouce',
        text: 'Un centimètre de main, et le pointeur traverse deux écrans 4K et demi.',
      },
    ],
    why: 'J’ai pris la souris qui me semblait la plus pertinente. Je ne sais pas dire laquelle est objectivement la meilleure du marché, mais je sais que celle-là était la plus adaptée pour moi.',
    specs: [
      ['Capteur', 'HERO 25K', 'De 100 à 25 600 DPI, sans lissage.'],
      ['Clics', 'LIGHTFORCE', 'Hybrides optique et mécanique.'],
      ['Commandes', '13 programmables', 'Dont une touche « sniper » amovible sous le pouce.'],
      ['Molette', 'Libre ou crantée', 'Elle peut tourner toute seule pendant de longues secondes.'],
      ['Autonomie', '120 h, 37 h avec la lumière', 'Compatible recharge sans fil POWERPLAY.'],
      ['Poids', '106 g', '131 × 41 × 79 mm.'],
    ],
  },
  manette: {
    hero: {
      name: 'Xbox Wireless',
      acronym: 'PAD',
      price: '70 €',
      variant: 'Microsoft, Carbon Black',
      tagline: 'Bluetooth, USB-C, gâchettes à impulsion',
      punchline: 'Branche ta manette et appuie sur un bouton : elle prend vie.',
    },
    acts: [
      {
        at: [0.17, 0.4],
        title: 'Trois couches',
        text: 'Une coque lisse devant, des poignées texturées derrière, et entre les deux quatre moteurs de vibration.',
      },
      {
        at: [0.46, 0.7],
        title: 'Une croix à facettes',
        text: 'Mi-croix, mi-disque : les diagonales sortent enfin quand on les demande.',
      },
      {
        at: [0.8, 0.99],
        title: 'À toi',
        text: 'Le modèle lit ta manette en direct : joysticks, gâchettes, boutons. Le banc d’essai est juste en dessous.',
      },
    ],
    why: 'Parce qu’on reste toujours un vrai joueur, et que certains jeux sont plus faciles à la manette. Elden Ring ou Sekiro, au clavier-souris, c’est compliqué. Une manette rend tout ça bien plus agréable.',
    specs: [
      ['Liaison', 'Xbox Wireless, Bluetooth, USB-C', 'PC, console et téléphone.'],
      ['Gâchettes', 'À impulsion', 'Un petit moteur dans chaque gâchette.'],
      ['Croix', 'Hybride à facettes', 'Quatre directions franches, quatre diagonales.'],
      ['Alimentation', '2 piles AA', 'Le vieux débat. Au moins, on les change en dix secondes.'],
      ['Audio', 'Prise jack 3,5 mm', 'Le casque se branche directement dessus.'],
      ['Partage', 'Bouton dédié', 'Capture d’écran sans quitter la partie.'],
    ],
  },
};
