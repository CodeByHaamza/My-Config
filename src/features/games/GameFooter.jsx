import PageNav from '@/shared/layout/PageNav.jsx';
import { GAMES } from '@/shared/siteMap.js';

// Sortie commune à toutes les pages de jeu : on quitte l'univers pour revenir
// au noir du site, avec le crédit de l'éditeur.
export default function GameFooter({ id, credit }) {
  return (
    <div className="relative bg-ink font-sans text-white">
      <PageNav items={GAMES} current={id} hub="/jeux" hubTitle="Tous les jeux" />
      <p className="px-6 pb-6 text-center text-sm text-white/55">
        Images © {credit}. Page de fan, sans lien avec l’éditeur.
      </p>
    </div>
  );
}
