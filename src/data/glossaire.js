// Glossaire de vulgarisation : chaque terme technique du site expliqué
// simplement, pour les visiteurs qui ne s'y connaissent pas. Affiché via le
// composant <TermTip term="..."> (tooltip au survol/focus).

export const GLOSSAIRE = {
  fps: {
    label: 'FPS',
    tip: "« Frames Per Second » : le nombre d'images affichées chaque seconde. Plus il y en a, plus le jeu est fluide. 30 FPS = jouable, 60 FPS = fluide, 120+ FPS = ultra réactif (utile en compétitif).",
  },
  rayTracing: {
    label: 'Ray tracing',
    tip: "Technique qui simule le trajet réel des rayons de lumière : reflets fidèles dans les vitres et flaques, ombres douces, éclairage réaliste. Magnifique mais très gourmand — c'est pour ça que le DLSS existe.",
  },
  dlss: {
    label: 'DLSS',
    tip: "« Deep Learning Super Sampling » : une IA de NVIDIA calcule l'image en petite résolution puis l'agrandit intelligemment, et invente même des images intermédiaires. Résultat : beaucoup plus de FPS sans perte visible de qualité.",
  },
  natif: {
    label: 'Rendu natif',
    tip: "Le jeu est calculé pixel par pixel à la résolution réelle de l'écran, sans aide de l'IA. C'est la référence « brute » : plus exigeant pour la carte graphique, donc moins de FPS.",
  },
  frameGeneration: {
    label: 'Multi Frame Generation',
    tip: "L'IA génère des images complètes entre deux images calculées par le jeu. La carte affiche ainsi 2 à 4 fois plus d'images par seconde qu'elle n'en calcule vraiment.",
  },
  gddr7: {
    label: 'GDDR7',
    tip: 'La mémoire ultra-rapide embarquée sur la carte graphique. Elle stocke les textures et les données des jeux. 16 Go permettent de jouer en 4K avec des textures maximales sans saturer.',
  },
  bus256: {
    label: 'Bus 256-bit',
    tip: "La « largeur de l'autoroute » entre le processeur graphique et sa mémoire : plus le bus est large, plus les données circulent vite en parallèle.",
  },
  blackwell: {
    label: 'Blackwell',
    tip: "Le nom de l'architecture (la génération de conception) des puces NVIDIA série RTX 50. Chaque génération améliore la puissance et l'efficacité énergétique.",
  },
  tensorCores: {
    label: 'Tensor Cores',
    tip: "Des cœurs de calcul dédiés à l'intelligence artificielle dans la carte graphique. Ce sont eux qui font tourner le DLSS.",
  },
  rtCores: {
    label: 'Cœurs ray tracing',
    tip: 'Des unités de calcul spécialisées uniquement dans la simulation des rayons lumineux, pour que le ray tracing ne mette pas la carte à genoux.',
  },
  vaporChamber: {
    label: 'Vapor chamber',
    tip: "Chambre plate remplie d'un liquide qui s'évapore au contact de la puce chaude et se condense côté froid : ça répartit la chaleur bien plus vite qu'un simple bloc de métal.",
  },
  reflex: {
    label: 'NVIDIA Reflex',
    tip: "Technologie qui réduit la latence entre ton clic et l'action à l'écran. Essentiel dans les jeux compétitifs où chaque milliseconde compte.",
  },
  overclock: {
    label: 'Overclock usine',
    tip: 'La carte est vendue avec une fréquence plus élevée que le modèle de référence NVIDIA : elle est un peu plus rapide, testée et garantie par le constructeur (ici Gigabyte).',
  },
  dualBios: {
    label: 'Dual BIOS',
    tip: 'Un interrupteur physique sur la carte permet de choisir entre deux réglages : « Performance » (ventilation max) ou « Silent » (plus discret, à peine moins rapide).',
  },
  resolution: {
    label: 'Résolution',
    tip: "Le nombre de pixels affichés : 1080p (Full HD, ~2 M pixels), 1440p (QHD, ~3,7 M) et 4K (~8,3 M). Plus il y a de pixels, plus l'image est fine… et plus la carte graphique travaille.",
  },
  modeZeroDb: {
    label: 'Mode 0dB',
    tip: "Les ventilateurs s'arrêtent complètement quand la carte ne chauffe pas (bureau, vidéo) : silence total hors jeu.",
  },
};
