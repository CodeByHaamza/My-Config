import { useMemo, useState } from 'react';
import { VICES, cutLetters } from './ransom.js';

function Ransom({ text, className }) {
  const letters = useMemo(() => cutLetters(text), [text]);
  return (
    <span className={className} aria-label={text} role="img">
      {letters.map((l, i) =>
        l.space ? (
          <span key={i} className="inline-block w-[0.35em]" />
        ) : (
          <span
            key={i}
            aria-hidden="true"
            className="p5-letter"
            style={{
              background: l.background,
              color: l.color,
              fontFamily: l.fontFamily,
              fontSize: `${l.size}em`,
              clipPath: l.clip,
              '--r': `${l.rotate}deg`,
              animationDelay: `${i * 28}ms`,
            }}
          >
            {l.char}
          </span>
        ),
      )}
    </span>
  );
}

export default function CallingCard() {
  const [name, setName] = useState('Ventirad d’origine');
  const [vice, setVice] = useState(VICES[0]);
  const [sent, setSent] = useState(false);
  const target = name.trim() || 'Personne';

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.25fr]">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSent(true);
        }}
        className="relative z-10"
      >
        <label className="block text-2xl" htmlFor="p5-target">
          La cible
        </label>
        <input
          id="p5-target"
          value={name}
          maxLength={26}
          onChange={(event) => {
            setName(event.target.value);
            setSent(false);
          }}
          className="mt-2 w-full border-4 border-black bg-white px-4 py-3 text-2xl text-black outline-offset-4 outline-white"
        />
        <fieldset className="mt-8">
          <legend className="text-2xl">Son vice</legend>
          <div className="mt-3 flex flex-wrap gap-3">
            {VICES.map((item) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={vice === item}
                onClick={() => {
                  setVice(item);
                  setSent(false);
                }}
                className={`p5-chip ${vice === item ? 'bg-white text-black' : 'bg-black text-white'}`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </fieldset>
        <button type="submit" className="p5-button mt-10">
          Envoyer la carte
        </button>
      </form>

      <div className="p5-card-scene" data-sent={sent} aria-live="polite">
        <div className="p5-card">
          <div className="p5-card-face p5-card-front">
            <Ransom text={target} className="block text-3xl leading-[1.35] sm:text-5xl" />
            <p className="mt-6 max-w-lg text-lg leading-snug text-white sm:text-2xl">
              Grand pécheur par {vice.name}. {vice.threat} Nous allons te faire avouer tes crimes de
              ta propre bouche.
            </p>
            <p className="mt-5 text-lg text-black sm:text-xl">
              Les Voleurs fantômes prendront ton cœur.
            </p>
          </div>
          <div className="p5-card-face p5-card-back">
            <span className="p5-star" aria-hidden="true" />
            <span className="relative -rotate-6 text-center text-5xl leading-[0.9] text-white sm:text-7xl">
              Ton cœur
              <br />
              est à nous
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
