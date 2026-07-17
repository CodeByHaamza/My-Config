import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

// Cliquer sur le label d'un univers ouvre sa page hub ; le survol (ou le
// focus clavier) déroule la liste de ses sous-pages. Les entrées sans route
// sont affichées en « bientôt » non cliquable.
const LINKS = [
  { to: '/', label: 'Accueil', end: true },
  {
    to: '/composants',
    label: 'Composants',
    items: [
      { to: '/composants/gpu', acronym: 'GPU', label: 'Carte graphique · RTX 5080' },
      { to: '/composants/cpu', acronym: 'CPU', label: 'Processeur · Ryzen 9 9950X3D' },
      { to: '/composants/ram', acronym: 'RAM', label: 'Mémoire · Trident Z5 32 Go' },
      { to: '/composants/watercooling', acronym: 'AIO', label: 'Watercooling · ROG Ryuo IV' },
      { to: '/composants/stockage', acronym: 'SSD', label: 'Stockage · SSD & HDD' },
      { to: '/composants/carte-mere', acronym: 'MOBO', label: 'Carte mère · B850 AORUS' },
      { to: '/composants/alimentation', acronym: 'PSU', label: 'Alimentation · ROG Strix 1000P' },
      { label: 'Alimentation · ROG Strix 1000P' },
      { label: 'Boîtier · Shadow Base 800' },
    ],
  },
  {
    to: '/peripheriques',
    label: 'Périphériques',
    items: [
      { label: 'Écrans · Iiyama Red Eagle ×2' },
      { label: 'Clavier · ROG Azoth 96 HE' },
      { label: 'Souris · G502X Plus' },
      { label: 'Manette · Xbox Wireless V2' },
    ],
  },
  {
    to: '/jeux',
    label: 'Jeux',
    items: [
      { label: 'Cyberpunk 2077', img: '/assets/images/covers/cyberpunk2077.jpg' },
      { label: 'Red Dead Redemption 2', img: '/assets/images/covers/rdr2.jpg' },
      { label: 'Resident Evil Village', img: '/assets/images/covers/re_village.jpg' },
    ],
  },
  {
    to: '/logiciels',
    label: 'Logiciels',
    items: [
      { label: 'Windows 11' },
      { label: 'VS Code' },
      { label: 'Unity' },
      { label: 'Blender' },
    ],
  },
];

function BoltIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
      <path
        d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z"
        fill="url(#bolt-gradient)"
        stroke="url(#bolt-gradient)"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="bolt-gradient" x1="4" y1="2" x2="19" y2="22">
          <stop stopColor="#ff0080" />
          <stop offset="1" stopColor="#40e0d0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Dropdown({ items, open, onNavigate }) {
  return (
    <div
      className={`absolute top-full left-1/2 z-50 w-64 -translate-x-1/2 pt-3 transition-all duration-200 ease-out ${
        open ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0'
      }`}
    >
      <ul className="overflow-hidden rounded-xl border border-white/10 bg-[#0d0f16]/95 p-1.5 shadow-[0_16px_50px_rgba(0,0,0,0.6)] backdrop-blur-lg">
        {items.map(({ to, label, img, acronym }) => (
          <li key={label}>
            {to ? (
              <Link
                to={to}
                onClick={onNavigate}
                className="flex cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:bg-pink-500/15 hover:text-pink-300"
              >
                <span className="flex items-center gap-2.5">
                  {acronym && (
                    <span className="w-9 shrink-0 rounded bg-white/5 px-1.5 py-0.5 text-center font-mono text-[11px] font-bold tracking-wider text-pink-300">
                      {acronym}
                    </span>
                  )}
                  {img && (
                    <img
                      src={img}
                      alt=""
                      loading="lazy"
                      className="h-7 w-12 rounded border border-white/10 object-cover"
                    />
                  )}
                  {label}
                </span>
                <span aria-hidden="true">→</span>
              </Link>
            ) : (
              <span className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm text-slate-400">
                <span className="flex items-center gap-2.5">
                  {img && (
                    <img
                      src={img}
                      alt=""
                      loading="lazy"
                      className="h-7 w-12 rounded border border-white/10 object-cover opacity-80"
                    />
                  )}
                  {label}
                </span>
                <span className="shrink-0 rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase">
                  Bientôt
                </span>
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Panneau plein écran du menu mobile : univers + sous-pages construites + Profil.
function MobileMenu({ onClose }) {
  return (
    <div className="fixed inset-x-0 top-[57px] bottom-0 z-40 overflow-y-auto border-t border-white/10 bg-[#0a0c12]/97 backdrop-blur-lg md:hidden">
      <nav className="mx-auto max-w-lg px-6 py-6" aria-label="Menu principal">
        {LINKS.map(({ to, label, items }) => (
          <div key={to} className="mb-5">
            <Link
              to={to}
              onClick={onClose}
              className="font-display block text-lg font-bold tracking-wider text-white uppercase"
            >
              {label}
            </Link>
            {items && (
              <ul className="mt-2 flex list-none flex-col gap-1 border-l border-white/10 pl-4">
                {items
                  .filter((item) => item.to)
                  .map(({ to: itemTo, label: itemLabel, acronym }) => (
                    <li key={itemTo}>
                      <Link
                        to={itemTo}
                        onClick={onClose}
                        className="flex items-center gap-2 py-1.5 text-sm font-semibold text-slate-300"
                      >
                        {acronym && (
                          <span className="w-10 shrink-0 rounded bg-white/5 px-1.5 py-0.5 text-center font-mono text-[10px] font-bold text-pink-300">
                            {acronym}
                          </span>
                        )}
                        {itemLabel}
                      </Link>
                    </li>
                  ))}
              </ul>
            )}
          </div>
        ))}
        <Link
          to="/profil"
          onClick={onClose}
          className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm font-semibold text-slate-200"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <circle cx="12" cy="8" r="3.5" />
            <path d="M5 20c1.2-3.4 3.8-5 7-5s5.8 1.6 7 5" />
          </svg>
          Profil
        </Link>
      </nav>
    </div>
  );
}

export default function Navbar() {
  // Déroulant ouvert (par `to`). Fermé au clic sur un lien, à la sortie de la
  // souris et à la perte de focus — donc aussi lors d'une navigation.
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0c12]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <NavLink to="/" className="flex items-center gap-2" aria-label="My Config — accueil">
          <BoltIcon />
          <span className="font-display bg-gradient-to-r from-pink-500 via-orange-400 to-teal-400 bg-clip-text text-sm font-bold tracking-widest text-transparent uppercase">
            My Config
          </span>
        </NavLink>
        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map(({ to, label, end, items }) => (
            <div
              key={to}
              className="relative"
              onMouseEnter={() => items && setOpenMenu(to)}
              onMouseLeave={() => items && setOpenMenu(null)}
              onBlur={(event) => {
                if (items && !event.currentTarget.contains(event.relatedTarget)) {
                  setOpenMenu(null);
                }
              }}
            >
              <NavLink
                to={to}
                end={end}
                onFocus={() => items && setOpenMenu(to)}
                onClick={() => setOpenMenu(null)}
                className={({ isActive }) =>
                  `relative block rounded px-3 py-1.5 text-sm font-semibold transition-colors duration-200 ${
                    isActive
                      ? 'text-white after:absolute after:inset-x-3 after:-bottom-[13px] after:h-0.5 after:rounded-full after:bg-gradient-to-r after:from-pink-500 after:to-teal-400'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {label}
                {items && (
                  <span aria-hidden="true" className="ml-1 inline-block text-[10px]">
                    ▾
                  </span>
                )}
              </NavLink>
              {items && (
                <Dropdown
                  items={items}
                  open={openMenu === to}
                  onNavigate={() => setOpenMenu(null)}
                />
              )}
            </div>
          ))}
        </div>

        <NavLink
          to="/profil"
          className={({ isActive }) =>
            `hidden items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors duration-200 md:flex ${
              isActive
                ? 'border-pink-500/60 bg-pink-500/15 text-pink-200'
                : 'border-white/15 bg-white/5 text-slate-200 hover:border-pink-500/50 hover:text-white'
            }`
          }
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <circle cx="12" cy="8" r="3.5" />
            <path d="M5 20c1.2-3.4 3.8-5 7-5s5.8 1.6 7 5" />
          </svg>
          Profil
        </NavLink>

        {/* Bouton burger (mobile) */}
        <button
          type="button"
          onClick={() => setMobileOpen((wasOpen) => !wasOpen)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 md:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="h-5 w-5"
            aria-hidden="true"
          >
            {mobileOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}
    </nav>
  );
}
