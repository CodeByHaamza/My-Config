# 📋 TODO / Suivi de projet

Suivi de tâches vivant pour **My Config**. Le README garde la roadmap haut niveau (v0 → v4) ; ce fichier détaille **chaque page individuellement** (idées à mettre dessus), l'ordre de construction retenu, et tout ce qu'il y a à prévoir en dehors du code.

**Ordre retenu :** Composants internes (un par un) → Périphériques (un par un) → Jeux (un par un) → Logiciels → Profil/À propos → Polish transverse.

---

## 🔴 Décisions bloquantes

- [x] **Direction artistique finale** — pas un choix unique : chaque univers a sa DA, déjà actée dans le brief. Landing/Hub = Premium Dark, Composants = RGB Gamer, Périphériques = Premium + accents RGB, Logiciels/Dev = Tech Blueprint, Jeux = ambiance propre par jeu. Implémenté dans `src/themes/*.css` + `ThemedPage` (voir CLAUDE.md).
- [x] **Fallback GPU** — décision finale : **modèle réel RTX 3090** (`public/assets/models/gpu_rtx3090.glb`, chargé par `GpuModel3D.jsx` via `useGLTF`) — seul modèle Sketchfab de la famille RTX au rendu convaincant. Le rendu stylisé en primitives (option b) a servi d'intérim puis a été remplacé.

## 🎯 Avant de coder la v1

- [x] ~~Mockup statique~~ — sauté : structure hero → specs → nav codée directement dans `GpuPage.jsx`
- [ ] Finir la recherche 3D pour les pièces encore marquées ❌ dans `docs/3d-models.md` : souris G502X, clavier ROG Azoth, écran Iiyama, disque dur Seagate IronWolf, tapis G-Lab
- [ ] Télécharger + vérifier les `.glb` retenus (poids, échelle, orientation) dans un viewer avant intégration — **fait pour le CPU** (`3D/amd-ryzen-9-9950x3d-3d-model.zip`, à extraire vers `public/assets/models/`) ; carte mère en `.blend` à convertir ; RAM DDR4 en licence CC BY-NC-ND à écarter (préférer le Trident Z5, voir `docs/config.md`)
- [x] Installer les deps 3D (`three`, `@react-three/fiber`, `@react-three/drei`, `recharts`)

---

## 1️⃣ Composants internes (thème RGB Gamer)

Page hub : le **Boîtier**, vue éclatée cliquable qui distribue vers toutes les pages ci-dessous.

**Règle éditoriale (actée)** : chaque page composant ouvre sur une **phrase de vulgarisation animée** dans le hero (pattern posé sur la page GPU : `gpuHero.punchline` + classe `hero-in`). Exemples à décliner : CPU → « le cerveau qui calcule tout », RAM → « la mémoire à court terme », SSD → « la bibliothèque express », alim → « le cœur qui distribue l'énergie », etc.

### 🎮 GPU — RTX 5080 _(page hero de la v1, à faire en premier)_

- Idée signature : comparateur temps réel **RTX ON/OFF** avec slider glissant sur une scène 3D
- [x] Slider "avant/après" ray tracing (reflets, ombres) — scène urbaine stylisée CSS (`RtxCompareSlider.jsx`)
- [x] Graphique FPS interactif (Recharts) : 1080p/1440p/4K + DLSS on/off, sélecteur de jeu (`FpsChart.jsx`) — valeurs indicatives à affiner avec de vrais benchs
- [x] Modèle 3D du GPU qui tourne, ventilos animés (`GpuModel3D.jsx`, rendu stylisé) — reste : illustrer le mode 0dB
- [ ] Compteur/jauge DLSS (FPS gagnés)

### 🧠 CPU — Ryzen 9 9950X3D _(page v2, faite)_

