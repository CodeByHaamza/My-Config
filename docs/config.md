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

---

### 📦 Boîtier

|                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ma référence** | be quiet! Shadow Base 800 FX — Noir                                                                                                                                                                                                                                                                                                                                                                                                               |
| **Prix**         | 219,99 € · Qté 1                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Modèle 3D**    | ❌ Rien de be quiet! trouvé — [Gaming PC Case "Nightshark"](https://sketchfab.com/3d-models/gaming-pc-case-5f9261fef2874bf9ae39dd0f4029e978) · [Basic PC case + fans RGB animés](https://sketchfab.com/3d-models/basic-pc-case-2869fb18575d49128a3115d42d5d3826) (intéressant pour l'effet vue éclatée / airflow) · [Fractal Design Meshify C](https://sketchfab.com/3d-models/fractal-design-meshify-c-pc-case-a46526af2ac84fa098edc3f01c012450) |

---

### ⚡ Alimentation

|                  |                                                                                                                                                                                                         |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ma référence** | Asus ROG Strix 1000P Noir — 1000W                                                                                                                                                                       |
| **Prix**         | 249,99 € · Qté 1                                                                                                                                                                                        |
| **Modèle 3D**    | 🔶 Générique — [PSU Power Supply Unit](https://sketchfab.com/3d-models/psu-power-supply-unit-69ccd1be3a77497cb2acc9e39e7c52b3) · [tag `psu`](https://sketchfab.com/tags/psu) — rien de ROG Strix trouvé |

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

---

### 🖥️ Écran

|                  |                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ma référence** | Iiyama G-Master GB2771UHSU-B1 Red Eagle                                                                                                                                                                                                                                                                                                                                                                                       |
| **Prix**         | 239,99 € · Qté 2 (setup dual-monitor)                                                                                                                                                                                                                                                                                                                                                                                         |
| **Modèle 3D**    | 🔶 Générique — [Computer Monitor 16:9 (low poly, game ready)](https://sketchfab.com/3d-models/computer-monitor-169-low-poly-game-ready-336de680dd9a4d84943d05d9c7dde1b0) · [Free High-Poly Gaming Monitor](https://sketchfab.com/3d-models/free-high-poly-gaming-monitor-3d-model-blender-8cf1c2b44f6248ab894881ea2d160ed9) — préférer un modèle **plat** (l'Iiyama Red Eagle n'est pas incurvé), éviter les "curved monitor" |

---

### ⌨️ Clavier

|                  |                                                                                                                                                                                                                                                                                                                            |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ma référence** | Asus ROG Azoth 96 HE (AZERTY)                                                                                                                                                                                                                                                                                              |
| **Prix**         | 379,99 € · Qté 1                                                                                                                                                                                                                                                                                                           |
| **Modèle 3D**    | ❌ à chercher — pas de ROG Azoth précis trouvé ; pistes génériques : [Mechanical Keyboard](https://sketchfab.com/3d-models/mechanical-keyboard-95d050e7a5954ff6ac7fbe4ac5301b3c) · [Low Profile Mechanical Keyboard RGB](https://sketchfab.com/3d-models/low-profile-mechanical-keyboard-24406c961ac04eed9c1e68bc9f0b21ae) |

---

### 🖱️ Souris

|                  |                                                                                                                              |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **Ma référence** | Logitech G502X Plus Black                                                                                                    |
| **Prix**         | 159,99 € · Qté 1                                                                                                             |
| **Modèle 3D**    | ❌ à chercher — pas de G502X précis trouvé ; piste générique : [tag `gaming-mouse`](https://sketchfab.com/tags/gaming-mouse) |

---

### 🧵 Tapis de souris

|                  |                  |
| ---------------- | ---------------- |
| **Ma référence** | The G-Lab Barium |
| **Prix**         | 11,99 € · Qté 1  |
| **Modèle 3D**    | ❌ à chercher    |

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
