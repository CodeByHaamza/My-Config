import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GAMES } from '@/shared/siteMap.js';
import Reveal from '@/shared/ui/Reveal.jsx';
import GameLogo from './GameLogo.jsx';
import { LIBRARY, WISHLIST } from './library.js';

// Une étagère de tranches : celle qu'on vise s'ouvre en grand sur son univers.
// Principe des panneaux extensibles inspiré de « Hover Expand Gallery »
// (kedhareswer, 21st.dev), réécrit ici.
export default function GamesHubPage() {
  const [active, setActive] = useState('p5r');
  return (
    <div>
      <h1 className="sr-only">Jeux</h1>
      <ul className="flex h-auto flex-col pt-14 md:h-screen md:flex-row md:pt-0">
        {GAMES.map((game) => {
          const open = active === game.id;
          return (
            <li
              key={game.id}
              className="relative h-36 shrink-0 overflow-hidden md:shrink transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:h-auto md:basis-0"
              style={{ '--accent': game.accent, flexGrow: open ? 9 : 1 }}
            >
              <Link
                to={game.path}
                onMouseEnter={() => setActive(game.id)}
                onFocus={() => setActive(game.id)}
                aria-label={`${game.title} : ${game.pitch}`}
                className="absolute inset-0 block"
              >
                <img
                  src={game.cover}
                  alt=""
                  className={`absolute inset-0 h-full w-full object-cover transition duration-700 ${open ? 'md:opacity-0' : 'brightness-75'}`}
                />
                <img
                  src={game.hero}
                  alt=""
                  loading="lazy"
                  className={`absolute top-0 left-1/2 hidden h-full w-[72vw] max-w-none -translate-x-1/2 object-cover transition-opacity duration-700 md:block ${open ? 'opacity-100' : 'opacity-0'}`}
                />
                <span
                  className={`absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent transition-opacity duration-500 ${open ? '' : 'md:opacity-0'}`}
                />
                <span
                  className={`absolute bottom-0 left-0 block p-4 md:w-[60vw] md:p-10 ${open ? 'md:opacity-100 md:transition-opacity md:delay-300 md:duration-500' : 'md:opacity-0'}`}
                >
                  <span className="hidden bg-white/0 md:block">
                    <GameLogo
                      id={game.id}
                      alt=""
                      className={`w-72 ${game.id === 'lethal' ? 'invert' : ''}`}
                    />
                  </span>
                  <span className="font-display block text-xl text-white md:mt-5 md:text-3xl">
                    <span className="md:hidden">{game.title}</span>
                    <span className="hidden md:inline">{game.pitch}</span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <section className="mx-auto max-w-7xl px-5 py-28 sm:px-10" aria-labelledby="etagere">
        <h2
          id="etagere"
          className="font-display text-[clamp(1.4rem,6.4vw,3rem)] text-white uppercase"
        >
          Le reste de l’étagère
        </h2>
        <Reveal>
          <p className="font-display mt-10 text-[clamp(1.4rem,3vw,2.6rem)] leading-[1.25] text-white/85">
            {LIBRARY.map((title, i) => (
              <span key={title}>
                <span className="transition-colors duration-200 hover:text-accent">{title}</span>
                {i < LIBRARY.length - 1 && <span className="text-accent"> / </span>}
              </span>
            ))}
          </p>
          <p className="mt-12 text-lg text-muted">
            Sur la liste d’envies : <span className="text-white">{WISHLIST.join(', ')}</span>.
          </p>
        </Reveal>
        <p className="mt-16 text-sm text-white/50">
          Images officielles servies par Steam, propriété de leurs éditeurs.
        </p>
      </section>
    </div>
  );
}
