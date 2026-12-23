import { useEffect, useMemo, useState } from 'react';
import { BUFFER, DAEMONS, canPick, choose, createGrid, isUploaded, start } from './breach.js';
import { decimal } from '@/shared/lib/format.js';

const TIME = 45;

export default function BreachProtocol({ onBreach }) {
  const [seed, setSeed] = useState(2077);
  const { grid, sequences } = useMemo(() => createGrid(seed), [seed]);
  const [state, setState] = useState(start);
  const [hover, setHover] = useState(null);
  const [left, setLeft] = useState(TIME);

  const uploaded = sequences.map((sequence) => isUploaded(state.picks, sequence));
  const wins = uploaded.filter(Boolean).length;
  const over = state.picks.length === BUFFER || left <= 0 || wins === sequences.length;
  const running = state.picks.length > 0 && !over;

  // Le chrono ne démarre qu'à la première case.
  useEffect(() => {
    if (!running) return undefined;
    const end = performance.now() + left * 1000;
    const timer = setInterval(() => setLeft(Math.max(0, (end - performance.now()) / 1000)), 50);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `left` ne sert qu'au départ
  }, [running]);

  useEffect(() => {
    if (over) onBreach(wins);
  }, [over, wins, onBreach]);

  const restart = () => {
    setSeed((s) => s + 1);
    setState(start());
    setLeft(TIME);
    onBreach(0);
  };

  return (
    <div className="cp-cut bg-[#0a0a0c] p-5 text-[#fcee0a] sm:p-8">
      <div className="grid gap-8 lg:grid-cols-[auto_1fr]">
        <div>
          <div className="mb-4 flex items-center justify-between gap-6 text-lg font-bold">
            <span>Matrice de code</span>
            <span className="tabular-nums" aria-label="Temps restant">
              {decimal(left, 1)} s
            </span>
          </div>
          <div className="mb-4 h-1.5 bg-[#fcee0a]/15">
            <div className="h-full bg-[#ff003c]" style={{ width: `${(left / TIME) * 100}%` }} />
          </div>
          <div className="grid grid-cols-6" role="grid" aria-label="Matrice">
            {grid.map((line, row) =>
              line.map((code, col) => {
                const used = state.picks.some((p) => p.row === row && p.col === col);
                const open = !over && canPick(state, row, col);
                const lane = state.axis === 'row' ? row === state.line : col === state.line;
                // La prochaine file, si on choisit la case survolée.
                const ahead =
                  hover && (state.axis === 'row' ? col === hover.col : row === hover.row);
                return (
                  <button
                    key={`${row}-${col}`}
                    type="button"
                    disabled={!open}
                    onClick={() => {
                      setState((s) => choose(s, row, col, grid));
                      setHover(null);
                    }}
                    onMouseEnter={() => open && setHover({ row, col })}
                    onMouseLeave={() => setHover(null)}
                    aria-label={`${code}, ligne ${row + 1}, colonne ${col + 1}`}
                    className={`h-11 w-full min-w-11 text-lg font-bold transition-colors sm:h-13 sm:w-14 ${
                      used
                        ? 'text-[#fcee0a]/20'
                        : open
                          ? 'cursor-pointer text-[#02d7f2] hover:bg-[#02d7f2] hover:text-black'
                          : 'text-[#fcee0a]/75'
                    } ${lane && !over ? 'bg-[#02d7f2]/12' : ahead ? 'bg-[#fcee0a]/10' : ''}`}
                  >
                    {used ? '[ ]' : code}
                  </button>
                );
              }),
            )}
          </div>
        </div>
        <div>
          <p className="mb-3 text-lg font-bold">Mémoire tampon</p>
          <ol className="mb-8 flex gap-1.5">
            {Array.from({ length: BUFFER }, (_, i) => (
              <li
                key={i}
                className="flex h-11 w-11 items-center justify-center border-2 border-[#fcee0a]/40 text-base font-bold text-white"
              >
                {state.picks[i]?.code ?? ''}
              </li>
            ))}
          </ol>
          <p className="mb-3 text-lg font-bold">Séquences à envoyer</p>
          <ul className="space-y-2">
            {sequences.map((sequence, i) => (
              <li
                key={DAEMONS[i]}
                className={`flex flex-wrap items-center gap-x-5 gap-y-1 px-4 py-2.5 ${
                  uploaded[i]
                    ? 'bg-[#02d7f2] text-black'
                    : over
                      ? 'bg-[#ff003c]/25 text-white'
                      : 'bg-white/[0.06]'
                }`}
              >
                <span className="text-lg font-bold tracking-widest">{sequence.join(' ')}</span>
                <span className="text-base">{DAEMONS[i]}</span>
                {(uploaded[i] || over) && (
                  <span className="ml-auto font-bold">{uploaded[i] ? 'Envoyé' : 'Échec'}</span>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-5" aria-live="polite">
            {over && (
              <p className="text-xl font-bold text-white">
                {wins === 3
                  ? 'Accès total. Le réseau est à toi.'
                  : wins
                    ? `Brèche partielle : ${wins} sur 3.`
                    : 'Intrusion détectée.'}
              </p>
            )}
            {(over || running) && (
              <button
                type="button"
                onClick={restart}
                className="cp-cut-s cursor-pointer bg-[#fcee0a] px-6 py-2.5 font-bold text-black hover:bg-white"
              >
                Nouvelle matrice
              </button>
            )}
            {!over && !running && (
              <p className="max-w-sm text-white/75">
                Choisis une case de la première ligne. Ensuite, la colonne, puis la ligne, et ainsi
                de suite. Sept cases maximum.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
