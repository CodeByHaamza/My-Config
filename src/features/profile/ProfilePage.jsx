import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '@/shared/ui/Reveal.jsx';
import { asset } from '@/shared/lib/asset.js';
import { GAMES, HARDWARE, PERIPHERALS, SOFTWARE } from '@/shared/siteMap.js';

const LINKS = [
  ['Portfolio', 'https://codebyhaamza.github.io', 'Tous mes projets, chacun dans son univers'],
  ['GitHub', 'https://github.com/CodeByHaamza', 'Le code, y compris celui de ce site'],
  ['LinkedIn', 'https://www.linkedin.com/in/hamza-karrouchi/', 'Le parcours, en version sérieuse'],
  ['CV', 'https://codebyhaamza.github.io/cv/hamza-karrouchi-cv.pdf', 'Une page, en PDF'],
  ['E-mail', 'mailto:hamza.karrouchi.dev@gmail.com', 'hamza.karrouchi.dev@gmail.com'],
];

const MADE = [
  ['15', 'modèles 3D construits par script, sans rien télécharger'],
  [
    String(HARDWARE.length + PERIPHERALS.length + GAMES.length + SOFTWARE.length),
    'pages, chacune avec sa démo',
  ],
  ['0', 'traceur, cookie ou compte à créer'],
];

export default function ProfilePage() {
  const card = useRef(null);
  // La photo s'incline vers le pointeur, comme une carte qu'on tient en main.
  const tilt = (event) => {
    const rect = card.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.current.style.setProperty('--rx', `${-y * 22}deg`);
    card.current.style.setProperty('--ry', `${x * 22}deg`);
    card.current.style.setProperty('--gx', `${(x + 0.5) * 100}%`);
    card.current.style.setProperty('--gy', `${(y + 0.5) * 100}%`);
  };
  const flat = () => {
    card.current.style.setProperty('--rx', '0deg');
    card.current.style.setProperty('--ry', '0deg');
  };

  return (
    <div className="mx-auto max-w-7xl px-5 pt-28 pb-28 sm:px-10">
      <header className="grid items-center gap-12 md:grid-cols-[auto_1fr] md:gap-20">
        <div className="[perspective:900px]" onPointerMove={tilt} onPointerLeave={flat}>
          <div
            ref={card}
            className="hero-in relative w-64 overflow-hidden rounded-[2rem] transition-transform duration-200 ease-out sm:w-80"
          >
            <img
              src={asset('/assets/images/avatar.webp')}
              alt="L’avatar de Hamza : une silhouette en noir et blanc"
              width="460"
              height="460"
              className="aspect-square w-full"
              style={{ transform: 'rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(1.12)' }}
            />
            <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_var(--gx,30%)_var(--gy,20%),var(--accent-glow),transparent_55%)] mix-blend-screen" />
          </div>
        </div>
        <div>
          <h1 className="font-display hero-in text-[clamp(2.5rem,6.6vw,6.6rem)] text-white uppercase">
            Hamza Karrouchi
          </h1>
          <p className="hero-in mt-6 max-w-2xl text-xl leading-relaxed text-slate-200">
            Étudiant en troisième année de BUT Informatique à Nice et développeur full-stack en
            alternance. Prochaine étape visée : le cycle ingénieur à Polytech Nice Sophia.
          </p>
        </div>
      </header>

      <section className="mt-28" aria-labelledby="pourquoi">
        <h2
          id="pourquoi"
          className="font-display text-[clamp(1.4rem,6.4vw,3rem)] text-white uppercase"
        >
          Pourquoi ce site
        </h2>
        <div className="mt-6 max-w-3xl space-y-5 text-xl leading-relaxed text-slate-200">
          <p>
            Je veux un PC depuis le collège. À l’époque je cherchais des tours à quelques centaines
            d’euros, des configs entières qui coûtaient moins cher que mon processeur d’aujourd’hui.
            Je n’avais pas les moyens, alors j’ai appris à quoi sert chaque pièce.
          </p>
          <p>
            Maintenant qu’il est monté, une fiche technique ne lui rendait pas justice. Ici, chaque
            pièce a sa page : elle s’ouvre, elle s’explique, et on peut jouer avec.
          </p>
        </div>
        <dl className="mt-12 grid gap-8 sm:grid-cols-3">
          {MADE.map(([value, label], i) => (
            <Reveal key={label} delay={i * 90}>
              <div className="flex flex-col-reverse border-t-2 border-accent pt-4">
                <dt className="mt-2 max-w-[26ch] leading-relaxed text-muted">{label}</dt>
                <dd className="font-display text-7xl text-white">{value}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </section>

      <nav className="mt-28" aria-label="Me retrouver">
        <ul>
          {LINKS.map(([title, href, text]) => (
            <li key={title}>
              <a
                href={href}
                className="group flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-t border-line py-6 transition-[padding,background] duration-300 hover:bg-accent hover:px-6"
              >
                <span className="font-display text-3xl text-white uppercase group-hover:text-ink sm:text-5xl">
                  {title}
                </span>
                <span className="text-muted group-hover:text-ink">{text}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="border-t border-line pt-8 text-lg text-muted">
          Ou alors, retourne{' '}
          <Link to="/composants" className="text-accent-soft underline underline-offset-4">
            démonter le PC
          </Link>
          .
        </p>
      </nav>
    </div>
  );
}
