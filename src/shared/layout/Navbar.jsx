import { asset } from '@/shared/lib/asset.js';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import AppIcon from '@/shared/ui/AppIcon.jsx';
import { UNIVERSES } from '@/shared/siteMap.js';

// L'autre langue vit dans son propre dossier : on y va en gardant la même page.
function LanguageLink() {
  const { pathname, search } = useLocation();
  const french = document.documentElement.lang !== 'en';
  return (
    <a
      href={asset(french ? `/en${pathname}` : pathname) + search}
      hrefLang={french ? 'en' : 'fr'}
      lang={french ? 'en' : 'fr'}
      aria-label={french ? 'Read this page in English' : 'Lire cette page en français'}
      className="font-tech p-2 text-sm font-bold hover:text-accent"
    >
      {french ? 'EN' : 'FR'}
    </a>
  );
}

const LINKS = UNIVERSES.filter(({ path }) => path !== '/profil');

function Thumb({ item }) {
  return (
    <span className="flex h-11 w-16 shrink-0 items-center justify-center overflow-hidden bg-black/50">
      {item.icon ? (
        <AppIcon id={item.icon} className="h-7 w-7" style={{ color: item.accent }} />
      ) : (
        <img
          src={item.poster ?? item.thumb}
          alt=""
          loading="lazy"
          className={item.poster ? 'h-[130%] w-auto max-w-none' : 'h-full w-full object-cover'}
        />
      )}
    </span>
  );
}

function Panel({ items, open, onNavigate }) {
  return (
    <div
      className={`absolute top-full left-1/2 w-[34rem] -translate-x-1/2 pt-2 transition-[opacity,transform,visibility] duration-200 ${
        open ? 'visible opacity-100' : 'invisible -translate-y-1 opacity-0'
      }`}
    >
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-[#0b0d11]/95 p-2 shadow-2xl shadow-black/70 backdrop-blur-xl">
        {items.map((item) => (
          <li key={item.path}>
            <Link
              to={item.path}
              onClick={onNavigate}
              style={{ '--accent': item.accent }}
              className="group flex items-center gap-3 rounded-md p-2 transition-colors hover:bg-white/[0.07]"
            >
              <Thumb item={item} />
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold text-white group-hover:text-accent">
                  {item.title}
                </span>
                <span className="block truncate text-xs text-muted">{item.pitch ?? item.spec}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MobileMenu({ onClose }) {
  return (
    <div
      data-testid="menu-telephone"
      className="absolute inset-x-0 top-14 h-[calc(100dvh-3.5rem)] overflow-y-auto bg-ink px-6 py-6 md:hidden"
    >
      {[...LINKS, UNIVERSES.at(-1)].map(({ path, title, items }) => (
        <div key={path} className="mb-6">
          <Link to={path} onClick={onClose} className="font-display text-2xl text-white uppercase">
            {title}
          </Link>
          {items && (
            <ul className="mt-2 grid grid-cols-2 gap-x-4">
              {items.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={onClose}
                    className="block py-2 text-sm text-slate-300"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

export default function Navbar() {
  const { pathname } = useLocation();
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  // La barre s'efface quand on descend (la 3D prend toute la place) et revient
  // dès qu'on remonte.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 160);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const close = () => setOpenMenu(null);

  return (
    <nav
      aria-label="Navigation principale"
      className={`fixed inset-x-0 top-0 z-50 text-white transition-transform duration-300 focus-within:translate-y-0 ${
        hidden && !mobileOpen && !openMenu ? '-translate-y-full' : ''
      }`}
    >
      <div
        className={`flex h-14 items-center justify-between px-4 sm:px-8 ${
          mobileOpen ? 'bg-ink' : 'bg-gradient-to-b from-black/80 to-transparent'
        }`}
      >
        <Link to="/" aria-label="My Config, accueil" className="font-display text-base uppercase">
          My<span className="text-accent">Config</span>
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map(({ path, title, items }) => (
            <div
              key={path}
              className="relative"
              onMouseEnter={() => items && setOpenMenu(path)}
              onMouseLeave={close}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) close();
              }}
            >
              <NavLink
                to={path}
                end={path === '/'}
                onFocus={() => setOpenMenu(items ? path : null)}
                onClick={close}
                onKeyDown={(event) => event.key === 'Escape' && close()}
                className={({ isActive }) =>
                  `block px-3 py-2 text-sm font-semibold transition-colors hover:text-accent ${
                    isActive || (path !== '/' && pathname.startsWith(path))
                      ? 'text-accent'
                      : 'text-slate-200'
                  }`
                }
              >
                {title}
              </NavLink>
              {items && <Panel items={items} open={openMenu === path} onNavigate={close} />}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 md:gap-5">
          <LanguageLink />
          <Link
            to="/profil"
            aria-label="Profil"
            className="hidden items-center gap-2 text-sm font-semibold hover:text-accent md:flex"
          >
            <img
              src={asset('/assets/images/avatar.webp')}
              alt=""
              width="32"
              height="32"
              className="h-8 w-8 rounded-full ring-2 ring-white/20"
            />
            Hamza
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="font-tech px-2 py-2 text-sm md:hidden"
          >
            {mobileOpen ? 'Fermer' : 'Menu'}
          </button>
        </div>
      </div>
      {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}
    </nav>
  );
}
