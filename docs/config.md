# ⚙️ Ma config

Référence croisée : **mon matériel réellement acheté** (specs, prix) ↔ **modèles 3D disponibles** pour chaque pièce sur le site. Source de vérité pour `data/config.json` et, à terme, `src/data/specs.js`.

**Total du build : 6 116,82 €** · Dernière mise à jour : 11/07/2026

---

### 🧠 Processeur

|                  |                                                                                                                                                                           |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ma référence** | AMD Ryzen 9 9950X3D (4.3 GHz)                                                                                                                                             |
| **Prix**         | 699,99 € · Qté 1                                                                                                                                                          |
| **Modèle 3D**    | ✅ **Match exact** — [AMD Ryzen 9 9950X3D 3D model](https://sketchfab.com/3d-models/amd-ryzen-9-9950x3d-3d-model-7354f6f9fbb2443abd58bdedeba46754) (lime.ball.animations) |
| **Téléchargé**   | ✅ `3D/amd-ryzen-9-9950x3d-3d-model.zip` (contient `source/9950x3d.glb`, 6,8 Mo — prêt pour `public/assets/models/cpu_ryzen9_9950x3d.glb`)                                |

**Fiche technique**

| Spec              | Valeur                                                         |
| ----------------- | -------------------------------------------------------------- |
| Architecture      | Zen 5 (« Granite Ridge »), TSMC 4nm FinFET                     |
| Cœurs / Threads   | 16 / 32 (SMT)                                                  |
| Fréquence         | 4.3 GHz base · jusqu'à 5.7 GHz boost                           |
| Cache             | L1 1280 Ko · L2 16 Mo · **L3 128 Mo** (3D V-Cache 2e gén.)     |
| TDP               | 170 W · Tjmax 95 °C                                            |
| Socket / Chipsets | AM5 · X870E/X870/B850/B840/B650(E)/X670(E)/A620                |
| Mémoire           | DDR5 dual-channel, jusqu'à 256 Go, DDR5-5600 (2×1R) · AMD EXPO |
| PCIe              | PCIe 5.0 · 28 voies (24 utilisables)                           |
| iGPU              | AMD Radeon Graphics (2 cœurs, 2200 MHz)                        |
| Overclocking      | Débridé · Precision Boost 2 / PBO / Curve Optimizer            |
| Refroidissement   | Non inclus — watercooling recommandé                           |
| Lancement         | 12/03/2025 · Réf. boîte 100-100000719WOF                       |

---

### 🔌 Carte mère

|                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ma référence** | GIGABYTE B850 AORUS ELITE WIFI7                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **Prix**         | 239,99 € · Qté 1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **Modèle 3D**    | 🔶 Approximatif — [Asus Strix B550-F Gaming (réaliste)](https://sketchfab.com/3d-models/asus-strix-b-550-f-gaming-motherboard-realistic-3eba5f45bed74fbeb2647de38047000f) · [Simplified ATX-Based Motherboard](https://sketchfab.com/3d-models/simplified-atx-based-motherboard-695987501da04bcea736de685c923f89) (formes simples, bon pour hotspots cliquables) · [MotherBoard + Components avec RAM RGB](https://sketchfab.com/3d-models/motherboard-components-3bc94057328243d4b341a55f59160f8a) |
| **Téléchargé**   | 🔶 `3D/b550-aorus-elite-v2-model.zip` (fichier `.blend` — à convertir en `.glb` via Blender avant usage web) · photo produit `public/assets/images/gigabyte_b850_aorus_elite_wifi7.webp`                                                                                                                                                                                                                                                                                                            |

**Fiche technique**

| Spec              | Valeur                                 |
| ----------------- | -------------------------------------- |
| Chipset / Socket  | AMD B850 · AM5                         |
| Réf. constructeur | B850 A ELITE WF7 (GTIN 04719331866105) |
| Réseau            | WiFi 7                                 |
| Poids             | 2,13 kg                                |
| Garantie          | 3 ans                                  |

---

### 🎮 Carte graphique

|                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ma référence** | Gigabyte GeForce RTX 5080 GAMING OC                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **Prix**         | 1 479,99 € · Qté 1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Modèle 3D**    | 🔶 Approximatif (pas de 5080 publié) — **retenu : RTX 3090** (seul modèle au rendu convaincant) · autres pistes : [Nvidia GeForce RTX 5090 Graphics Card](https://sketchfab.com/3d-models/nvidia-geforce-rtx-5090-graphics-card-2ee6c67b9f0b49258d4da2659319b253) (Gelato) · [NVIDIA RTX 5090 Founders Edition](https://sketchfab.com/3d-models/nvidia-rtx-5090-founders-edition-free-download-29f1a4fc0b714bcc837d7f78ddd28e9b) · [RTX 5090 ROG ASTRAL](https://sketchfab.com/3d-models/rtx-5090-rog-astral-7d6fc3376ecc4fe095f8fa0b7605766d) |
| **Téléchargé**   | ✅ `3D/nvidia_geforce_rtx_3090.glb` (8,3 Mo) — **en production** : copié vers `public/assets/models/gpu_rtx3090.glb`, chargé par `GpuModel3D.jsx` · aussi `3D/nvidia-geforce-rtx-3090.zip` (source FBX + textures)                                                                                                                                                                                                                                                                                                                             |

**Fiche technique**

| Spec            | Valeur                                                                                                                               |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| GPU             | NVIDIA GeForce RTX 5080 · architecture Blackwell                                                                                     |
| Mémoire         | 16 Go GDDR7 · bus 256-bit                                                                                                            |
| Fréquence cœur  | 2730 MHz (référence : 2617 MHz)                                                                                                      |
| Technos         | DLSS 4.5 (Multi Frame Generation) · Reflex · ray tracing 4e gén. · Tensor Cores 5e gén. (FP4)                                        |
| Refroidissement | WINDFORCE : ventilateurs Hawk (rotation alternée), gel thermoconducteur server-grade, vapor chamber, caloducs cuivre, screen cooling |
| RGB             | RGB Halo (triple anneau) · sync GIGABYTE CONTROL CENTER                                                                              |
| BIOS            | Dual BIOS (Performance / Silent) · indicateur d'alimentation                                                                         |
| Structure       | Backplate métal renforcée · plaque latérale coulissante · support VGA anti-sag fourni                                                |
| Garantie        | 3 ans + 1 an offert (enregistrement en ligne sous 30 jours)                                                                          |

---

### 💡 Mémoire (RAM)

|                  |                                                                                                                                                                                                                                                                                                                                                                                          |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ma référence** | DDR5 G.Skill Trident Z5 Neo Noir RGB — 32 Go (2×16 Go) 6000 MHz CAS 28                                                                                                                                                                                                                                                                                                                   |
| **Prix**         | 599,99 € · Qté 1                                                                                                                                                                                                                                                                                                                                                                         |
| **Modèle 3D**    | 🔶 Bon match gamme — [G.Skill Trident Z5](https://sketchfab.com/3d-models/gskill-trident-z5-138a902bd95b4aa08462182f51e0fe1a) (digitalrazor3d) — **même gamme Z5**, meilleure piste que le DDR4 · fallback : [\[RAM DDR4\] G.Skill Trident Z RGB](https://sketchfab.com/3d-models/ram-ddr4-gskill-trident-z-rgb-07e3eb8b4cca46ada63641bbd7c5a236) ⚠️ licence **CC BY-NC-ND** restrictive |
| **Téléchargé**   | ⚠️ `3D/ram-ddr4-gskill-trident-z-rgb.zip` = le modèle **DDR4 CC BY-NC-ND** (pas de dérivé, non commercial) — vérifier la licence avant usage, préférer le Trident Z5 ci-dessus                                                                                                                                                                                                           |

**Fiche technique**

| Spec         | Valeur                              |
| ------------ | ----------------------------------- |
| Réf. G.Skill | F5-6000J2836G16GX2-TZ5NR            |
| Type         | DDR5 · 2 × 16 Go (32 Go) · PC-48000 |
| Fréquence    | 6000 MHz · CAS 28-36-36-96 · 1.4 V  |
| Optimisation | AMD EXPO · RGB · Noir               |
| Garantie     | À vie                               |

---

### ❄️ Watercooling

|                  |                                                                                                                                                                                                                                                                                                                                                     |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ma référence** | Asus ROG Ryuo IV SLC ARGB Noir — 360 mm                                                                                                                                                                                                                                                                                                             |
| **Prix**         | 379,99 € · Qté 1                                                                                                                                                                                                                                                                                                                                    |
| **Modèle 3D**    | 🔶 Approximatif — [NZXT Kraken z73 AiO](https://sketchfab.com/3d-models/nzxt-kraken-z73-aio-cpu-liquid-cooler-22f06ed7cf93498f8324e642f056e4d0) (a un écran comme le Ryuo IV, bon point de départ pour l'idée "écran AMOLED reproduit") · [Liquid CPU Cooling](https://sketchfab.com/3d-models/liquid-cpu-cooling-7a0014c1141a4c25bc69912075526ee5) |

**Fiche technique**

| Spec          | Valeur                                                                              |
| ------------- | ----------------------------------------------------------------------------------- |
| Réf. ASUS     | 90RC0151-B0EAY0                                                                     |
| Écran         | **AMOLED incurvé 6,67" 2K** coulissant · vidéos 3D / infos système via ASUS InfoHub |
| Pompe         | 1800 – 3200 RPM · plaque froide cuivre                                              |
| Radiateur     | Aluminium · 394 × 140 × 32 mm · tubes FEP gainés 200 mm                             |
| Ventilateurs  | 3 × ROG MF-12C ARGB 120 mm · 800 – 2650 RPM · 71,44 CFM · 5,45 mmH₂O · 39,6 dBA max |
| Compatibilité | AMD AM5/AM4 · Intel LGA 1700/1851                                                   |
| Connectique   | PWM 4 broches · ARGB 3 broches 5V · USB interne · Aura Sync                         |
| Garantie      | 6 ans (module de refroidissement) · 2 ans (écran)                                   |

---

### 💾 SSD M.2

|                  |                                                                                                                                                                                                                                                                                                 |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ma référence** | Samsung 990 EVO Plus 2 To                                                                                                                                                                                                                                                                       |
| **Prix**         | 319,99 € · Qté 2 (4 To au total)                                                                                                                                                                                                                                                                |
| **Modèle 3D**    | ✅ **Match quasi exact** — [M.2 NVME SSD Samsung 990 Pro 1TB](https://sketchfab.com/3d-models/m2-nvme-ssd-samsung-990-pro-1tb-3d-model-41b7bfda7eab40f8b13330913fd66fc2) (lime.ball.animations) — même modèle Samsung 990, variante Pro/1To vs EVO Plus/2To, capacité à ajuster dans les textes |


Entrez dans le PCI 5.0

Le 990 EVO Plus répond aux exigences des gamers, des professionnels et des créateurs. Pris en charge par les dernières interfaces PCIe® 4.0 x4 et PCIe® 5.0 x2, il offre la flexibilité nécessaire pour répondre aux besoins informatiques actuels et futurs. Restez au top avec ce SSD performant et polyvalent.

Passez à la vitesse supérieure

Vitesses de lecture/écriture séquentielle jusqu'à 7250 / 6300 Mo/s et jusqu'à 1 000K/1 350K IOPS. La vitesse de lecture séquentielle est environ 2 fois plus rapide que les SSD PCIe® 3.0. Moins d'attente pour les jeux et accédez plus instantanément aux fichiers volumineux.

Gestion de l'énergie révolutionnaire

Une efficacité optimisée, des performances accrues. Le contrôleur recouvert d'une couche de nickel augmente de 73 % le nombre de Mo/s par watt, offrant le même niveau de puissance et le même contrôle thermique tout en consommant moins d'énergie. Restez concentrés sur votre travail ou jouez sans vous soucier de la surchauffe ou de l'autonomie de la batterie.
Une endurance exceptionnelle

Profitez d'une performance durable. Avec 1200 TBW d'endurance et une garantie limitée de 5 ans, la gamme 990 EVO Plus tire le meilleur parti de la technologie V-NAND.

Samsung Magician

Profitez d’un SSD magique. Les outils d’optimisation du logiciel Samsung Magician garantissent les meilleures performances possibles. C’est la manière simple et sûre de migrer toutes vos données pour mettre à niveau votre SSD Samsung. Protégez vos précieuses données, surveillez l’état de santé de votre disque et recevez les dernières mises à jour de micrologiciels.

 Samsung 990 EVO Plus 2 To (image:3)
 SSD invisible dans Windows ? Initialise-le à l'aide de ce tutoriel : https://www.youtube.com/watch?v=D0_M0ZrRyh8
Modalités de reprise d'un produit électronique usagé
Fiche technique Samsung 990 EVO Plus 2 To
Ref SAMSUNG: MZ-V9S2T0BW
Garantie Légale de conformité: 2 ans
Caractéristiques Techniques
Format
M.2 (Type 2280)
Capacité
2 To
Interface
NVMe (PCI-E 5.0 2x / 4.0 4x)
Mémoire
TLC 3D (V-NAND)
Cache DRAM
Non
Contrôleur
Samsung In House
Débit en lecture
Jusqu'à 7250 Mo/s
Débit en écriture
Jusqu'à 6300 Mo/s
IOPS
Lecture : 1 000 000 IOPS
Écriture : 1 350 000 IOPS
Fonctionnalités
AES 256-bit Encryption (Class 0)TCG/Opal IEEE1667 (Encrypted drive)
S.M.A.R.T
TRIM
Auto Garbage Collection Algorithm
Mode veille appareil
Endurance
1 200 TBW
Dimensions (L x H x P)
22.15 x 80.15 x 2.38 mm
Contact fabricant 
Samsung
PO Box 12987 ? Dublin - Ireland
https://www.samsung.com
---

### 📦 Boîtier

|                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ma référence** | be quiet! Shadow Base 800 FX — Noir                                                                                                                                                                                                                                                                                                                                                                                                               |
| **Prix**         | 219,99 € · Qté 1                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Modèle 3D**    | ❌ Rien de be quiet! trouvé — [Gaming PC Case "Nightshark"](https://sketchfab.com/3d-models/gaming-pc-case-5f9261fef2874bf9ae39dd0f4029e978) · [Basic PC case + fans RGB animés](https://sketchfab.com/3d-models/basic-pc-case-2869fb18575d49128a3115d42d5d3826) (intéressant pour l'effet vue éclatée / airflow) · [Fractal Design Meshify C](https://sketchfab.com/3d-models/fractal-design-meshify-c-pc-case-a46526af2ac84fa098edc3f01c012450) |


Le be quiet! Shadow Base 800 FX est un boîtier grand tour, avec éclairage ARGB à l'avant, optimisé pour le flux d’air qui offre un fonctionnement silencieux et suffisamment d’espace pour des composants imposants comme les cartes graphiques de dernière génération, les radiateurs de 420 mm ou les cartes mères E-ATX. Le Shadow Base 800, avec son vaste châssis et son éclairage ARGB, te permet de déployer ta créativité lors du montage de ton PC.

Caractéristiques principales

Éclairage ARGB avec contrôleur ARGB inclus pour un maximum d’options
Multiples modes et couleurs pour un look unique
4 ventilateurs Light Wings 140 mm PWM pour un flux d’air important et un fonctionnement silencieux
Flux d’air exceptionnel grâce à la conception en mesh
Intérieur spacieux offrant assez de place pour les composants les plus imposants comme les radiateurs de 420 mm
Hub ARGB et PWM inclus
Connectique à la pointe de la technologie avec port USB 3.1 Type C
Installation simple et sans outil pour les HDD et SSD
Équerres PCI qui pivotent pour une installation verticale des cartes graphiques
Panneau latéral en verre trempé teinté pour une vue imprenable sur l’intérieur de la configuration
Garantie constructeur de 3 ans
Conception, design et contrôle qualité effectués en Allemagne
 
be quiet! Shadow Base 800 FX - Noir (image:2)


Modalités de reprise d'un produit électronique usagé
Fiche technique be quiet! Shadow Base 800 FX - Noir
Ref BE QUIET!: BGW63
Garantie constructeur: 3 ans
Garantie Légale de conformité: 2 ans
Caractéristiques Techniques
Type de châssis
Boîtier Grand Tour
Dimensions du boîtier (H x L x P)
550 x 247 x 503 mm
Cartes graphiques
430 mm max
Carte Mère
E-ATX / ATX / mATX / Mini-ITX
Ventirad
Jusqu'à 180 mm
Compatibilité alimentation
305 mm max (260 mm max avec ventilateur bas)
Emplacements
3.5"
3 internes (1 fournis)
2.5"
7 internes (3 fournis)
Connectique en façade
2 x USB 3.1
1 x USB 3.1 Type C
1 x prise micro
1 x prise casque
Refroidissement
Ventilateurs inclus :
Façade : 3 x 140 mm (Light Wings PWM, 1700 RPM Max - <20.6 dB) (Compatible 3 x 120/140 mm)
Arrière : 1 x 140 mm (Light Wings PWM, 1700 RPM Max - <20.6 dB) (Compatible 1 x 120 mm)

Emplacements supplémentaires :
Haut : 3 x 120/140 mm
Bas : 1 x 120/140 mm

Compatibilité watercooling :
Façade : 120 / 140 / 240 / 280 / 360 / 420 mm
Haut : 120 / 140 / 240 / 280 / 360 / 420 mm
Arrière : 120 mm
Poids
12.3 Kg
Ports d'extension
7

Contact fabricant 
Listan GmbH
Wilhelm-Bergner-Str. 11C 21509 Glinde Allemagne
https://www.bequiet.com/fr/contact
---

### ⚡ Alimentation

|                  |                                                                                                                                                                                                         |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ma référence** | Asus ROG Strix 1000P Noir — 1000W                                                                                                                                                                       |
| **Prix**         | 249,99 € · Qté 1                                                                                                                                                                                        |
| **Modèle 3D**    | 🔶 Générique — [PSU Power Supply Unit](https://sketchfab.com/3d-models/psu-power-supply-unit-69ccd1be3a77497cb2acc9e39e7c52b3) · [tag `psu`](https://sketchfab.com/tags/psu) — rien de ROG Strix trouvé |


ROG Strix 1000P Noir - 1000W

Puissance et efficacité pour les configurations haut de gamme


Puissante et efficace
L'ASUS ROG Strix 1000W Platinum est conçue pour offrir une puissance stable et fiable aux configurations gaming et professionnelles. Avec une efficacité énergétique améliorée grâce aux MOSFET GaN, cette alimentation réduit les pertes d’énergie et optimise le refroidissement interne, garantissant ainsi une meilleure longévité et une consommation énergétique optimisée.

Stabilisation avancée de la tension
Équipée d’un stabilisateur de tension intelligent avec détection "GPU-FIRST", cette alimentation ajuste l’alimentation du GPU pour offrir des performances optimales. Cette technologie réduit les fluctuations de tension de 45 %, garantissant ainsi un gameplay fluide et une stabilité accrue, même sur les cartes graphiques les plus puissantes.

Refroidissement performant et silencieux
Grâce aux grands dissipateurs thermiques ROG, la chaleur est dissipée plus efficacement que sur les modèles classiques, ce qui permet une meilleure régulation thermique et un fonctionnement plus silencieux. De plus, son ventilateur à double roulement à billes prolonge sa durée de vie et assure un mode 0dB, offrant un fonctionnement quasiment inaudible lors des charges légères.Asus ROG Strix 1000P Noir - 1000W (image:2)
Asus ROG Strix 1000P Noir - 1000W (image:3) Compatibilité avec les dernières normes
Conforme aux standards ATX 3.1 et PCIe 5.0, l’ASUS ROG Strix 1000W Platinum est prête pour les dernières générations de composants. Elle dispose notamment d’un connecteur natif 12V-2x6, indispensable pour alimenter les cartes graphiques les plus récentes tout en garantissant une distribution efficace de l’énergie.

Certification 80 PLUS Platinum pour une efficacité maximale
Avec sa certification 80 PLUS Platinum, cette alimentation offre un rendement énergétique exceptionnel, réduisant la consommation électrique et minimisant la production de chaleur. Grâce à des composants haut de gamme, dont des condensateurs à faible ESR, elle garantit une alimentation stable et fiable, même sous forte charge.

Fiabilité et garantie longue durée
ASUS assure une garantie de 10 ans, témoignant de la fiabilité et de la durabilité de cette alimentation. Conçue pour les joueurs et créateurs exigeants, la ROG Strix 1000W Platinum est un investissement sûr pour toute configuration haut de gamme cherchant puissance, efficacité et longévité.


Modalités de reprise d'un produit électronique usagé
Fiche technique Asus ROG Strix 1000P Noir - 1000W
Ref ASUS: 90YE00W1-B0NA00
Garantie constructeur: 10 ans
Garantie Légale de conformité: 2 ans
Caractéristiques Techniques
Puissance
1000 W
Rendement
80+ Platinum
Format
ATX
Norme
ATX 3.1
Fiches SATA
6
Fiches PCI-E (6 + 2 broches)
4
Fiches 12V-2x6 (16 broches)
1 x 600 watts
Autres connecteurs
1 x CM 20+4 broches
2 x CPU (12V) 4+4 broches
3 x Molex 4 broches
Modularité
Modulaire
Ventilateur
Roulement à billes (mode 0db)
MTBF
> 120 000 heures @ 25°C
Dimensions
160 x 150 x 86 mm
---

### 💿 Système d'exploitation

|                  |                                                         |
| ---------------- | ------------------------------------------------------- |
| **Ma référence** | Microsoft Windows 11 Famille — 64 bits (clé USB)        |
| **Prix**         | 144,99 € · Qté 1                                        |
| **Modèle 3D**    | — non applicable (page logiciel, pas de pièce physique) |

---

### 🗄️ Disque dur

|                  |                                                                             |
| ---------------- | --------------------------------------------------------------------------- |
| **Ma référence** | Seagate IronWolf 8 To                                                       |
| **Prix**         | 329,99 € · Qté 1                                                            |
| **Modèle 3D**    | ❌ à chercher — pas encore de recherche ciblée "Seagate IronWolf" effectuée |

Seagate IronWolf 8 To (picto:1527)
IronWolf 8 To
Disque dur ultra-performant et spacieux pour NAS  
Seagate IronWolf 8 To (image:3)	
Exigez le meilleur pour votre NAS

IronWolf, conçu pour tous les NAS. La technologie AgileArray™ confère à IronWolf une fiabilité et une flexibilité optimales qui lui permettent de fonctionner en permanence.
Capable de supporter des charges de travail intensives, IronWolf embarque également une technologie multi-utilisateur et peut ainsi délivrer des performances exceptionnelles et évoluer au même rythme que votre entreprise.
AgileArray et la puissance d'IronWolf pour votre NAS

IronWolf renferme AgileArray. Optimisé pour les systèmes NAS afin d'offrir la meilleure expérience possible aux utilisateurs, AgileArray permet un équilibrage des disques, une optimisation RAID et une gestion de l'alimentation.
L' équilibrage en deux plans et les capteurs de vibrations rotationnelles diminuent les vibrations dans les boîtiers NAS mutibaies pour offrir des performances et une fiabilité constantes.
 
L ''optimisation RAID contribue à l'amélioration des performances et de la fiabilité avec le contrôle de récupération d'erreur, pour une meilleure intégrité des données. La gestion avancée de l'alimentation permet d'économiser l'énergie du NAS au moment le plus opportun.	Seagate IronWolf 8 To (image:4)
Seagate IronWolf 8 To (image:3)	
Gagnez en productivité avec la technologie multi-utilisateur

Tirez le meilleur parti de votre NAS grâce à la technologie multi-utilisateur. IronWolf supportant des charges de travail maximales de 180 To/an, les données peuvent être importées et téléchargées sur le serveur NAS par plusieurs utilisateurs en toute sérénité.
Que vous soyez un professionnel de la création ou une petite entreprise, IronWolf est de votre côté.
Des jeux plus performants avec un NAS équipé d'IronWolf

Les consoles de jeu dernière génération servent souvent de serveur multimédia de salon, mais la faible capacité de stockage ne permet pas de conserver tous les fichiers en local. Les joueurs peuvent transférer leurs morceaux de musique et leurs vidéos vers un NAS équipé de disques IronWolf et l'utiliser pour stocker les fichiers multimédias qu'ils liront depuis leur console. Tirez le meilleur profit de votre console.
 
Grâce aux capacités de 1 à 12 To, vous pourrez sélectionner les fichiers de votre choix stockés sur votre NAS depuis votre console de jeu et les lire sur votre TV haute définition.	Seagate IronWolf 8 To (image:4)
Seagate IronWolf 8 To (image:3)	
Contrôlez vos fichiers multimédias

Créez un centre multimédia de salon en équipant votre NAS avec les disques durs IronWolf. En proposant jusqu'à 12 To de capacité, IronWolf affiche le stockage le plus volumineux de sa catégorie, sans compter ses performances exceptionnelles, capables de traiter les fichiers haute définition de votre NAS.
 
Stockez des milliers de films entiers en HD et bien plus de photos sur votre serveur privé. Considérez-le comme votre Cloud domestique.
Modalités de reprise d'un produit électronique usagé
Fiche technique Seagate IronWolf 8 To
Ref SEAGATE: ST8000VN004
Garantie constructeur: 3 ans
Garantie Légale de conformité: 2 ans
Caractéristiques techniques
Format
3,5"
Capacité
8 To
Mémoire Cache
256 Mo
Vitesse de rotation
7200 tr/min
Vitesse de transfert des données
6 Gb/s
Interface
SATA III
Technologie d'enregistrement
CMR
Contact fabricant 
Seagate Technology (Netherlands) B.V.
Taurusavenue 1, 2132 LS Hoofddorp, Pays-Bas
---

### 🖥️ Écran

|                  |                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ma référence** | Iiyama G-Master GB2771UHSU-B1 Red Eagle                                                                                                                                                                                                                                                                                                                                                                                       |
| **Prix**         | 239,99 € · Qté 2 (setup dual-monitor)                                                                                                                                                                                                                                                                                                                                                                                         |
| **Modèle 3D**    | 🔶 Générique — [Computer Monitor 16:9 (low poly, game ready)](https://sketchfab.com/3d-models/computer-monitor-169-low-poly-game-ready-336de680dd9a4d84943d05d9c7dde1b0) · [Free High-Poly Gaming Monitor](https://sketchfab.com/3d-models/free-high-poly-gaming-monitor-3d-model-blender-8cf1c2b44f6248ab894881ea2d160ed9) — préférer un modèle **plat** (l'Iiyama Red Eagle n'est pas incurvé), éviter les "curved monitor" |

Iiyama G-Master GB2771UHSU-B1 Red Eagle (image:2)

 
Clarté 4K pour une immersion de nouvelle génération
La résolution Ultra HD offre des visuels d’une clarté cristalline et des détails époustouflants, donnant vie à vos jeux avec une netteté et un réalisme incroyables. Que vous exploriez des mondes ouverts ou que vous combattiez en ligne !

Taux de rafraîchissement double
Passez facilement du 4K à 144Hz pour des visuels époustouflants et immersifs au FHD à 288Hz pour un gameplay ultra-rapide et compétitif. Que vous exploriez des mondes immenses ou que vous chassiez chaque milliseconde, le choix vous appartient.

Compatible NVIDIA G-SYNC
Profitez d’un gameplay ultra fluide et sans déchirures grâce à la technologie NVIDIA G-SYNC, qui synchronise votre moniteur avec votre carte graphique pour un mouvement fluide, moins de saccades et une action parfaitement nette.

HDMI 2.1
Jouez avec plus de fluidité que jamais. La norme HDMI 2.1 prend en charge une gamme de résolutions vidéo et de taux de rafraîchissement étonnant de 150 Hz et d'un MPRT de 1 ms. La bande passante plus élevée permet un HDR dynamique avec 4K120 et les futures normes HDR, ce qui se traduit par une expérience de jeu plus fluide et plus détaillée.

Modalités de reprise d'un produit électronique usagé
Fiche technique Iiyama G-Master GB2771UHSU-B1 Red Eagle
Ref IIYAMA: GB2771UHSU-B1
Garantie constructeur: 3 ans
Garantie Légale de conformité: 2 ans
Caractéristiques Techniques
Dalle
IPS
Diagonale
27"
Format
16/9
Résolution
3840 x 2160 px
Fréquence de rafraîchissement
144 Hz (3840 x 2160 px) / 288 Hz (1920 x 1080 px)
Temps de réponse
0.8 ms (MPRT)
Technologie d'affichage
AMD FreeSync Premium
NVIDIA G-SYNC
Filtre à lumière bleue
Anti-scintillement
Luminosité
450 cd/m²
Pitch
0.155 mm
Contraste
1 500 : 1 (Typique)
100 000 000 : 1 (Dynamique)
Angle de vue
Horizontal/vertical: 178°/178°, droit/gauche: 89°/89°, en avant/en arrière: 89°/89°
Ergonomie
Réglage de l'inclinaison : oui (de 23° vers l'avant à -5° vers l'arrière sur un axe horizontal)
Réglage de la hauteur : oui (150 mm)
Mode portrait : oui
Réglage du pivot : oui
Compatible Support Mural VESA : 100 x 100 mm
Haut-parleurs
Oui (2 x 2 W)
Connectique
1 x DisplayPort 1.4
2 x HDMI 2.1
Hub USB 3.0 (x4)
Prise casque
Compatibilité HDCP
Entrée DisplayPort ou HDMI compatible HDCP (protection contre la copie)
Poids
5.97 Kg
Dimensions L x H x P
614.5 x 417 (567) x 213 mm
Consommation
26 W (0.5W en veille)
Contenu
Câble d'alimentation
Câble HDMI
Câble DisplayPort
Guide de démarrage rapide
Contact fabricant 
Iiyama Corporation
Wijkermeerstraat 8, 2131 HA Hoofddorp, The Netherlands
reg@iiyama.com

---

### ⌨️ Clavier

|                  |                                                                                                                                                                                                                                                                                                                            |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ma référence** | Asus ROG Azoth 96 HE (AZERTY)                                                                                                                                                                                                                                                                                              |
| **Prix**         | 379,99 € · Qté 1                                                                                                                                                                                                                                                                                                           |
| **Modèle 3D**    | ❌ à chercher — pas de ROG Azoth précis trouvé ; pistes génériques : [Mechanical Keyboard](https://sketchfab.com/3d-models/mechanical-keyboard-95d050e7a5954ff6ac7fbe4ac5301b3c) · [Low Profile Mechanical Keyboard RGB](https://sketchfab.com/3d-models/low-profile-mechanical-keyboard-24406c961ac04eed9c1e68bc9f0b21ae) |


Asus ROG Azoth 96 HE (AZERTY)

Asus ROG Azoth 96 HE (AZERTY) (image:2) 
Transcender pour s'adapter
Le ROG Azoth 96 HE est un clavier gaming analogique sans fil qui offre des performances de niveau professionnel dans un format élégant et compact à 96%. Équipé de switches magnétiques ROG HFX V2 remplaçables à chaud et d'un capteur ROG Hall de nouvelle génération, il garantit une détection des entrées rapide comme l'éclair et une réactivité constante. La connectivité tri-mode vous permet de basculer en toute transparence entre cinq appareils, avec des taux d'interrogation allant jusqu'à 8000 Hz. Un écran tactile OLED vibrant et des boutons intuitifs mettent les paramètres du système à portée de main, tandis qu'une conception d'amortissement à six couches garantit que chaque frappe est douce, stable et satisfaisante. Enveloppé dans un cadre supérieur métallique haut de gamme et doté de touches ROG emblématiques, ce clavier n'est pas seulement conçu pour jouer, il est aussi conçu pour s'adapter.

Format compact de 96 %
L'agencement du ROG Azoth 96 HE offre un mélange équilibré d'efficacité et de fonctionnalité. Plus large d'un centimètre seulement qu'un clavier TKL (tenkeyless) standard, il offre un pavé numérique complet et des fonctions telles que Imprimer l'écran, Verrouiller l'écran, Accueil et Fin, ce qui le rend adapté à la fois au travail et aux loisirs.

Écran OLED et Molette de commande à trois voies
L'écran tactile OLED couleur de 1,47 pouce affiche l'état du clavier en temps réel d'un seul coup d'œil, y compris des indicateurs pour le verrouillage des majuscules, le mode de connexion et les profils PC/Mac. Il peut également afficher le niveau de la batterie, des informations sur la lecture des médias, des paramètres système tels que la température du processeur et des animations personnalisées. Associé à un bouton de commande à trois positions et à un bouton latéral dédié, il offre un accès facile aux réglages essentiels.

Conception à six amortisseurs et montage par joint
L'Azoth 96 HE utilise six couches d'amortissement - quatre PORON®, une couche d'IXPE et une couche de silicone - pour absorber les vibrations de la frappe et les bruits d'impact, offrant ainsi une expérience de frappe supérieure et amortie.

Connectivité exceptionnelle
L'Azoth 96 HE est doté d'une connectivité tri-mode, permettant des connexions sans faivia la technologie sans fil ROG SpeedNova, Bluetooth® ou USB filaire. Bénéficiez d'une fréquence d'interrogation ultra-réactive de 8000 Hz dans les modes ROG SpeedNova et USB filaire, avec des taux de rafraîchissement d'entrée jusqu'à 8 fois plus rapides que la plupart des claviers gaming, réduisant le délai de 1 ms à seulement 0,125 ms pour des actions précises et en temps réel.

Plateforme ROG HE
Le ROG HE est une nouvelle plateforme avec des mises à jour structurelles qui améliorent la stabilité et les performances. Il s'agit d'un identificateur de plateforme pour les claviers ROG utilisant des switches à effet Hall, prenant en charge la compatibilité avec les switches magnétiques remplaçables à chaud. Au sein de la plateforme HE, les switches magnétiques peuvent être partagés entre tous les claviers ROG HE pris en charge et supporteront les futures mises à niveau au sein du même socket.

Switches magnétiques ROG HFX V2
Ce tout dernier switch magnétique pré-lubrifié offre un toucher solide et ultra-précis, une réactivité fulgurante et une durée de vie de 100 millions de frappes. Le boîtier supérieur en polycarbonate et la tige et le boîtier inférieur en plastique POM garantissent une frappe ultrasouple, tandis que la conception de la tige à paroi renforce la stabilité et empêche la poussière et les débris de pénétrer dans l'appareil. Il en résulte des pressions de touches toujours fluides, fiables et précises lors des jeux ou de la saisie.

Technologie ROG Hall Effect
Tirant parti de la tolérance accrue au flux magnétique des switches magnétiques HFX V2, le circuit intégré est monté directement sur le circuit imprimé, ce qui lui permet d'être positionné plus près de l'aimant sans être affecté par l'épaisseur du circuit. Cela améliore encore la précision de la détection magnétique sans affecter la saturation.

Mode Speed Tap
Lorsque cette fonction est activée, le clavier donne la priorité à la dernière touche enfoncée et libère automatiquement la saisie précédente lorsque deux touches sont enfoncées rapidement l'une après l'autre. Cela signifie que dans les jeux FPS, le fait d'appuyer sur deux touches directionnelles opposées (par exemple, A + D) n'entraîne plus l'arrêt du déplacement du personnage. Au lieu de cela, les changements de direction peuvent désormais être effectués immédiatement sans relâcher la touche précédente, ce qui élimine tout délai de contre-attaque et garantit une visée précise à chaque fois. *La fonction Speed Tap est désactivée par défaut. Appuyez simultanément sur les touches Fn + Caps et maintenez-les enfoncées pendant 1 seconde pour activer la fonction.

Capuchons de touches uniques sur le thème ROG
Des capuchons de touches translucides supplémentaires avec des marquages ROG offrent des options de personnalisation uniques.
 Asus ROG Azoth 96 HE (AZERTY) (image:3)


Modalités de reprise d'un produit électronique usagé
Fiche technique Asus ROG Azoth 96 HE (AZERTY)
Ref ASUS: 90MP040H-BKFA00
Garantie Légale de conformité: 2 ans
Caractéristiques techniques :
Format
96%
Connectivité
USB 2.0 (TypeC to TypeA) / 8000 Hz
RF 2.4GHz / 8000 Hz
Bluetooth 5
Switchs
ROG HFX V2 Magnetic Switch
Rétroéclairage
Oui
Anti-ghosting
N Key Rollover
Touches de macro
All Keys Programmable
Compatibilité
macOS® 10.11 or later
Windows® 11
Dimensions
382 x 136 x 42mm
Contenu
1 x ROG Azoth 96 HE
1 x Wrist rest
1 x USB Type-C® to Type-C® Cable
1 x USB Type-C® to Type-A adapter
1 x USB dongle extender
1 x ROG Keycap puller
1 x ROG Switch puller
3 x ROG-themed keycaps
1 x Ctrl Keycap
1 x Warranty booklet
1 x Quick Start Guide
1 x ROG Sticker
1 x ROG thank you card
Contact fabricant 
ASUS Computer GmbH
Harkort STR. 21-23, 40880 RATINGEN, GERMANY
ProducSafety@asus.com
---

### 🖱️ Souris

|                  |                                                                                                                              |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **Ma référence** | Logitech G502X Plus Black                                                                                                    |
| **Prix**         | 159,99 € · Qté 1                                                                                                             |
| **Modèle 3D**    | ❌ à chercher — pas de G502X précis trouvé ; piste générique : [tag `gaming-mouse`](https://sketchfab.com/tags/gaming-mouse) |

G502X Plus Black



  Logitech G502X Plus Black (image:2)

 

Une icône réinventée

La souris G502 X PLUS est la dernière version de la souris de gaming la plus populaire de Logitech qui combine un héritage de performances avec les technologies de jeu les plus avancées. La G502 X PLUS présente également des commutateurs hybrides optiques-mécaniques LIGHTFORCE pour les boutons primaires gauche et droit. Elle est également équipée de la technologie LIGHTSYNC RGB, qui alimente un éclairage 8 LED personnalisable et s'adapte à votre jeu grâce à des effets de démarrage/arrêt et à l'optimisation de la batterie par la détection du jeu actif.

La souris est aussi équipée de la nouvelle technologie sans fil LIGHTSPEED, avec un taux de réponse 68 % plus rapide, du  capteur submicronique HERO 25K et bien plus encore. De plus, la G502 X PLUS est compatible avec la solution de recharge sans fil POWERPLAY, les piles à plat ne seront plus qu'un mauvais souvenir !

Switchs LIGHTFORCE

Ses switchs hybrides optiques-mécaniques révolutionnaires vous permettent d'atteindre la vitesse de l'éclair et une fiabilité à toute épreuve grâce à un système d'actionnement optique. Son actionnement mécanique permet de conserver le retour tactile et précis que les joueurs adorent.

Capteur Hero 25K

Le capteur de chez Logitech de jeu le plus avancé atteint une précision à l'échelle du sous-micron sans lissage, filtrage ni accélération. Avec un suivi de qualité supérieure et une consommation d'énergie intelligente, le capteur HERO 25K offre des performances, une efficacité énergétique et une précision inégalées.

Technologie sans fil LIGHTSPEED

Dotée d'une connectivité de qualité professionnelle et d'un protocole mis à jour offrant un taux de réponse 68 % plus rapide que la génération précédente. Grâce à l'incroyable efficacité de la technologie LIGHTSPEED, la souris G502 X PLUS atteint également une autonomie de 120 heures lorsque la fonction RGB est désactivée et de 37 heures lorsque la fonction RGB est activée en permanence.


Nouveau design pour le bouton DPI

Le bouton de changement de résolution a été repensé pour que vous puissiez choisir la configuration adaptée à votre style et bénéficier d’une prise en main parfaite. Retirez-le et inversez-le pour le rapprocher de votre pouce, ou remplacez-le par la protection vierge incluse.

Plus de légèreté

Le design iconique de la souris G502 bénéficie d'un poids plume de 89 grammes grâce à un exosquelette à paroi mince combinant design épuré et rigidité maximale, le tout avec une roulette de défilement allégée, et plus encore.

Nouvelle molette super-rapide

Faites tourner librement la roulette allégée en mode hyper rapide. Et d'un clic, passez au mode cranté pour un défilement précis. Inclinez à gauche et à droite pour obtenir deux commandes supplémentaires entièrement programmables.

Illumination avec LIGHTSYNC

La technologie LIGHTSYNC vous offre un éclairage dynamique sur spectre complet avec un contrôle total sur environ 16,8 millions de couleurs brillantes à travers une matrice à 8 témoins lumineux. La détection active du jeu éteint automatiquement l'éclairage lorsque votre main recouvre la souris, ce qui permet d'économiser la batterie. Personnalisez-la avec le logiciel G HUB, notamment avec des effets multimédia et des options de personnalisation avancées.

 

  Logitech G502X Plus Black (image:3)





Modalités de reprise d'un produit électronique usagé
Fiche technique Logitech G502X Plus Black
Ref LOGITECH: 910-006163
Garantie Légale de conformité: 2 ans
Caractéristiques techniques :
Capteur
Optique HERO 25K
Switchs
Optiques/mécaniques LIGHTFORCE
Résolution
100 - 25,600 DPI
Vitesse max
> 40 G2
> 400 ips
Boutons
13 (programmables)
Mémoire intégrée
Jusqu'à 5 profils
Sans-fil
Oui, technologie LIGHTSPEED
Autonomie
Autonomie de la batterie (mouvement constant) : 120 heures
Autonomie de la batterie (RVB activé) : 37 heures
RGB
Oui, 8 zones
Dimensions
Hauteur : 131.4 mm
Largeur : 41.1 mm
Épaisseur : 79.2 mm
Poids
106 grammes
Contenu
Souris gaming sans fil LIGHTSPEED G502 X PLUS
Cache du bouton de changement de résolution
Câble de charge USB-C
Récepteur USB-A LIGHTSPEED
Adaptateur de rallonge USB
Documentation utilisateur
Autocollant
Contact fabricant 

---

### 🧵 Tapis de souris

|                  |                  |
| ---------------- | ---------------- |
| **Ma référence** | The G-Lab Barium |
| **Prix**         | 11,99 € · Qté 1  |
| **Modèle 3D**    | ❌ à chercher    |

e Pad Barium offre une surface XXL pour couvrir votre clavier, votre souris et tous vos accessoires gaming. Il sera un ajout essentiel à votre set up gaming et s’adaptera parfaitement à votre zone de jeu. Sa taille vous permettra une grande liberté de mouvement et de positionner parfaitement vos périphériques gaming.

Un maximum de contrôle !
 
Le revêtement de la surface « Control» a été conçu pour faciliter la glisse de la souris dans tous les axes. Le pad Yttrium assure ainsi un mouvement rapide de la souris tout en maintenant un contrôle parfait pour une précision idéale. Il vous offrira une expérience de jeu amélioré dans des conditions optimales pour une meilleure performance.

Une résistance à toute épreuve

Sa surface a été conçue pour être résistante contre les abrasions, antiréfléchissante et anti-glissement. De plus les bordures du Pad Barium sont renforcées pour assurer une longévité maximale à votre tapis. Le dessous du Pad en gomme antidérapante garantit la stabilité sur le bureau, même en enchaînant des actions rapides avec la souris et lors des momentsintenses.




Modalités de reprise d'un produit électronique usagé
Fiche technique The G-Lab Barium
Ref THE G-LAB: PAD-BARIUM
Garantie Légale de conformité: 2 ans
Caractéristiques Techniques
Dimensions
900 x 400 x 2 mm
Poids
638 grammes
Matériel
Polyester
Structure
Souple
Antidérapant
Oui
Contact fabricant 
g-lab GmbH
https://www.the-g-lab.tech
---

### 🎮 Manette

|                  |                                                                                                                                                                                                                                                                                                                              |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ma référence** | Microsoft Xbox Wireless Controller V2 (Noir)                                                                                                                                                                                                                                                                                 |
| **Prix**         | 69,99 € · Qté 1                                                                                                                                                                                                                                                                                                              |
| **Modèle 3D**    | 🔶 Générique (bon choix dispo) — [Xbox Controller](https://sketchfab.com/3d-models/xbox-controller-a8d4bbaecf004885bfd68fe79b0c2077) · [Xbox Elite Controller](https://sketchfab.com/3d-models/xbox-elite-controller-32aad0ff25f7446b8afe649ea3cc9e43) · [tag `xbox-controller`](https://sketchfab.com/tags/xbox-controller) |

---

### 🔌 Accessoire

|                  |                                              |
| ---------------- | -------------------------------------------- |
| **Ma référence** | Belkin multiprise parafoudre                 |
| **Prix**         | 29,99 € · Qté 1                              |
| **Modèle 3D**    | — non applicable (pas de page dédiée prévue) |

---

## Légende match 3D

- ✅ **Match exact/quasi exact** — même marque et référence trouvée sur Sketchfab
- 🔶 **Approximatif** — même famille de produit, à adapter (texture, logo, génération)
- ❌ **À chercher** — pas encore de recherche ciblée effectuée, ou rien de pertinent trouvé

## Assets téléchargés localement (`3D/`, non versionné)

| Fichier                                                     | Contenu                                     | Statut                                                                |
| ----------------------------------------------------------- | ------------------------------------------- | --------------------------------------------------------------------- |
| `3D/amd-ryzen-9-9950x3d-3d-model.zip`                       | `source/9950x3d.glb` + textures (14 Mo)     | ✅ Prêt — extraire vers `public/assets/models/cpu_ryzen9_9950x3d.glb` |
| `3D/b550-aorus-elite-v2-model.zip`                          | `source/mainboard.blend` + textures (15 Mo) | 🔶 `.blend` → conversion `.glb` via Blender nécessaire                |
| `3D/ram-ddr4-gskill-trident-z-rgb.zip`                      | Modèle DDR4 Trident Z (1,9 Mo)              | ⚠️ Licence CC BY-NC-ND — préférer le Trident Z5 (digitalrazor3d)      |
| `public/assets/images/gigabyte_b850_aorus_elite_wifi7.webp` | Photo produit carte mère                    | ✅ Utilisable en fallback mobile / image de secours                   |

## Notes

- **2 écrans Iiyama Red Eagle** → confirme l'idée "setup dual-monitor côte à côte" du brief pour la page Écran.
- **2× SSD Samsung 990 EVO Plus 2 To** = 4 To de stockage rapide NVMe, en plus des 8 To du HDD Seagate → bon argument pour l'idée "convertisseur Go/To fun" de la page Stockage.
- Pas de casque-micro ni de carte d'extension dans cette config — sections à laisser vides/masquées sur le site plutôt que d'inventer du contenu.
- Modèles `.glb` retenus à stocker dans `public/assets/models/`, nommés en snake_case (`cpu_ryzen9_9950x3d.glb`, `ssd_samsung_990.glb`...).
- Recherche 3D détaillée (stratégie, pistes non retenues, todo) : [`docs/3d-models.md`](3d-models.md). Ce fichier-ci (`config.md`) est la référence croisée config ↔ modèles à jour.
