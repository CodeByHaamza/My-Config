import { Link } from 'react-router-dom';
import AppIcon from '@/shared/ui/AppIcon.jsx';
import { getNeighbors } from '@/shared/siteMap.js';

function Side({ page, hub, hubTitle, next }) {
  const image = page?.poster ?? page?.cover;
  return (
    <Link
      to={page?.path ?? hub}
      className={`group relative flex min-h-52 flex-1 items-end overflow-hidden border-t border-line p-6 sm:p-10 ${next ? 'justify-end text-right' : ''}`}
      style={page && { '--accent': page.accent }}
    >
      {image && (
        <img
          src={image}
          alt=""
          loading="lazy"
          className={`absolute top-1/2 h-[125%] w-auto max-w-none -translate-y-1/2 opacity-35 transition duration-700 ease-out group-hover:scale-105 group-hover:opacity-80 ${next ? 'left-0' : 'right-0'}`}
        />
      )}
      {page?.icon && (
        <AppIcon
          id={page.icon}
          className={`absolute top-1/2 h-40 w-40 -translate-y-1/2 opacity-15 transition duration-700 group-hover:scale-110 group-hover:opacity-60 ${next ? 'left-[12%]' : 'right-[12%]'}`}
          style={{ color: page.accent }}
        />
      )}
      <span className="relative">
        <span className="font-tech block text-sm text-muted">{next ? 'Suivant' : 'Précédent'}</span>
        <span className="font-display mt-1 block text-2xl text-white uppercase transition-colors group-hover:text-accent sm:text-4xl">
          {page?.title ?? hubTitle}
        </span>
      </span>
    </Link>
  );
}

// Bas de page : la pièce d'avant et celle d'après, ou le hub aux extrémités.
export default function PageNav({ items, current, hub, hubTitle }) {
  const { prev, next } = getNeighbors(items, current);
  return (
    <nav className="mt-28 flex flex-col sm:flex-row" aria-label="Pages voisines">
      <Side page={prev} hub={hub} hubTitle={hubTitle} />
      <Side page={next} hub={hub} hubTitle={hubTitle} next />
    </nav>
  );
}
