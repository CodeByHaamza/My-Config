import { useState } from 'react';
import SoftPage from '../SoftPage.jsx';
import { LANGUAGES, OUTPUT } from '../logic/languages.js';

export default function LanguagesPage() {
  const [index, setIndex] = useState(0);
  const language = LANGUAGES[index];
  return (
    <SoftPage
      id="langages"
      title="Une sonde, douze accents"
      intro="Un même programme surveille la température du processeur et prévient au-dessus de 80 °C. Change de langage : le résultat, lui, ne bouge pas."
    >
      <div className="grid gap-8 lg:grid-cols-[auto_1fr]">
        <ul className="flex flex-wrap gap-x-6 gap-y-1 lg:flex-col">
          {LANGUAGES.map(({ name }, i) => (
            <li key={name}>
              <button
                type="button"
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                onMouseEnter={() => setIndex(i)}
                className={`font-display cursor-pointer text-2xl transition-[color,transform] duration-200 lg:text-3xl ${i === index ? 'text-accent lg:translate-x-3' : 'text-white/45 hover:text-white'}`}
              >
                {name}
              </button>
            </li>
          ))}
        </ul>
        <div>
          <p className="text-lg text-slate-300">{language.note}</p>
          <pre
            key={language.name}
            className="font-tech hero-in mt-4 min-h-[22rem] overflow-auto rounded-2xl bg-panel p-6 text-[0.95rem] leading-7 text-white"
          >
            {language.code}
          </pre>
          <pre className="font-tech mt-3 rounded-2xl bg-accent p-6 leading-7 font-bold text-ink">
            {OUTPUT.join('\n')}
          </pre>
        </div>
      </div>
    </SoftPage>
  );
}
