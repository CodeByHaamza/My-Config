import { useState } from 'react';
import SoftPage from '../SoftPage.jsx';
import { TABS, limitTabs } from '../logic/tabs.js';
import { rounded } from '@/shared/lib/format.js';

const giga = (mb) => `${rounded(mb / 1000, 1)} Go`;

export default function OperaPage() {
  const [limit, setLimit] = useState(1500);
  const [active, setActive] = useState('app');
  const { tabs, total, fits } = limitTabs(
    TABS.map((tab) => tab.id),
    active,
    limit,
  );

  return (
    <SoftPage
      id="opera-gx"
      title="Serre la vis aux onglets"
      intro="La fonction qui m’a fait rester : on fixe une limite de mémoire, et le navigateur se débrouille. Baisse la limite et regarde qui s’endort en premier."
      note="Simulation : les tailles sont des ordres de grandeur, pas une mesure de ton navigateur."
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div className="relative mx-auto aspect-square w-full max-w-sm">
          <svg viewBox="0 0 200 200" className="h-full w-full -rotate-225" aria-hidden="true">
            <circle
              cx="100"
              cy="100"
              r="86"
              fill="none"
              stroke="#ffffff14"
              strokeWidth="16"
              pathLength="360"
              strokeDasharray="270 360"
            />
            <circle
              cx="100"
              cy="100"
              r="86"
              fill="none"
              stroke={fits ? 'var(--accent)' : '#fff'}
              strokeWidth="16"
              pathLength="360"
              strokeDasharray={`${Math.min(1, total / 2700) * 270} 360`}
              className="transition-[stroke-dasharray] duration-500"
            />
            <circle
              cx="100"
              cy="100"
              r="86"
              fill="none"
              stroke="#fff"
              strokeWidth="24"
              pathLength="360"
              strokeDasharray="2 360"
              strokeDashoffset={-Math.min(1, limit / 2700) * 270}
            />
          </svg>
          <p
            className="absolute inset-0 flex flex-col items-center justify-center text-center"
            aria-live="polite"
          >
            <span className="font-display text-5xl text-white">{giga(total)}</span>
            <span className="mt-1 text-muted">sur {giga(limit)} permis</span>
          </p>
        </div>
        <div>
          <label className="block font-bold text-white" htmlFor="gx-limit">
            Limite de mémoire
          </label>
          <input
            id="gx-limit"
            type="range"
            min="500"
            max="2700"
            step="50"
            value={limit}
            onChange={(event) => setLimit(Number(event.target.value))}
            aria-valuetext={giga(limit)}
            className="mt-3 w-full accent-(--accent)"
          />
          <ul className="mt-8 space-y-2">
            {tabs.map((tab) => (
              <li key={tab.id}>
                <button
                  type="button"
                  aria-pressed={active === tab.id}
                  onClick={() => setActive(tab.id)}
                  className={`relative flex w-full cursor-pointer justify-between overflow-hidden px-4 py-3 text-left transition duration-500 ${tab.asleep ? 'text-slate-500' : 'text-white'} ${active === tab.id ? 'outline-2 outline-accent' : ''}`}
                >
                  <span
                    className="absolute inset-0 origin-left bg-accent/30 transition-transform duration-500"
                    style={{ transform: `scaleX(${tab.asleep ? 0.02 : tab.size / 800})` }}
                  />
                  <span className="relative">{tab.name}</span>
                  <span className="font-tech relative text-sm">
                    {tab.asleep ? 'endormi' : `${tab.size} Mo`}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-muted">
            {fits
              ? 'L’onglet choisi ne s’endort jamais. Clique sur un autre pour le protéger.'
              : 'Même tout seul, cet onglet dépasse la limite.'}
          </p>
        </div>
      </div>
    </SoftPage>
  );
}
