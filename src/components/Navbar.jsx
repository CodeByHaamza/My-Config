import { NavLink } from 'react-router-dom';

const LINKS = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/composants', label: 'Composants' },
  { to: '/peripheriques', label: 'Périphériques' },
  { to: '/jeux', label: 'Jeux' },
  { to: '/logiciels', label: 'Logiciels' },
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 flex gap-1 border-b border-slate-800 bg-[#0a0c12] px-4 py-3">
      {LINKS.map(({ to, label, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `rounded px-3 py-1.5 text-sm font-semibold transition-colors ${
              isActive ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-100'
            }`
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
