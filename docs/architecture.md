# Architecture

```
src/
  app/          App, routes (une page, un morceau chargé à la demande), erreurs
  shared/       ce que tout le monde utilise
    siteMap.js    le plan du site : navigation, couleurs, titres, voisins
    gameMedia.js  adresses des images officielles de Steam
    layout/       menu, transitions, tête de page éclatée, précédent et suivant
    three/        scène, lumière, modèle éclaté, cadrage automatique
    ui/           petites briques (caractéristiques, bulles, curseurs)
    hooks/, lib/, styles/
  features/     une famille de pages par dossier
    home/  hardware/  peripherals/  games/  software/  profile/
e2e/            tests dans un vrai navigateur
tools/          modèles Blender, prérendu, aperçus, budget de poids
```

Une page de `features/` peut prendre dans `shared/`, jamais dans une autre page.

## Ajouter une page

1. Une entrée dans `src/shared/siteMap.js` : chemin, titre, couleur.
2. Son composant, et sa ligne dans `src/app/routes.jsx`.
3. `npm run og` pour son aperçu de partage.

Le menu, la transition, les flèches précédent et suivant, le graphe d'Obsidian,
le terminal, le plan de site et les tests suivent tout seuls. Un test échoue si
le plan et les routes ne disent pas la même chose.

## Choix

- **La logique hors des composants.** Règles des mini-jeux, physique des
  portails, graphe Git : des fichiers `.js` purs, testés sans navigateur.
- **La 3D pour ceux qui peuvent.** Au téléphone, sans WebGL ou avec les
  animations réduites, les pages montrent des images rendues dans Blender.
  `useMode3D` décide.
- **Le mouvement réduit est respecté partout**, et testé en CI.
- **Une adresse, un fichier.** `tools/prerender.mjs` écrit un `index.html` par
  page, avec son titre et son image : un lien partagé montre la bonne page.
- **Une base configurable.** `BASE_PATH=/My-Config/` pour GitHub Pages, `/` pour
  Docker. Tout fichier de `public/` passe par `asset()`.

## De la branche au site

```
push  →  style │ tests │ site et budget │ image Docker      (en parallèle)
                          └→  navigateur : bureau et mobile, 3 parts chacun
main  →  tout au vert  →  GitHub Pages, avec les fichiers déjà testés
```
