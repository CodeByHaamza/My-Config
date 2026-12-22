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
    tip: "Technique qui simule le trajet réel des rayons de lumière : reflets fidèles dans les vitres et flaques, ombres douces, éclairage réaliste. Magnifique mais très gourmand, c'est pour ça que le DLSS existe.",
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
  coeurs: {
    label: 'Cœurs & threads',
    tip: "Un cœur = un « mini-cerveau » capable de travailler seul. 16 cœurs = 16 tâches menées vraiment en parallèle. Le SMT permet à chaque cœur d'en gérer 2 à la fois : d'où 32 threads.",
  },
  boost: {
    label: 'Fréquence boost',
    tip: "La vitesse de calcul, en milliards de cycles par seconde (GHz). Le processeur accélère automatiquement jusqu'à 5.7 GHz quand un ou deux cœurs ont besoin d'un coup de fouet, tant que la température le permet.",
  },
  cache3d: {
    label: '3D V-Cache',
    tip: "Un cache = la mémoire ultra-rapide posée directement sur le processeur, pour éviter d'aller chercher les données plus loin. AMD en empile une couche supplémentaire en 3D : 128 Mo au total, les jeux adorent, c'est la techno signature des X3D.",
  },
  architecture: {
    label: 'Architecture Zen 5',
    tip: "Le « plan de construction » interne du processeur. Chaque génération (Zen 4, Zen 5…) fait plus de travail par cycle et consomme moins. Gravé en 4 nanomètres : des transistors 20 000 fois plus fins qu'un cheveu.",
  },
  tdp: {
    label: 'TDP',
    tip: 'La puissance thermique à évacuer, en watts. 170 W = il faut un bon refroidissement (ici, un watercooling 360 mm) pour que le CPU tienne ses vitesses sans dépasser 95 °C.',
  },
  socket: {
    label: 'Socket AM5',
    tip: 'La « prise » de la carte mère où se clipse le processeur. AM5 est la plateforme AMD actuelle : DDR5, PCIe 5.0, et compatible avec les futurs Ryzen, on pourra changer de CPU sans changer de carte mère.',
  },
  smt: {
    label: 'SMT',
    tip: 'Simultaneous Multi-Threading : chaque cœur physique jongle avec 2 files de travail en parallèle, comme un cuisinier qui surveille 2 casseroles.',
  },
  capaciteRam: {
    label: 'Capacité (Go)',
    tip: "La quantité de mémoire vive. Plus il y en a, plus on peut garder d'applis et d'onglets ouverts en même temps sans ralentir. 32 Go, c'est confortable pour jouer tout en streamant ou en créant.",
  },
  ddr5: {
    label: 'DDR5',
    tip: "La 5e génération de mémoire vive (Double Data Rate). Plus rapide et plus efficace que la DDR4 : elle échange davantage de données à chaque cycle. C'est le standard actuel sur les plateformes récentes (AM5, Intel 12e gen+).",
  },
  frequenceRam: {
    label: 'Fréquence (MHz)',
    tip: 'La vitesse à laquelle la mémoire discute avec le processeur. 6000 MHz est le sweet spot des Ryzen : au-delà, le gain se réduit. Une RAM rapide aide surtout… en jeu, en tandem avec le 3D V-Cache.',
  },
  cas: {
    label: 'Latence CAS',
    tip: 'Le temps de réaction de la mémoire (en cycles) avant de répondre à une demande. Plus le chiffre est bas, plus elle est réactive. CAS 36 à 6000 MHz donne 12 nanosecondes : un bon équilibre entre vitesse et réactivité.',
  },
  expo: {
    label: 'AMD EXPO',
    tip: "Un profil d'overclocking pré-réglé et garanti par le fabricant. Sans lui, la RAM tournerait à une vitesse de base (~4800 MHz). On l'active en un clic dans le BIOS pour débloquer les 6000 MHz annoncés.",
  },
  dualChannel: {
    label: 'Dual-channel',
    tip: "Utiliser 2 barrettes plutôt qu'une seule ouvre deux « voies » vers le processeur : la bande passante double, comme passer d'une à deux files sur l'autoroute. C'est pour ça qu'on achète la RAM par paires.",
  },
  bandePassante: {
    label: 'Bande passante',
    tip: "La quantité de données que la mémoire peut transférer par seconde. Plus la fréquence (MHz) est élevée, plus l'autoroute est rapide, donc plus le processeur est nourri vite.",
  },
  // Acronymes des composants (affichés dans les heros avec ce tooltip).
  gpuAcronym: {
    label: 'GPU',
    tip: 'GPU (Graphics Processing Unit) = le processeur graphique. La puce spécialisée qui calcule et dessine toutes les images du jeu, des milliers de fois par seconde.',
  },
  cpuAcronym: {
    label: 'CPU',
    tip: 'CPU (Central Processing Unit) = le processeur central. Le « cerveau » qui exécute les calculs généraux du PC et coordonne tout le reste.',
  },
  ramAcronym: {
    label: 'RAM',
    tip: "RAM (Random Access Memory) = la mémoire vive. L'espace de travail temporaire et ultra-rapide où le PC garde tout ce qu'il utilise en ce moment.",
  },
  aio: {
    label: 'AIO',
    tip: 'AIO (All-In-One) = un watercooling « tout-en-un » livré scellé et prêt à poser : pompe, tubes et radiateur déjà remplis de liquide. Aucun montage compliqué, contrairement au watercooling custom.',
  },
  pompe: {
    label: 'Pompe',
    tip: 'Elle fait circuler le liquide en boucle sans arrêt : elle aspire le liquide réchauffé sur le processeur et le pousse vers le radiateur, où il refroidit avant de revenir.',
  },
  radiateur: {
    label: 'Radiateur',
    tip: "Une grille de fines lamelles métalliques traversée par le liquide chaud ; les ventilateurs soufflent à travers pour évacuer la chaleur hors du boîtier, exactement comme le radiateur d'une voiture.",
  },
  argb: {
    label: 'ARGB',
    tip: 'Addressable RGB : chaque LED se pilote individuellement, pour des effets lumineux fluides (vague, arc-en-ciel…) synchronisables avec tout le reste du PC.',
  },
  ecranAmoled: {
    label: 'Écran AMOLED',
    tip: 'Un petit écran couleur intégré au bloc-pompe. Il affiche en direct la température du CPU, des animations ou des infos système, la signature du Ryuo IV.',
  },
  ssd: {
    label: 'SSD',
    tip: "Solid State Drive : du stockage sans aucune pièce mobile, sur puces mémoire. Ultra-rapide, silencieux et résistant aux chocs, c'est lui qui fait démarrer Windows en quelques secondes.",
  },
  hdd: {
    label: 'HDD',
    tip: "Hard Disk Drive : le disque dur mécanique, des plateaux magnétiques qui tournent avec une tête de lecture, comme un tourne-disque. Bien plus lent qu'un SSD, mais imbattable en prix au To : parfait pour archiver.",
  },
  nvme: {
    label: 'NVMe',
    tip: "Le protocole des SSD modernes : la puce parle directement au processeur par les lignes PCIe, sans passer par l'ancienne interface SATA. Résultat : 10 à 13× plus rapide qu'un SSD SATA.",
  },
  tbw: {
    label: 'TBW',
    tip: "TeraBytes Written : la quantité totale de données qu'on peut écrire avant l'usure des puces. 1200 TBW ≈ écrire 650 Go par jour pendant 5 ans, autant dire qu'on ne l'atteindra jamais.",
  },
  rpm: {
    label: 'Tours/min',
    tip: 'La vitesse de rotation des plateaux du disque dur. 7200 tr/min est la vitesse « performance » des disques 3,5", plus ça tourne vite, plus la tête accède rapidement aux données.',
  },
  strategieStockage: {
    label: 'Stratégie SSD + HDD',
    tip: 'Le duo classique : le SSD (rapide, cher au To) accueille Windows, les jeux et les projets en cours ; le HDD (lent, économique) stocke films, photos et archives. Le meilleur des deux mondes.',
  },
  moboAcronym: {
    label: 'MOBO',
    tip: 'MOBO (motherboard) = la carte mère. Le grand circuit imprimé sur lequel tout se branche : CPU, RAM, GPU, SSD… Elle relie et alimente tout le monde.',
  },
  chipset: {
    label: 'Chipset',
    tip: "La puce « chef de gare » de la carte mère : elle gère les communications entre le processeur et le reste (USB, SSD, réseau…). B850 = la gamme équilibrée d'AM5.",
  },
  pcie5: {
    label: 'PCIe 5.0',
    tip: 'Le connecteur ultra-rapide des cartes graphiques et SSD. Chaque génération double le débit : la 5.0 offre une autoroute assez large pour les GPU et NVMe les plus rapides.',
  },
  wifi7: {
    label: 'WiFi 7',
    tip: "La dernière génération de WiFi : débits multi-gigabits et latence réduite, utile quand la tour n'est pas à côté de la box.",
  },
  atx: {
    label: 'Format ATX',
    tip: 'Le format « standard » des cartes mères : assez grand pour tout accueillir confortablement, compatible avec la majorité des boîtiers (dont notre Shadow Base 800).',
  },
  psuAcronym: {
    label: 'PSU',
    tip: "PSU (power supply unit) = le bloc d'alimentation. Il transforme le 230 V de la prise murale en tensions basses et stables (12 V, 5 V, 3,3 V) que les composants savent utiliser.",
  },
  wattage: {
    label: 'Watt (W)',
    tip: 'La quantité de puissance électrique. Chaque composant en consomme ; on additionne tout, et l’alimentation doit pouvoir fournir davantage, avec de la marge pour les pics.',
  },
  rendement80plus: {
    label: '80+ Platinum',
    tip: 'Une note de rendement : Platinum ≈ 92 % du courant tiré de la prise arrive vraiment aux composants. Les 8 % restants partent en chaleur. Plus la note est haute, moins ça chauffe et gaspille.',
  },
  atx31: {
    label: 'ATX 3.1',
    tip: 'La norme récente des alimentations : elle encaisse les brefs pics de consommation des cartes graphiques modernes (jusqu’à 2× la puissance pendant une fraction de seconde) sans broncher.',
  },
  connecteur12vhpwr: {
    label: '12V-2×6',
    tip: 'Le connecteur unique qui alimente les cartes graphiques récentes : un seul câble délivre jusqu’à 600 W, au lieu de trois ou quatre anciens connecteurs PCIe.',
  },
  modulaire: {
    label: 'Modulaire',
    tip: 'Les câbles se branchent/débranchent de l’alimentation à volonté : on ne monte que ceux dont on a besoin. Résultat : un boîtier rangé, mieux ventilé et plus joli.',
  },
  mode0db: {
    label: 'Mode 0 dB',
    tip: 'Sous charge légère, le ventilateur de l’alimentation s’arrête complètement : zéro bruit. Il ne se remet à tourner que quand la puissance demandée chauffe le bloc.',
  },
  eatx: {
    label: 'E-ATX',
    tip: 'Un format de carte mère plus large que l’ATX standard. Un boîtier qui accepte l’E-ATX peut donc loger n’importe quelle carte plus petite : c’est le gage qu’on ne sera jamais à l’étroit.',
  },
  airflowMesh: {
    label: 'Façade mesh',
    tip: 'Une façade en maille métallique perforée : elle laisse entrer beaucoup plus d’air frais qu’une façade pleine, pour mieux refroidir les composants (au prix d’un peu plus de bruit filtré).',
  },
  usbc: {
    label: 'USB-C',
    tip: 'Le connecteur réversible moderne (on ne se trompe plus de sens). En façade, il permet de brancher rapidement un téléphone ou un SSD externe à haut débit sans aller derrière la tour.',
  },
  pressionPositive: {
    label: 'Pression positive',
    tip: 'Quand les ventilateurs qui aspirent l’air (façade) sont plus puissants que ceux qui l’expulsent, l’intérieur est en légère surpression : l’air ne rentre que par les filtres, donc beaucoup moins de poussière.',
  },
  decibel: {
    label: 'Décibel (dB)',
    tip: 'L’unité du niveau sonore. Repères : ~15 dB un chuchotement, ~30 dB une chambre calme, ~40 dB un frigo. L’échelle est logarithmique : +10 dB, c’est perçu « deux fois plus fort ».',
  },
};
