import { useEffect, useRef, useState } from 'react';
import { WELCOME, run } from './terminal.js';

export default function Terminal() {
  const [lines, setLines] = useState(WELCOME);
  const [value, setValue] = useState('');
  const screen = useRef(null);
  const input = useRef(null);

  useEffect(() => {
    screen.current.scrollTop = screen.current.scrollHeight;
  }, [lines]);

  const submit = (text) => {
    if (text.trim().toLowerCase() === 'effacer') setLines([]);
    else setLines((all) => [...all, '', `> ${text}`, ...run(text)].slice(-120));
    setValue('');
  };

  return (
    <div className="lc-crt">
      <div
        ref={screen}
        className="h-[24rem] overflow-auto text-2xl leading-tight whitespace-pre"
        role="log"
        aria-label="Terminal"
        onClick={() => input.current.focus({ preventScroll: true })}
      >
        {lines.join('\n')}
      </div>
      <form
        className="mt-3 flex gap-3 text-2xl"
        onSubmit={(event) => {
          event.preventDefault();
          submit(value);
        }}
      >
        <span aria-hidden="true">&gt;</span>
        <input
          ref={input}
          value={value}
          maxLength={40}
          onChange={(event) => setValue(event.target.value)}
          aria-label="Commande"
          autoComplete="off"
          spellCheck="false"
          className="min-w-0 flex-1 bg-transparent uppercase caret-current outline-none"
        />
      </form>
      <div className="mt-4 flex flex-wrap gap-2 text-xl">
        {['aide', 'scan', 'lunes', 'quota'].map((command) => (
          <button
            key={command}
            type="button"
            onClick={() => submit(command)}
            className="cursor-pointer border border-current px-4 uppercase hover:bg-[#ffb000] hover:text-black"
          >
            {command}
          </button>
        ))}
      </div>
    </div>
  );
}
