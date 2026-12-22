import { useId } from 'react';
import { GLOSSAIRE } from '@/features/hardware/data/glossaire.js';

// Terme technique vulgarisé : souligné en pointillés, une bulle explicative
// apparaît au survol ou au focus clavier (styles dans index.css).
export default function TermTip({ term, children }) {
  const id = useId();
  const entry = GLOSSAIRE[term];
  if (!entry) return children ?? null;

  return (
    <span className="term-tip">
      <button type="button" className="term-trigger" aria-describedby={id}>
        {children ?? entry.label}
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="ml-0.5 inline-block h-3 w-3 -translate-y-1 opacity-70"
          aria-hidden="true"
        >
          <circle cx="8" cy="8" r="6.5" />
          <path d="M6.2 6.2a1.8 1.8 0 1 1 2.6 1.7c-.5.3-.8.6-.8 1.1v.3" strokeLinecap="round" />
          <circle cx="8" cy="11.3" r="0.4" fill="currentColor" stroke="none" />
        </svg>
      </button>
      <span role="tooltip" id={id} className="term-panel">
        <strong className="text-accent-soft">{entry.label}</strong> : {entry.tip}
      </span>
    </span>
  );
}
