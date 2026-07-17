import { Link } from 'react-router-dom';
import GlowCard from '../../components/GlowCard.jsx';

// Hub de l'univers Composants. La vraie page hub (boîtier en vue éclatée
// cliquable) arrive plus tard — en attendant, une grille de cartes distribue
// vers les pages composant au fur et à mesure qu'elles existent.
const COMPONENTS = [
  {
    name: 'Carte graphique',
    model: 'GeForce RTX 5080 GAMING OC',
    spec: '16 Go GDDR7 · Blackwell',
    price: '1 480 €',
    to: '/composants/gpu',
    icon: (
      <path d="M3 7h18v10H7l-4 0zM3 7v12M8 17v2h3v-2M14 17v2h3v-2M10 10.5a2 2 0 1 0 0 3 2 2 0 0 0 0-3ZM16.5 10.5a2 2 0 1 0 0 3 2 2 0 0 0 0-3Z" />
    ),
  },
  {
    name: 'Processeur',
    model: 'AMD Ryzen 9 9950X3D',
    spec: '16 cœurs · 5.7 GHz · 3D V-Cache',
    price: '700 €',
    to: '/composants/cpu',
    icon: (
      <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3M5 5h14v14H5zM9 9h6v6H9z" />
    ),
  },
  {
    name: 'Mémoire',
    model: 'G.Skill Trident Z5 Neo RGB',
    spec: '32 Go DDR5 · 6000 MHz CL28',
    price: '600 €',
    to: '/composants/ram',
    icon: (
      <path d="M3 8h18v8H3zM6 16v2M10 16v2M14 16v2M18 16v2M6 8V6M12 8V6M18 8V6M6 11h2v3H6zM11 11h2v3h-2zM16 11h2v3h-2z" />
    ),
  },
  {
    name: 'Watercooling',
    model: 'ROG Ryuo IV SLC 360 mm',
    spec: 'Écran AMOLED 6,67" 2K',
    price: '380 €',
    to: '/composants/watercooling',
    icon: (
      <path d="M12 3c-3 4.5-6 7.5-6 11a6 6 0 0 0 12 0c0-3.5-3-6.5-6-11ZM9.5 14a2.5 2.5 0 0 0 2.5 2.5" />
    ),
  },
  {
    name: 'SSD M.2',
    model: 'Samsung 990 EVO Plus',
    spec: '2 × 2 To NVMe',
    price: '640 €',
    to: '/composants/stockage',
    icon: <path d="M3 10h18v4H3zM6 10v4M17 10V7h2M17 14v3h2M8 12h6" />,
  },
  {
    name: 'Disque dur',
    model: 'Seagate IronWolf',
    spec: '8 To · 7200 tpm',
    price: '330 €',
    to: '/composants/stockage',
    icon: (
      <path d="M4 4h16v16H4zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0 3a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm3.5 4.5L17 17" />
    ),
  },
  {
    name: 'Carte mère',
    model: 'B850 AORUS ELITE',
    spec: 'AM5 · WiFi 7 · PCIe 5.0',
    price: '240 €',
    to: '/composants/carte-mere',
    icon: (
      <path d="M4 3h16v18H4zM7 6h5v5H7zM15 6h3v2h-3zM7 14h3v4H7zM13 13h5v2h-5zM13 17h5v1h-5z" />
    ),
  },
  {
    name: 'Alimentation',
    model: 'ROG Strix 1000P',
    spec: '1000 W · 80+ Platinum',
    price: '250 €',
    to: '/composants/alimentation',
    icon: <path d="M4 6h16v12H4zM13 8l-3.5 4H12l-1 4 3.5-4H12l1-4ZM17 9a3 3 0 1 0 0 6" />,
  },
  {
    name: 'Boîtier',
    model: 'Shadow Base 800 FX',
    spec: 'be quiet! · E-ATX · ARGB',
    price: '220 €',
    icon: <path d="M6 2h12v20H6zM9 5h6M9 8h6M12 13a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z" />,
  },
];

export default function ComponentsHubPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="glow-orb glow-orb-violet -top-32 right-0 h-96 w-96" aria-hidden="true" />
      <div className="glow-orb glow-orb-cyan top-[36rem] -left-32 h-80 w-80" aria-hidden="true" />

      <section className="relative mx-auto max-w-6xl px-6 py-14">
        <p className="text-xs font-bold tracking-[0.25em] text-pink-400 uppercase">
          Univers · Composants internes
        </p>
        <h1 className="theme-accent-text font-display mt-3 text-4xl font-black uppercase sm:text-5xl">
          Le cœur du build
        </h1>
        <p className="mt-4 max-w-2xl text-lg" style={{ color: 'var(--theme-text-muted)' }}>
          Chaque pièce a (ou aura) sa propre page avec une mise en scène signature. Première étape :
          la carte graphique.
        </p>

        <div className="mt-6 inline-flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3">
          <p className="text-sm" style={{ color: 'var(--theme-text-muted)' }}>
            Valeur du build complet
          </p>
          <p className="font-display text-2xl font-black text-white">6 117 €</p>
          <p className="text-sm" style={{ color: 'var(--theme-text-muted)' }}>
            16 pièces · montage 2026
          </p>
        </div>

        <ul className="mt-10 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {COMPONENTS.map(({ name, model, spec, price, to, icon }) => (
            <li key={name}>
              <GlowCard className={to ? 'bg-white/[0.04]' : 'bg-white/[0.02]'}>
                {to ? (
                  <Link to={to} className="block h-full cursor-pointer p-5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-pink-500 to-violet-500 text-white">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinejoin="round"
                          className="h-6 w-6"
                          aria-hidden="true"
                        >
                          {icon}
                        </svg>
                      </span>
                      <span className="rounded-full bg-pink-500/15 px-3 py-1 text-xs font-bold text-pink-300">
                        En ligne
                      </span>
                    </div>
                    <h2 className="mt-4 text-lg font-bold text-white">{name}</h2>
                    <p className="mt-1 text-sm font-semibold text-slate-200">{model}</p>
                    <p className="mt-1 text-sm" style={{ color: 'var(--theme-text-muted)' }}>
                      {spec}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-sm font-bold text-pink-400">Explorer →</p>
                      <p className="text-sm font-bold text-slate-300">{price}</p>
                    </div>
                  </Link>
                ) : (
                  <div className="h-full p-5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/5 text-slate-400">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinejoin="round"
                          className="h-6 w-6"
                          aria-hidden="true"
                        >
                          {icon}
                        </svg>
                      </span>
                      <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-bold text-slate-400">
                        Bientôt
                      </span>
                    </div>
                    <h2 className="mt-4 text-lg font-bold text-slate-200">{name}</h2>
                    <p className="mt-1 text-sm font-semibold text-slate-400">{model}</p>
                    <p className="mt-1 text-sm text-slate-500">{spec}</p>
                    <div className="mt-4 flex items-center justify-end">
                      <p className="text-sm font-bold text-slate-500">{price}</p>
                    </div>
                  </div>
                )}
              </GlowCard>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
