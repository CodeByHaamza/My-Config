import { Suspense, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import HeroTags from '@/shared/ui/HeroTags.jsx';
import { useMode3D } from '@/shared/hooks/useMode3D.js';

const HUBS = {
  '/composants': 'Composants',
  '/peripheriques': 'Périphériques',
};

function Title({ page, hero, extra }) {
  const hub = page.path.slice(0, page.path.lastIndexOf('/'));
  return (
    <>
      <p className="font-tech hero-in text-sm text-muted">
        <Link to={hub} className="text-accent-soft hover:underline">
          {HUBS[hub]}
        </Link>{' '}
        / {page.title}
      </p>
      <h1
        className="font-display hero-in mt-3 max-w-[12ch] text-[clamp(2.6rem,6.6vw,6.6rem)] text-white uppercase"
        style={{ animationDelay: '90ms' }}
      >
        {hero.name}
      </h1>
      <div className="hero-in" style={{ animationDelay: '180ms' }}>
        <HeroTags acronym={hero.acronym} term={hero.term} price={hero.price} />
      </div>
      <p className="hero-in mt-4 text-lg font-bold text-white" style={{ animationDelay: '240ms' }}>
        {hero.variant}
      </p>
      <p className="hero-in mt-1 max-w-xl text-muted" style={{ animationDelay: '300ms' }}>
        {hero.tagline}
      </p>
      {hero.punchline && (
        <p
          className="hero-in mt-4 max-w-md border-l-2 border-accent pl-4 text-sm leading-relaxed text-accent-soft"
          style={{ animationDelay: '360ms' }}
          aria-live="polite"
        >
          {hero.punchline}
        </p>
      )}
      {extra}
    </>
  );
}

function Act({ progress, at: [from, to], title, children }) {
  // Le dernier temps reste affiché jusqu'au bout de la scène. Les bornes 0 et 1
  // sont explicites : le navigateur anime ces valeurs sur sa propre ligne de temps.
  const last = to > 0.96;
  const opacity = useTransform(
    progress,
    last
      ? [0, from - 0.03, from + 0.02, 1]
      : [0, from - 0.03, from + 0.02, to - 0.02, to + 0.03, 1],
    last ? [0, 0, 1, 1] : [0, 0, 1, 1, 0, 0],
  );
  const y = useTransform(progress, [0, from - 0.03, from + 0.02, 1], [28, 28, 0, 0]);
  return (
    <motion.div
      style={{ opacity, y }}
      className="pointer-events-none absolute bottom-[9vh] left-6 max-w-md sm:left-10 lg:left-16"
    >
      <p className="font-display text-3xl text-white uppercase sm:text-4xl">{title}</p>
      <p className="mt-3 max-w-sm leading-relaxed text-pretty text-slate-300">{children}</p>
    </motion.div>
  );
}

function Rail({ progress }) {
  return (
    <div className="absolute bottom-0 left-0 h-[3px] w-full bg-white/10" aria-hidden="true">
      <motion.div className="h-full origin-left bg-accent" style={{ scaleX: progress }} />
    </div>
  );
}

function Posters({ page, label }) {
  const open = page.poster.replace('.webp', '_eclate.webp');
  return (
    <div
      className="hero-floor absolute inset-0 flex overflow-hidden items-center justify-center"
      role="img"
      aria-label={label}
    >
      <img
        src={page.poster}
        alt=""
        className="absolute top-[12%] w-[118%] max-w-none sm:w-[70%]"
        style={{
          opacity: 'calc(1 - (var(--p, 0) - 0.25) * 8)',
          transform: 'scale(calc(1 + var(--p, 0) * 0.25))',
        }}
      />
      <img
        src={open}
        alt=""
        loading="lazy"
        className="absolute top-[12%] w-[118%] max-w-none sm:w-[70%]"
        style={{
          opacity: 'calc((var(--p, 0) - 0.25) * 8)',
          transform: 'scale(calc(0.92 + var(--p, 0) * 0.14))',
        }}
      />
    </div>
  );
}

// Tête de page d'une pièce : on la voit entière, elle s'ouvre au défilement,
// puis se referme. `Stage` est la scène 3D (chargée à la demande) ; sur mobile
// ou sans WebGL, les images rendues dans Blender prennent le relais.
export default function PartHero({ page, hero, acts, Stage, stageProps, extra, screens = 4.2 }) {
  const { mode, still } = useMode3D();
  const section = useRef(null);
  const pinned = useRef(null);
  const { scrollYProgress: progress } = useScroll({
    target: section,
    offset: ['start start', 'end end'],
  });
  useMotionValueEvent(progress, 'change', (p) => pinned.current?.style.setProperty('--p', p));

  const titleOpacity = useTransform(progress, [0, 0.05, 0.11, 1], [1, 1, 0, 0]);
  const titleY = useTransform(progress, [0, 0.11, 1], [0, -60, -60]);
  const titleVisibility = useTransform(progress, (p) => (p > 0.11 ? 'hidden' : 'visible'));
  const label = `${page.model}, vue éclatée`;

  if (still) {
    return (
      <header className="mx-auto max-w-6xl px-6 pt-10">
        <Title page={page} hero={hero} extra={extra} />
        <img src={page.poster} alt={page.model} className="mx-auto mt-8 w-full max-w-3xl" />
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {acts.map(({ title, text }) => (
            <div key={title}>
              <p className="font-display text-2xl text-white uppercase">{title}</p>
              <p className="mt-2 leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>
      </header>
    );
  }

  return (
    <header ref={section} style={{ height: `${screens * 100}vh` }} className="relative">
      <div ref={pinned} className="sticky top-0 h-screen overflow-hidden">
        {mode === 'poster' ? (
          <Posters page={page} label={label} />
        ) : (
          <Suspense
            fallback={
              <div className="hero-floor absolute inset-0 flex overflow-hidden items-center justify-center">
                <img src={page.poster} alt="" className="w-[60%] max-w-3xl opacity-40 blur-[2px]" />
              </div>
            }
          >
            <Stage page={page} progress={progress} {...stageProps} />
          </Suspense>
        )}
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(75%_75%_at_0%_100%,rgb(0_0_0/0.82),transparent_70%)]"
          aria-hidden="true"
        />
        <motion.div
          style={{ opacity: titleOpacity, y: titleY, visibility: titleVisibility }}
          className="pointer-events-none absolute inset-x-6 bottom-[7vh] sm:inset-x-10 lg:inset-x-16 [&_a]:pointer-events-auto [&_button]:pointer-events-auto"
        >
          <Title page={page} hero={hero} extra={extra} />
        </motion.div>
        {acts.map(({ title, text, at }) => (
          <Act key={title} progress={progress} at={at} title={title}>
            {text}
          </Act>
        ))}
        <Rail progress={progress} />
      </div>
    </header>
  );
}
