# 🙏 Crédits & attributions

My Config (RIG Showcase) réutilise des assets tiers (modèles 3D, images,
polices). Ce fichier recense leur origine et leur licence. **Vérifier chaque
licence avant toute exploitation commerciale.** Ce projet est un portfolio
personnel non monétisé.

## Modèles 3D

| Modèle                  | Fichier                                          | Auteur / Source                  | Licence / Note                                                                                                                                                                                                                             |
| ----------------------- | ------------------------------------------------ | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| NVIDIA GeForce RTX 3090 | `public/assets/models/gpu_rtx3090.glb`           | Sketchfab                        | Approximation de la RTX 5080 (non publiée). Vérifier la licence Sketchfab d'origine avant réutilisation.                                                                                                                                   |
| AMD Ryzen 9 9950X3D     | `public/assets/models/cpu_ryzen9_9950x3d.glb`    | lime.ball.animations (Sketchfab) | Match exact du CPU. Vérifier la licence Sketchfab d'origine.                                                                                                                                                                               |
| G.Skill Trident Z RGB   | `public/assets/models/ram_trident_z.glb`         | Sketchfab                        | ⚠️ **CC BY-NC-ND** — approximation DDR4 de notre Trident Z5 DDR5. Affiché **tel quel** (converti .fbx → .glb, sans re-couleur) dans le hero RAM ; non commercial + attribution. Le customiseur RGB utilise des barrettes stylisées maison. |
| AIO watercooling 360 mm | `public/assets/models/watercooling_rog_ryuo.glb` | Sketchfab                        | Approximation du ROG Ryuo IV. Vérifier la licence Sketchfab d'origine.                                                                                                                                                                     |
| SSD M.2 NVMe            | `public/assets/models/ssd_samsung_990.glb`       | Sketchfab                        | Approximation du Samsung 990. Vérifier la licence Sketchfab d'origine.                                                                                                                                                                     |
| Disque dur 3,5"         | `public/assets/models/hdd_35.glb`                | Sketchfab                        | HDD générique 3,5". Vérifier la licence Sketchfab d'origine.                                                                                                                                                                               |
| Carte mère ATX (B550)   | `public/assets/models/motherboard_b550.glb`      | Sketchfab                        | Asus B550 Strix — même architecture que notre B850 AORUS. Optimisé 111 Mo → 2,5 Mo (Draco + WebP). Vérifier la licence Sketchfab d'origine.                                                                                                |
| Bloc d'alimentation ATX | `public/assets/models/psu_rog_strix.glb`         | Sketchfab                        | Alim ATX générique (le ROG Strix 1000P n'a pas de modèle libre). Optimisé 750 Ko → 43 Ko (Draco + WebP). Vérifier la licence Sketchfab d'origine.                                                                                          |
| PC de gaming complet    | `public/assets/models/case_gaming_pc.glb`        | Sketchfab                        | Build monté illustratif pour le hero Boîtier (le Shadow Base 800 FX n'a pas de modèle libre). Optimisé 12 Mo → 1,3 Mo (Draco + WebP). Vérifier la licence Sketchfab d'origine.                                                             |

> Tous les modèles sont optimisés via `gltf-transform` (compression Draco + textures WebP). Sources brutes dans `3D/` (hors dépôt).

## Images — comparatifs Ray Tracing

Captures officielles **© NVIDIA** et leurs studios partenaires, utilisées à des
fins d'illustration pédagogique dans le comparateur RTX ON/OFF
(`public/assets/images/rtx/`). Sources : pages de comparaison interactives de
[nvidia.com/geforce](https://www.nvidia.com/en-us/geforce/) (liens archivés dans
`docs/rtx-fps-sources.txt`).

| Jeu                | Crédit                     |
| ------------------ | -------------------------- |
| Cyberpunk 2077     | NVIDIA × CD PROJEKT RED    |
| Black Myth: Wukong | NVIDIA × Game Science      |
| Half-Life 2 RTX    | NVIDIA × Valve (RTX Remix) |
| Control            | NVIDIA × Remedy            |
| Minecraft with RTX | NVIDIA × Mojang            |
| Quake II RTX       | NVIDIA × id Software       |

## Images — jaquettes de jeux

Jaquettes officielles récupérées via le CDN Steam
(`public/assets/images/covers/`), propriété de leurs éditeurs respectifs
(CD PROJEKT RED, Rockstar, Capcom, Game Science, Valve, Mojang, Playground Games…).
Usage illustratif.

## Vidéos

Comparatifs FPS intégrés via YouTube (lecteur `youtube-nocookie`) — propriété de
leurs auteurs (Xeon Hacker, Testing Games, Dabney XD, Grizzly Bear…). Liens dans
`docs/rtx-fps-sources.txt`.

## Polices

- **Orbitron** (titres) & **JetBrains Mono** — Google Fonts, licence SIL Open Font License.

## Bibliothèques

React, Vite, Tailwind CSS, React Router, React Three Fiber + drei, three.js,
Recharts, Framer Motion, react-compare-slider — voir `package.json` (licences MIT
pour l'essentiel).

## Composants UI adaptés

- `GlowCard.jsx` — d'après « Glowing Effect » d'**Aceternity**, via 21st.dev.
- `MeshGlowBackground.jsx` — d'après « Glow Hero Section » de **dhiluxui**, via 21st.dev.

Adaptés en JSX + Tailwind aux couleurs du projet.
