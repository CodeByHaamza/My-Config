import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// Prix animé « machine à sous » : chaque chiffre déroule quelques tours puis
// s'immobilise sur le bon chiffre (les colonnes de droite s'arrêtent en
// dernier). Style compteur/LED doré, distinct du badge acronyme.
const LOOPS = 2;
const DIGIT_H = 1.25; // hauteur d'un chiffre, en em

function SlotDigit({ target, index, reducedMotion }) {
  // Démarre déjà « immobilisé » si l'animation est désactivée.
  const [spun, setSpun] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const frame = requestAnimationFrame(() => setSpun(true));
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion]);

  // Position finale : après LOOPS tours complets, on atterrit sur `target`.
  const offset = spun ? LOOPS * 10 + target : 0;
  const duration = reducedMotion ? 0 : 0.9 + index * 0.28;

  return (
    <span
      className="inline-block overflow-hidden text-center"
      style={{ height: `${DIGIT_H}em`, width: '0.62em' }}
      aria-hidden="true"
    >
      <span
        className="block"
        style={{
          transform: `translateY(-${offset * DIGIT_H}em)`,
          transition: `transform ${duration}s cubic-bezier(0.16, 1, 0.3, 1)`,
        }}
      >
        {Array.from({ length: LOOPS * 10 + 10 }, (_, i) => (
          <span
            key={i}
            className="block"
            style={{ height: `${DIGIT_H}em`, lineHeight: `${DIGIT_H}em` }}
          >
            {i % 10}
          </span>
        ))}
      </span>
    </span>
  );
}

export default function PriceRoll({ value }) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <span
      className="font-money inline-flex items-center rounded-md border border-emerald-400/40 bg-black/60 px-2.5 py-1 text-base font-bold tracking-tight text-emerald-300 tabular-nums shadow-[inset_0_1px_6px_rgba(0,0,0,0.8),0_0_12px_rgba(16,185,129,0.25)] [text-shadow:0_0_6px_rgba(16,185,129,0.6)]"
      role="text"
      aria-label={`Prix : ${value}`}
    >
      {value.split('').map((ch, i) => {
        if (/[0-9]/.test(ch)) {
          // Rang du chiffre (sans compter espaces/€) → décalage de l'arrêt.
          const digitIndex = value.slice(0, i).replace(/[^0-9]/g, '').length;
          return (
            <SlotDigit
              key={i}
              target={Number(ch)}
              index={digitIndex}
              reducedMotion={reducedMotion}
            />
          );
        }
        return (
          <span key={i} aria-hidden="true" className={ch === ' ' ? 'w-1' : 'px-0.5'}>
            {ch === ' ' ? ' ' : ch}
          </span>
        );
      })}
    </span>
  );
}
