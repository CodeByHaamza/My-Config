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

> Statut : **v0 en cours** — squelette React/Vite/Tailwind posé, routing des 5 pages, CI/CD, tests. La 3D (React Three Fiber) arrive en v1.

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

3 univers navigables, chacun avec sa propre identité visuelle, reliés par une structure de page commune (hero → specs → navigation) :

- **⚙️ Composants internes** — CPU, GPU, RAM, watercooling, stockage, carte mère, alim, boîtier
- **🖱️ Périphériques** — écran, clavier, souris, manette, tapis
- **🎮 Jeux** — bibliothèque Steam, avec une ambiance dédiée par jeu (Cyberpunk 2077 = néon, Red Dead 2 = western, RE Village = horreur)
- **💿 Logiciels** — section extensible (Windows 11, VS Code, Unity, Blender...)

Chaque page a une **idée signature** (l'effet "waouh" principal) + des affichages secondaires. Détail complet : [`docs/brief-rig-showcase.html`](docs/brief-rig-showcase.html).

## Stack technique

| Techno                          | Rôle                                      |
| ------------------------------- | ----------------------------------------- |
| React 19 + Vite                 | Structure, routing, composants            |
| React Router                    | Navigation entre univers/pages            |
| Tailwind CSS 4                  | Styling, effets RGB, parallaxe            |
| React Three Fiber + drei _(v1)_ | Three.js en React (modèles 3D, scènes)    |
| Framer Motion _(v4)_            | Animations & transitions entre univers    |
| Recharts _(v1+)_                | Graphiques (FPS, vitesses de stockage...) |
| Vitest + Testing Library        | Tests unitaires/composants                |
| ESLint + Prettier               | Qualité et cohérence du code              |
| GitHub Actions                  | CI (lint/test/build) + CD (Vercel)        |
| Vercel                          | Déploiement                               |

## Structure du projet

```
my-config/
├── .github/workflows/    # CI (ci.yml) + déploiement (deploy.yml)
├── data/config.json       # Ma config PC réelle (source unique des specs)
├── docs/
│   ├── config.md           # Config ↔ modèles 3D, composant par composant
│   ├── 3d-models.md         # Recherche détaillée de modèles 3D (Sketchfab)
│   └── brief-rig-showcase.html
├── src/
│   ├── components/        # Navbar, etc. (PascalCase)
│   ├── pages/              # Une page par univers
│   ├── hooks/               # useIsMobile()...
│   ├── themes/               # 1 thème CSS par univers
│   └── data/specs.js          # Lit data/config.json
└── CLAUDE.md               # Contexte/conventions pour Claude Code
```

Convention : composants React en **PascalCase** (`GpuPage.jsx`), assets/médias en **snake_case** (`gpu_rtx5080.glb`). Desktop charge la 3D complète, mobile bascule sur CSS léger via `useIsMobile()`.

## Direction artistique

4 directions prototypées dans le brief (voir `docs/brief-rig-showcase.html`, onglet "Directions artistiques") :

- **A — Cyber Neon** : néons rose/cyan, glitch, synthwave
- **B — Premium Dark** : minimal, sombre, accent doré, style produit haut de gamme
- **C — RGB Gamer** : dégradés RGB animés, énergique
- **D — Tech Blueprint** : monospace, grille blueprint, ambiance HUD

Piste retenue à trancher : socle **Premium Dark** + accents **RGB Gamer** sur les pages composants gaming.

## Roadmap

- [x] **v0** — Setup React + Vite + Tailwind, Navbar, routing, `useIsMobile()`, pages vides, CI/CD, tests
- [ ] **v1** — Page GPU complète (thème RGB Gamer) : specs + modèle 3D rotatif + slider RTX On/Off
- [ ] **v2** — CPU _(fait : visualiseur 16 cœurs)_, RAM, Stockage en réutilisant les composants de la page GPU
- [ ] **v3** — Périphériques + 3 premiers jeux (Cyberpunk 2077, Red Dead 2, RE Village)
- [ ] **v3.5** — Jeux restants (DMC5, DOOM, Witcher 3) + section Logiciels
- [ ] **v4** — Transitions stylisées, version mobile allégée, optimisation perf

## Qualité & CI/CD

- **CI** (`.github/workflows/ci.yml`) — sur chaque push/PR : install, lint, format check, tests, build.
- **CD** (`.github/workflows/deploy.yml`) — sur push `main` : build + déploiement Vercel. Nécessite les secrets repo `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`.
- **Tests** — Vitest + Testing Library (`src/**/*.test.{js,jsx}`).

## Documentation

- [`TODO.md`](TODO.md) — suivi de tâches vivant (décisions en attente, actions à venir, détail par version)
- [`docs/config.md`](docs/config.md) — ma config réelle, composant par composant, croisée avec les modèles 3D trouvés
- [`docs/3d-models.md`](docs/3d-models.md) — recherche détaillée de modèles 3D (Sketchfab, licences, stratégie)
- [`docs/brief-rig-showcase.html`](docs/brief-rig-showcase.html) — dossier complet du projet (architecture, idées par composant, directions artistiques)
- [`CLAUDE.md`](CLAUDE.md) — conventions et contexte pour Claude Code
- Skill Claude Code **[UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** installé (`.claude/skills/`)

## Licence

[MIT](LICENSE) pour le code. Les modèles 3D listés dans `docs/3d-models.md` ont chacun leur propre licence (Sketchfab) — vérifier avant usage/téléchargement.
