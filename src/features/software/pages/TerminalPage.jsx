import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SoftPage from '../SoftPage.jsx';
import { complete, execute } from '../logic/shell.js';

export default function TerminalPage() {
  const [cwd, setCwd] = useState([]);
  const [lines, setLines] = useState(() => execute('neofetch', []).out);
  const [value, setValue] = useState('');
  const history = useRef({ list: [], at: 0 });
  const screen = useRef(null);
  const input = useRef(null);
  const navigate = useNavigate();
  const prompt = `~/${cwd.join('/')} $`;

  useEffect(() => {
    screen.current.scrollTop = screen.current.scrollHeight;
  }, [lines]);

  const submit = (text) => {
    const result = execute(text, cwd);
    setLines((all) =>
      result.clear ? [] : [...all, `${prompt} ${text}`, ...result.out].slice(-200),
    );
    setCwd(result.cwd);
    setValue('');
    if (text.trim()) history.current.list.push(text);
    history.current.at = history.current.list.length;
    if (result.open) setTimeout(() => navigate(result.open), 500);
  };

  const onKeyDown = (event) => {
    const h = history.current;
    if (event.key === 'Tab' && value) {
      event.preventDefault();
      setValue(complete(value, cwd));
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      h.at = Math.min(h.list.length, Math.max(0, h.at + (event.key === 'ArrowUp' ? -1 : 1)));
      setValue(h.list[h.at] ?? '');
    }
  };

  return (
    <SoftPage
      id="terminal"
      title="Visite le site sans souris"
      intro="Tout le site est rangé dans des dossiers. Promène-toi avec ls, cd et cat, puis ouvre une vraie page avec open. Tab complète, les flèches remontent l’historique."
    >
      <div
        className="font-tech rounded-2xl bg-[#0d0b05] p-5 text-accent sm:p-8"
        onClick={() => input.current.focus({ preventScroll: true })}
      >
        <div
          ref={screen}
          className="max-h-[50vh] min-h-72 overflow-auto leading-7 whitespace-pre-wrap"
          role="log"
          aria-label="Sortie du terminal"
        >
          {lines.join('\n')}
        </div>
        <form
          className="mt-2 flex gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            submit(value);
          }}
        >
          <label htmlFor="shell">{prompt}</label>
          <input
            id="shell"
            ref={input}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck="false"
            className="min-w-0 flex-1 bg-transparent text-white outline-none"
          />
        </form>
      </div>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {['help', 'ls', 'cat composants/gpu.txt', 'cd jeux'].map((command) => (
          <button
            key={command}
            type="button"
            onClick={() => submit(command)}
            className="font-tech cursor-pointer rounded-full bg-white/10 px-4 py-2 text-sm text-white hover:bg-accent hover:text-ink"
          >
            {command}
          </button>
        ))}
      </div>
    </SoftPage>
  );
}
