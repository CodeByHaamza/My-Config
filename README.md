<div align="center">

# ⚡ My Config

**Portfolio interactif React + Three.js — la vitrine 3D de mon PC gaming.**

[![CI](https://github.com/HamzaKarrouchi/My-Config/actions/workflows/ci.yml/badge.svg)](https://github.com/HamzaKarrouchi/My-Config/actions/workflows/ci.yml)
[![Deploy](https://github.com/HamzaKarrouchi/My-Config/actions/workflows/deploy.yml/badge.svg)](https://github.com/HamzaKarrouchi/My-Config/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%E2%89%A522-339933?logo=node.js&logoColor=white)](package.json)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

</div>

---

Chaque pièce de mon PC (Ryzen 9 9950X3D · RTX 5080 · 32 Go DDR5), chaque périphérique et chaque jeu favori a sa propre page avec une mise en scène 3D/CSS **signature**. Voir la config complète dans [`docs/config.md`](docs/config.md).

> Statut : **v2 terminée** — les 8 pages composant sont complètes et interactives (GPU, CPU, RAM, watercooling, stockage, carte mère, alimentation, boîtier) avec modèles 3D, data-viz, animations signature et vulgarisation ; transitions glitch entre pages, nav de sections, parallaxe. Travail sur la branche `develop`, **pas encore déployé** (voir [`TODO.md`](TODO.md) § Déploiement).

## Sommaire

- [Démarrage rapide](#démarrage-rapide)
- [Scripts](#scripts)
- [Concept](#concept)
- [Stack technique](#stack-technique)
- [Structure du projet](#structure-du-projet)
- [Direction artistique](#direction-artistique)
- [Roadmap](#roadmap)
- [Qualité & CI/CD](#qualité--cicd)
- [Documentation](#documentation)

## Démarrage rapide

```bash
npm install
npm run dev       # http://localhost:5173
```

## Scripts

| Commande               | Effet                                |
| ---------------------- | ------------------------------------ |
| `npm run dev`          | Serveur de dev Vite avec HMR         |
| `npm run build`        | Build de production dans `dist/`     |
| `npm run preview`      | Sert le build de production en local |
| `npm run lint`         | ESLint sur tout le projet            |
| `npm run format`       | Vérifie le formatage Prettier        |
| `npm run format:write` | Applique le formatage Prettier       |
| `npm test`             | Suite de tests Vitest                |
| `npm run test:watch`   | Tests en mode watch                  |

## Concept

4 univers navigables, chacun avec sa propre identité visuelle, reliés par une structure de page commune (hero → specs → navigation), plus une page Profil :

- **⚙️ Composants internes** — CPU, GPU, RAM, watercooling, stockage, carte mère, alim, boîtier
- **🖱️ Périphériques** — écran, clavier, souris, manette, tapis
- **🎮 Jeux** — bibliothèque Steam, avec une ambiance dédiée par jeu (Cyberpunk 2077 = néon, Red Dead 2 = western, RE Village = horreur)
- **💿 Logiciels** — section extensible (Windows 11, VS Code, Unity, Blender...)

Chaque page a une **idée signature** (l'effet "waouh" principal) + des affichages secondaires. Détail complet : [`docs/brief-rig-showcase.html`](docs/brief-rig-showcase.html).

## Stack technique

| Techno                   | Rôle                                          |
| ------------------------ | --------------------------------------------- |
| React 19 + Vite          | Structure, routing, composants                |
| React Router 7           | Navigation entre univers/pages                |
| Tailwind CSS 4           | Styling, effets RGB, parallaxe                |
| React Three Fiber + drei | Three.js en React (modèles 3D `.glb`, scènes) |
| Framer Motion            | Fondu entre routes (`AnimatePresence`)        |
| Recharts                 | Graphiques (FPS, benchmarks CPU)              |
| react-compare-slider     | Comparateur RTX ON/OFF (avant/après)          |
| Vitest + Testing Library | Tests unitaires/composants                    |
| ESLint + Prettier        | Qualité et cohérence du code                  |
| GitHub Actions           | CI (lint/test/build) + CD (Vercel)            |
| Vercel                   | Déploiement (à configurer)                    |

Toutes les dépendances sont installées. Effets maison notables : transition
« glitch » entre pages ([`GlitchTransition`](src/components/GlitchTransition.jsx)),
tooltips de vulgarisation ([`TermTip`](src/components/TermTip.jsx) +
[`glossaire.js`](src/data/glossaire.js)), nav de sections collante, prix animé
« guichet », parallaxe souris.

## Structure du projet

```
my-config/
├── .github/workflows/       # CI (ci.yml) + déploiement (deploy.yml, main only)
├── data/config.json          # Ma config PC réelle (source unique des specs)
├── docs/                     # config.md, 3d-models.md, brief, sources RTX/FPS
├── public/assets/            # models/*.glb, images/rtx + covers (jaquettes)
├── src/
│   ├── components/           # Réutilisables : Navbar, GlowCard, SpecCard,
│   │                         #   GameSelect, TermTip, PageNav, SectionNav,
│   │                         #   *Model3D, GlitchTransition, PriceRoll…
│   ├── pages/
│   │   └── components/       # GpuPage, CpuPage, RamPage (+ tests) + hub
│   ├── hooks/                # useIsMobile, usePrefersReducedMotion, parallax
│   ├── themes/               # 1 thème CSS par univers
│   └── data/                 # gpu.js, cpu.js, ram.js, glossaire.js,
│                             #   components.js (ordre + icônes), config.json
├── CREDITS.md               # Attribution assets 3D / images / polices
└── CLAUDE.md                # Contexte/conventions pour Claude Code
```

Convention : composants React en **PascalCase** (`GpuPage.jsx`), assets/médias en **snake_case** (`gpu_rtx3090.glb`). Desktop charge la 3D complète (lazy), mobile bascule sur CSS léger via `useIsMobile()`.

## Direction artistique

4 directions prototypées dans le brief (voir `docs/brief-rig-showcase.html`, onglet "Directions artistiques") :

- **A — Cyber Neon** : néons rose/cyan, glitch, synthwave
- **B — Premium Dark** : minimal, sombre, accent doré, style produit haut de gamme
- **C — RGB Gamer** : dégradés RGB animés, énergique
- **D — Tech Blueprint** : monospace, grille blueprint, ambiance HUD

Piste retenue à trancher : socle **Premium Dark** + accents **RGB Gamer** sur les pages composants gaming.

## Roadmap

- [x] **v0** — Setup React + Vite + Tailwind, Navbar, routing, `useIsMobile()`, pages vides, CI/CD, tests
- [x] **v1** — Page GPU complète (RGB Gamer) : modèle 3D, comparateur RTX ON/OFF (captures NVIDIA), chart FPS (Recharts), vidéos, vulgarisation
- [x] **v2** — CPU ✅ · RAM ✅ · Watercooling ✅ (simu d'eau, écran de pompe, AIO vs ventirad) · Stockage ✅ (SSD & HDD, duel, punchline liée au modèle) · Carte mère ✅ (assemblage 2D animé + communication) · Alimentation ✅ (distribution électrique interactive, jauge de réserve) · Boîtier ✅ (vitrine cliquable du build, simulateur de flux d'air, dégagements, ARGB)
- [ ] **v3** — Périphériques + 3 premiers jeux (Cyberpunk 2077, Red Dead 2, RE Village)
- [ ] **v3.5** — Jeux restants (DMC5, DOOM, Witcher 3) + section Logiciels
- [x] **transverse** — Transitions glitch entre pages, nav de sections, parallaxe, page Profil (déjà en place, en avance sur la v4)
- [ ] **v4** — Version mobile allégée finalisée, optimisation perf, **déploiement Vercel**

## Qualité & CI/CD

- **CI** (`.github/workflows/ci.yml`) — sur push `main`/`develop` et toute PR : install, lint, format check, tests, build.
- **CD** (`.github/workflows/deploy.yml`) — sur push `main` **uniquement** : build + déploiement Vercel. Nécessite les secrets repo `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`.
- **Tests** — Vitest + Testing Library (`src/**/*.test.{js,jsx}`).

## Documentation

- [`TODO.md`](TODO.md) — suivi de tâches vivant (décisions en attente, actions à venir, détail par version)
- [`docs/config.md`](docs/config.md) — ma config réelle, composant par composant, croisée avec les modèles 3D trouvés
- [`docs/3d-models.md`](docs/3d-models.md) — recherche détaillée de modèles 3D (Sketchfab, licences, stratégie)
- [`docs/brief-rig-showcase.html`](docs/brief-rig-showcase.html) — dossier complet du projet (architecture, idées par composant, directions artistiques)
- [`CREDITS.md`](CREDITS.md) — attribution des assets tiers (modèles 3D, captures NVIDIA, jaquettes, polices)
- [`CLAUDE.md`](CLAUDE.md) — conventions et contexte pour Claude Code
- Skill Claude Code **[UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** installé (`.claude/skills/`)

## Licence

[MIT](LICENSE) pour le code. Les modèles 3D listés dans `docs/3d-models.md` ont chacun leur propre licence (Sketchfab) — vérifier avant usage/téléchargement.
