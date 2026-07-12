import { useEffect, useId, useRef, useState } from 'react';

// Menu déroulant de sélection de jeu avec jaquette officielle (covers Steam
// stockées dans public/assets/images/covers/). Accessible : listbox ARIA,
// fermeture au clic extérieur et à Échap.

function Thumb({ option }) {
  if (option.cover) {
    return (
      <img
        src={option.cover}
        alt=""
        loading="lazy"
        className="h-9 w-16 shrink-0 rounded-md border border-white/10 object-cover"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className="font-display flex h-9 w-16 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-pink-500 to-violet-500 text-xs font-black text-white"
    >
      {option.name.slice(0, 2).toUpperCase()}
    </span>
  );
}

export default function GameSelect({ label, options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const listId = useId();
  const selected = options.find((option) => option.id === value) ?? options[0];

  useEffect(() => {
    if (!open) return undefined;
    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative w-full max-w-md">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((wasOpen) => !wasOpen)}
        className="flex w-full cursor-pointer items-center gap-3 rounded-xl border border-white/15 bg-white/5 p-2 pr-4 transition-colors duration-200 hover:border-pink-500/50"
      >
        <Thumb option={selected} />
        <span className="flex-1 text-left">
          <span className="block text-[10px] font-bold tracking-[0.2em] text-pink-400 uppercase">
            {label}
          </span>
          <span className="block text-sm font-bold text-white">{selected.name}</span>
        </span>
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className={`h-4 w-4 text-slate-300 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        >
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>

      {open && (
        <ul
          id={listId}
          role="listbox"
          aria-label={label}
          className="pop-in absolute z-40 mt-2 max-h-80 w-full overflow-auto rounded-xl border border-white/10 bg-[#0d0f16]/97 p-1.5 shadow-[0_16px_50px_rgba(0,0,0,0.65)] backdrop-blur-lg"
        >
          {options.map((option) => (
            <li key={option.id} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={option.id === selected.id}
                onClick={() => {
                  onChange(option.id);
                  setOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-lg p-2 text-left transition-colors duration-150 ${
                  option.id === selected.id
                    ? 'bg-pink-500/15 text-pink-200'
                    : 'text-slate-100 hover:bg-white/5'
                }`}
              >
                <Thumb option={option} />
                <span className="flex-1">
                  <span className="block text-sm font-bold">{option.name}</span>
                  {option.meta && (
                    <span className="block text-xs text-slate-400">{option.meta}</span>
                  )}
                </span>
                {option.id === selected.id && (
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="m3 8 3.5 3.5L13 5" />
                  </svg>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
