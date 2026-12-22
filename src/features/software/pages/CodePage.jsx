import { useEffect, useMemo, useRef, useState } from 'react';
import moon from '@/features/games/persona3/moon.js?raw';
import slice from '@/features/games/bleach/slice.js?raw';
import breach from '@/features/games/cyberpunk/breach.js?raw';
import SoftPage from '../SoftPage.jsx';
import { colorize } from '../logic/highlight.js';

const FILES = { 'slice.js': slice, 'breach.js': breach, 'moon.js': moon };

export default function CodePage() {
  const [file, setFile] = useState('slice.js');
  const [length, setLength] = useState(90);
  const area = useRef(null);
  const source = FILES[file];
  const shown = source.slice(0, length);
  const lines = useMemo(() => colorize(shown), [shown]);
  const done = length >= source.length;

  useEffect(() => {
    area.current.scrollTop = area.current.scrollHeight;
  }, [length]);

  const type = () => setLength((n) => Math.min(source.length, n + 3 + (n % 4)));

  return (
    <SoftPage
      id="vscode"
      title="Tape comme dans les films"
      intro="Clique dans l’éditeur et tape n’importe quoi : c’est du vrai code qui sort. Pas du faux, celui des mini-jeux de ce site."
      note="Trois fichiers réels du dépôt, chargés tels quels. Ils sont testés à chaque envoi sur GitHub."
    >
      <div className="overflow-hidden rounded-2xl bg-[#0c1118]">
        <div className="flex overflow-x-auto" role="group" aria-label="Fichier">
          {Object.keys(FILES).map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={file === name}
              onClick={() => {
                setFile(name);
                setLength(90);
                area.current.focus();
              }}
              className={`font-tech cursor-pointer px-5 py-3 text-sm ${file === name ? 'bg-accent text-ink' : 'text-slate-300 hover:text-white'}`}
            >
              {name}
            </button>
          ))}
        </div>
        <div
          ref={area}
          tabIndex={0}
          role="textbox"
          aria-readonly="true"
          aria-multiline="true"
          aria-label={`Éditeur, ${file}. Tape pour écrire le code.`}
          onKeyDown={(event) => {
            if (event.ctrlKey || event.metaKey || event.altKey || event.key === 'Tab') return;
            if (event.key === 'Backspace') setLength((n) => Math.max(0, n - 6));
            else if (event.key.length === 1 || event.key === 'Enter') type();
            else return;
            event.preventDefault();
          }}
          onPointerDown={(event) => event.pointerType === 'touch' && type()}
          className="font-tech h-[56vh] cursor-text overflow-auto p-5 text-[0.95rem] leading-7"
        >
          {lines.map((tokens, i) => (
            <div key={i} className="whitespace-pre">
              <span className="mr-6 inline-block w-8 text-right text-slate-600 select-none">
                {i + 1}
              </span>
              {tokens.map(([kind, text], k) => (
                <span key={k} className={`code-${kind}`}>
                  {text}
                </span>
              ))}
              {i === lines.length - 1 && <span className="code-caret" />}
            </div>
          ))}
        </div>
        <p className="font-tech flex justify-between bg-accent px-5 py-1.5 text-sm text-ink">
          <span>
            {done ? 'Fichier terminé' : `${Math.round((length / source.length) * 100)} %`}
          </span>
          <span>Ligne {lines.length}</span>
        </p>
      </div>
    </SoftPage>
  );
}