- Idée signature : visualiseur des **16 cœurs en temps réel** qui s'illuminent selon une charge simulée
- [x] Grille des 16 cœurs qui pulsent (façon Task Manager stylisé) — `CpuCoresDemo.jsx`, 3 scénarios (Repos/Gaming/Rendu 3D), charge moyenne + **jauges température & fréquence live** qui réagissent au scénario
- [x] Modèle 3D officiel du 9950X3D (`CpuModel3D.jsx`, .glb réel + animation d'entrée)
- [x] Hero punchline vulgarisée + specs à tooltips (cœurs, boost, 3D V-Cache, TDP, socket…)
- [x] **Mini-benchmark animé : course de rendu 16 cœurs vs 1 cœur** (`RenderRace.jsx`, rendu tuile par tuile, ~16× plus rapide)
- [x] **Benchmark comparatif** (`CpuBenchChart.jsx`) : le 9950X3D face aux autres CPU, 3 tests (jeu / création / mono-cœur), le meilleur polyvalent
- [ ] Animation flux de données (particules qui traversent le CPU) — _optionnel, non fait_
- [ ] Cache 3D V-Cache mis en scène en 3D (couche empilée) — _expliqué en texte + tooltip, schéma 3D non fait_

### 💾 SSD M.2 — Samsung 990 EVO Plus (×2, 4 To)

- Idée signature : course de vitesse animée SSD Gen5 vs Gen4 vs HDD, barres qui se remplissent en temps réel
- [ ] "Temps de chargement" simulé : jeu qui se lance en 2s (SSD) vs 30s (HDD)
- [ ] Compteur de débit qui monte à 11 700 Mo/s avec effet vitesse (traînées, flou)
- [ ] Visualisation "Go/s" avec fichiers qui défilent à toute vitesse

### 🗄️ Disque dur — Seagate IronWolf 8 To

- Idée signature : visualiseur d'échelle "8 To = combien de jeux/photos/films ?" en barres 3D
- [ ] Barres 3D des To (empilement visuel)
- [ ] Convertisseur fun : "8 To = ~130 jeux AAA, ou 2M de photos, ou 2000 films"
- [ ] Plateau du disque animé qui tourne à 7200 tpm avec la tête de lecture

### 💡 RAM — G.Skill Trident Z5 Neo RGB (32 Go) _(page v2, faite)_

- Idée signature : barrettes 3D RGB personnalisables, le visiteur change les couleurs en direct
- [x] **Barrettes 3D stylisées maison** (`RamSticks3D.jsx`, primitives R3F) — choix assumé plutôt que le modèle DDR4 téléchargé (`3D/ram-ddr4-…`) : licence **CC BY-NC-ND** (pas de dérivé) + il fallait un bandeau recolorable en direct, impossible avec un `.glb` figé
- [x] Sélecteur RGB interactif (`RgbCustomizer.jsx`) : arc-en-ciel / vague / respiration / statique + choix de couleur, aperçu 3D live
- [x] Jauge de remplissage fun (`MemoryFillGauge.jsx`) : « 32 Go = quelles applis en même temps ? », saturation possible
- [ ] Comparatif fréquence 6000 MHz vs standard — _expliqué en texte/tooltip (EXPO), viz dédiée non faite_

### ❄️ Watercooling — ROG Ryuo IV 360mm

- Idée signature : circuit de liquide animé, le fluide circule dans les tuyaux, la température baisse en direct
- [ ] Flux de liquide animé (chaud → radiateur → refroidi → retour)
- [ ] Thermomètre interactif : "sous charge" → temp monte, watercooling la fait redescendre
- [ ] Écran AMOLED reproduit affichant une fausse temp CPU en direct

### 🔌 Carte mère — GIGABYTE B850 AORUS ELITE WIFI7

- Idée signature : carte mère interactive, survole chaque zone pour voir ce qui s'y connecte (hotspots)
- [ ] Points chauds cliquables (socket AM5, slots RAM, M.2...) avec infobulle
- [ ] "Où va chaque composant" : anime les autres pièces qui viennent se clipser
- [ ] Badges WiFi 7 / PCIe 5.0 animés

### ⚡ Alimentation — ROG Strix 1000P

- Idée signature : répartiteur de puissance, montre les 1000W distribués entre chaque composant en direct
- [ ] Diagramme de distribution (GPU X W, CPU Y W... total sous 1000W)
- [ ] Jauge d'efficacité 80+ Platinum
- [ ] Câbles modulaires animés qui se branchent

### 📦 Boîtier — be quiet! Shadow Base 800 FX _(hub central)_

- Idée signature : vue éclatée, le boîtier s'ouvre et montre tous les composants montés à l'intérieur
- [ ] Build complet en 3D, cliquable (clique sur une pièce → va sur sa page)
- [ ] Vue éclatée animée (composants s'écartent puis se remontent)
- [ ] Flux d'air (airflow) : flèches air frais qui entre / chaud qui sort

---

## 2️⃣ Périphériques (thème Premium + accents RGB)

### 🖥️ Écran — Iiyama Red Eagle (×2, dual-monitor)

- Idée signature : démo du "Dual Mode" — bascule entre 4K/144Hz et FHD/288Hz, l'affichage change
- [ ] Comparateur de fluidité : objet animé à 60Hz vs 144Hz vs 288Hz
- [ ] Simulateur de résolution : netteté 4K vs FHD sur une même image
- [ ] Setup dual-monitor (2 écrans côte à côte — on les a vraiment)

### 🖱️ Souris — Logitech G502X Plus

- Idée signature : le curseur laisse une traînée lumineuse RGB, la page réagit aux mouvements de souris
- [ ] Trail de curseur RGB (effet capteur LIGHTSYNC)
- [ ] Démo DPI : slider 400 → 25 600 DPI
- [ ] 13 boutons cliquables, survole → illumination + fonction affichée

### ⌨️ Clavier — ASUS ROG Azoth 96 HE

- Idée signature : clavier virtuel jouable — tape sur ton vrai clavier → les touches s'illuminent à l'écran
- [ ] Clavier réactif (appui touche réelle → allumage à l'écran, effet vague RGB)
- [ ] Démo "Speed Tap" (techno analogique magnétique, actuation ajustable)
- [ ] Écran OLED reproduit avec petite animation

### 🎮 Manette + tapis — Xbox Wireless V2 + G-Lab Barium

- Idée signature : manette 3D testable — connecte une vraie manette → les boutons s'animent à l'écran (Gamepad API)
- [ ] Gamepad API : teste boutons/sticks en direct sur le modèle
- [ ] Tapis XXL : dimensions en overlay sur un bureau

---

## 3️⃣ Jeux (ambiance propre à chaque jeu, pas de thème partagé)

### 🌆 Cyberpunk 2077 ⭐

- Night City : néons, effet glitch/scanline, texte qui "type", RGB agressif, parallaxe building

### 🤠 Red Dead 2 ⭐

- Contemplatif : coucher de soleil, couches de paysage en parallaxe lente au scroll, tons sépia chauds

### 🧛 RE Village ⭐

- Sombre & brumeux : château en fond, brouillard animé, jumpscare léger au survol, vignette sombre

### Jeux restants (v3.5+)

- [ ] DMC5 — rank stylé S/SS/SSS
- [ ] DOOM — rythme rapide, orange/enfer
- [ ] Witcher 3 — fantasy, tons chauds

---

## 4️⃣ Logiciels (thème Tech Blueprint)

- [ ] Windows 11 — bureau animé, effet acrylic/blur
- [ ] VS Code — code qui "se tape" tout seul, coloration syntaxique
- [ ] Unity — scène 3D qui se construit, logo qui tourne, "Play" interactif
- [ ] Blender — wireframe → rendu final, viewport reproduit
- [ ] Photoshop/GIMP — calques animés, avant/après retouche
- [ ] WSL/Terminal — terminal animé, commandes qui défilent
- [ ] DaVinci/Premiere — timeline vidéo animée
- [ ] Discord/OBS — setup streaming, waveform audio animée

## 5️⃣ Profil / À propos _(pas dans le brief initial — à ajouter, portfolio = besoin de se présenter)_

- [ ] Page "À propos" : bio courte + avatar/photo
- [ ] Liens : GitHub, LinkedIn, CV (PDF), contact/email
- [ ] Stack/compétences (badges techno, cohérent avec le README)
- [ ] Pitch : pourquoi ce projet, ce qu'il démontre
- [ ] Lien vers le repo GitHub du projet lui-même

## 6️⃣ Polish transverse (v4)

- [ ] Transitions stylisées entre univers (`<UniverseTransition />`, Framer Motion)
- [ ] Version mobile allégée (vérifier que `useIsMobile()` bloque bien tout le 3D lourd)
- [ ] Optimisation perf (lazy loading modèles, code splitting par route)
- [ ] Réutiliser les composants génériques posés sur la page GPU (SpecCard, FpsChart, Model3D) sur les pages suivantes

---

## 🚀 Déploiement (à faire — priorité haute)

**Le site n'est pas encore en ligne ni poussé sur le remote.** Règle d'or du brief : « déploie dès la v1 ». Étapes, dans l'ordre :

1. [ ] **Pousser `develop`** sur le remote (déclenche la CI, pas le déploiement).
2. [ ] Configurer les **secrets Vercel** sur GitHub (`VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`) — sans eux, `deploy.yml` échoue.
3. [ ] Créer le projet sur Vercel (relier le repo, framework Vite détecté auto).
4. [ ] **Merger `develop → main`** → `deploy.yml` build + déploie en prod. Rappel : le déploiement ne part **que** de `main` ; `develop` est la branche d'intégration.
5. [ ] Vérifier le site en ligne (3D, images, vidéos, transitions) sur desktop + mobile.
6. [ ] Ajouter le lien du site au README, CV, LinkedIn.

## 🗂️ Non-code / à prévoir

Des trucs à ne pas oublier qui ne sont pas des lignes de code :

- [x] **Licences 3D / attribution** : `CREDITS.md` créé (modèles 3D, captures NVIDIA, jaquettes Steam, polices, composants 21st.dev). La RAM Trident Z DDR4 (CC BY-NC-ND) est écartée au profit de barrettes stylisées maison.
- [ ] **Favicon + image OG** (partage réseaux sociaux/LinkedIn) + meta tags SEO de base (title, description par page).
- [ ] **Nom de domaine** : sous-domaine Vercel gratuit au début, custom domain à envisager plus tard si le projet sert vraiment de vitrine pro.
- [ ] **Accessibilité** : reprendre la checklist du brief (contraste 4.5:1, focus visible au clavier, `prefers-reduced-motion` respecté, pas d'emoji comme seule icône).
- [ ] **Copywriting** : rédiger le vrai texte de chaque page (specs + petites anecdotes perso sur pourquoi ce choix de composant) — pas juste des placeholders.
- [ ] **Screens/vidéo de démo** une fois la v1 prête, pour LinkedIn/CV/portfolio.
- [ ] **Mettre le lien du site** sur CV, LinkedIn, profil GitHub une fois déployé.
- [ ] **Analytics** (si ajout de Vercel Analytics/Plausible) → vérifier la conformité RGPD (bannière cookies si besoin).
- [ ] **Gestion des assets lourds** : si les `.glb` deviennent volumineux, envisager Git LFS plutôt que de tout committer brut.
- [ ] **Bibliothèque Steam complète** : le brief mentionne une bibliothèque plus large que les 3 jeux ⭐ de la v1 — décider un jour si on l'étend ou si on reste sur une sélection curée.
- [ ] **Tester sur vrai mobile** (pas juste devtools) une fois la version mobile allégée codée (v4).
