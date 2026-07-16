import { ssdVsHdd } from '../data/storage.js';
import TermTip from './TermTip.jsx';

// Le duel SSD vs HDD, critère par critère. Le gagnant de chaque ligne est
// surligné ; verdict : ils sont complémentaires — d'où le duo dans ce build.
function Cell({ text, win, lose }) {
  return (
    <div
      className={`rounded-lg border px-3 py-2.5 text-sm leading-snug ${
        win
          ? 'border-teal-400/50 bg-teal-400/10 text-teal-100'
          : lose
            ? 'border-white/10 bg-white/[0.02] text-slate-400'
            : 'border-white/10 bg-white/[0.04] text-slate-200'
      }`}
    >
      {win && (
        <span className="mr-1.5 inline-block text-teal-300" aria-label="gagnant">
          ✓
        </span>
      )}
      {text}
    </div>
  );
}

export default function SsdVsHdd() {
  return (
    <div>
      {/* En-têtes des deux colonnes */}
      <div className="grid grid-cols-[92px_1fr_1fr] items-end gap-2 sm:grid-cols-[130px_1fr_1fr]">
        <span aria-hidden="true" />
        <p className="text-center">
          <span className="font-display text-lg font-black text-pink-400">
            <TermTip term="ssd">SSD</TermTip>
          </span>
          <span className="block text-xs" style={{ color: 'var(--theme-text-muted)' }}>
            le sprinteur
          </span>
        </p>
        <p className="text-center">
          <span className="font-display text-lg font-black text-cyan-400">
            <TermTip term="hdd">HDD</TermTip>
          </span>
          <span className="block text-xs" style={{ color: 'var(--theme-text-muted)' }}>
            le déménageur
          </span>
        </p>
      </div>

      {/* Lignes de critères */}
      <div className="mt-3 flex flex-col gap-2">
        {ssdVsHdd.map(({ critere, ssd, hdd, winner }) => (
          <div
            key={critere}
            className="grid grid-cols-[92px_1fr_1fr] items-stretch gap-2 sm:grid-cols-[130px_1fr_1fr]"
          >
            <p
              className="flex items-center text-xs font-bold tracking-wide uppercase"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              {critere}
            </p>
            <Cell text={ssd} win={winner === 'ssd'} lose={winner === 'hdd'} />
            <Cell text={hdd} win={winner === 'hdd'} lose={winner === 'ssd'} />
          </div>
        ))}
      </div>

      <p
        className="mt-4 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm leading-relaxed"
        style={{ color: 'var(--theme-text-muted)' }}
      >
        <strong className="text-slate-200">Verdict : aucun ne remplace l&apos;autre.</strong> Le SSD
        fait tourner, le HDD fait garder — c&apos;est exactement pour ça que ce build embarque les
        deux.
      </p>
    </div>
  );
}
