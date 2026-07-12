import { Link } from 'react-router-dom';
import { getNeighbors } from '../data/components.js';

// Navigation précédent/suivant en bas d'une page composant. Même ordre que le
// déroulant de la navbar (GPU → CPU → RAM). Aux extrémités, renvoie au hub.
function Icon({ path }) {
  return (
    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-pink-500 to-violet-500 text-white">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <path d={path} />
      </svg>
    </span>
  );
}

function HubIcon() {
  return (
    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </span>
  );
}

function NavCard({ to, dir, name, acronym, iconPath }) {
  const isPrev = dir === 'prev';
  return (
    <Link
      to={to}
      className={`group flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors duration-200 hover:border-pink-500/40 hover:bg-pink-500/5 ${
        isPrev ? '' : 'sm:flex-row-reverse sm:text-right'
      }`}
    >
      {iconPath ? <Icon path={iconPath} /> : <HubIcon />}
      <span className="min-w-0 flex-1">
        <span className="block text-[10px] font-bold tracking-[0.2em] text-slate-500 uppercase">
          {isPrev ? '← Précédent' : 'Suivant →'}
        </span>
        <span className="block truncate font-bold text-white">
          {name}
          {acronym && <span className="ml-1.5 text-sm font-semibold text-pink-400">{acronym}</span>}
        </span>
      </span>
    </Link>
  );
}

export default function PageNav({ current }) {
  const { prev, next } = getNeighbors(current);
  return (
    <nav
      className="mt-20 grid gap-3 border-t border-white/10 pt-8 sm:grid-cols-2"
      aria-label="Navigation entre composants"
    >
      {prev ? (
        <NavCard
          to={prev.route}
          dir="prev"
          name={prev.name}
          acronym={prev.acronym}
          iconPath={prev.iconPath}
        />
      ) : (
        <NavCard to="/composants" dir="prev" name="Tous les composants" />
      )}
      {next ? (
        <NavCard
          to={next.route}
          dir="next"
          name={next.name}
          acronym={next.acronym}
          iconPath={next.iconPath}
        />
      ) : (
        <NavCard to="/composants" dir="next" name="Tous les composants" />
      )}
    </nav>
  );
}
