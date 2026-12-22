// Adresse d'un fichier de public/. Le site peut vivre à la racine d'un domaine
// ou dans un sous-dossier (GitHub Pages) : Vite fournit la base.
export const asset = (path) => import.meta.env.BASE_URL + path.replace(/^\//, '');
