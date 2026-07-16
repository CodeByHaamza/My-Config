import { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { useIsMobile } from '../../hooks/useIsMobile.js';
import SpecCard from '../../components/SpecCard.jsx';
import RgbCustomizer from '../../components/RgbCustomizer.jsx';
import MemoryFillGauge from '../../components/MemoryFillGauge.jsx';
import RamSpeedCompare from '../../components/RamSpeedCompare.jsx';
import TermTip from '../../components/TermTip.jsx';
import Reveal from '../../components/Reveal.jsx';
import WhyThisPart from '../../components/WhyThisPart.jsx';
import HeroTags from '../../components/HeroTags.jsx';
import SectionNav from '../../components/SectionNav.jsx';
import PageNav from '../../components/PageNav.jsx';
import { useMouseParallax } from '../../hooks/useMouseParallax.js';
import { ramHero, ramSpecs } from '../../data/ram.js';

const SECTIONS = [
  { id: 'rgb', label: 'Personnalise le RGB' },
  { id: 'fill', label: 'Capacité 32 Go' },
  { id: 'speed', label: 'Vitesse' },
  { id: 'specs', label: 'Caractéristiques' },
];

// La scène 3D (three.js) n'est chargée que sur desktop, et en lazy. Le hero
// affiche le modèle réel Trident Z (RamModel3D) ; le customiseur RGB plus bas
// utilise les barrettes stylisées maison recolorables (dans RgbCustomizer).
const RamModel3D = lazy(() => import('../../components/RamModel3D.jsx'));

function HeroFallback() {
  return (
    <div
      className="flex h-full w-full items-center justify-center rounded-xl border border-white/10 bg-white/[0.02]"
      aria-hidden="true"
    >
      <p className="text-sm text-slate-400">Chargement du modèle 3D…</p>
    </div>
  );
}

// Fallback mobile : barrettes RGB stylisées en CSS, aucun chargement three.js.
function MobileHeroVisual() {
  return (
    <div
      className="relative flex h-56 items-center justify-center gap-3 overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]"
      role="img"
      aria-label="Deux barrettes de mémoire DDR5 RGB stylisées"
    >
      {[0, 1].map((s) => (
        <div
          key={s}
          className="flex h-40 w-10 flex-col items-center justify-start rounded-md border border-slate-700 bg-[#171a21] p-1"
        >
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }, (_, i) => (
              <span
                key={i}
                className="h-2 w-1.5 rounded-full"
                style={{
                  background: `hsl(${(i / 5) * 360}, 90%, 55%)`,
                  boxShadow: `0 0 6px hsl(${(i / 5) * 360}, 90%, 55%)`,
                }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function SectionHeading({ id, kicker, title }) {
  return (
    <header>
      <p className="text-xs font-bold tracking-[0.25em] text-pink-400 uppercase">{kicker}</p>
      <h2 id={id} className="font-display mt-2 text-2xl font-bold text-white uppercase sm:text-3xl">
        {title}
      </h2>
    </header>
  );
}

export default function RamPage() {
  const isMobile = useIsMobile();
  useMouseParallax();

  return (
    <div className="relative overflow-hidden">
      <div
        className="glow-orb parallax-orb glow-orb-pink -top-20 right-[10%] h-96 w-96"
        aria-hidden="true"
      />
      <div
        className="glow-orb parallax-orb-strong glow-orb-violet top-[30rem] -left-32 h-80 w-80"
        aria-hidden="true"
      />

      <SectionNav sections={SECTIONS} />

      <div className="relative mx-auto max-w-5xl px-6 py-12">
        {/* ── Hero ── */}
        <header className="text-center">
          <p
            className="hero-in text-sm"
            style={{ color: 'var(--theme-text-muted)', animationDelay: '0ms' }}
          >
            <Link to="/composants" className="hover:underline">
              Composants
            </Link>{' '}
            / Mémoire
          </p>
          <h1
            className="theme-accent-text font-display hero-in mt-4 text-5xl font-black uppercase drop-shadow-[0_0_30px_rgba(255,0,128,0.35)] sm:text-6xl"
            style={{ animationDelay: '100ms' }}
          >
            {ramHero.name}
          </h1>
          <div className="hero-in" style={{ animationDelay: '150ms' }}>
            <HeroTags acronym={ramHero.acronym} term={ramHero.term} price={ramHero.price} />
          </div>
          <p
            className="hero-in mt-3 text-xl font-bold text-white"
            style={{ animationDelay: '200ms' }}
          >
            {ramHero.variant}
          </p>
          <p
            className="hero-in mt-2 text-lg"
            style={{ color: 'var(--theme-text-muted)', animationDelay: '300ms' }}
          >
            {ramHero.tagline}
          </p>
          <p
            className="hero-in mx-auto mt-5 max-w-xl rounded-full border border-teal-400/25 bg-teal-400/5 px-5 py-2.5 text-sm leading-relaxed text-teal-200"
            style={{ animationDelay: '380ms' }}
          >
            {ramHero.punchline}
          </p>

          <div
            className="hero-in relative mt-8 h-[22rem] sm:h-[26rem]"
            style={{ animationDelay: '400ms' }}
          >
            <div
              className="absolute inset-x-[18%] top-1/2 h-1/2 -translate-y-1/2 rounded-full bg-violet-500/15 blur-3xl"
              aria-hidden="true"
            />
            {isMobile ? (
              <MobileHeroVisual />
            ) : (
              <Suspense fallback={<HeroFallback />}>
                <RamModel3D />
              </Suspense>
            )}
          </div>
          {!isMobile && (
            <p className="mt-2 text-center text-xs" style={{ color: 'var(--theme-text-muted)' }}>
              Modèle G.Skill Trident Z RGB — glisser pour tourner, RGB personnalisable plus bas
            </p>
          )}
        </header>

        {/* ── Signature : customiseur RGB ── */}
        <section id="rgb" className="mt-20 scroll-mt-24" aria-labelledby="ram-rgb-title">
          <Reveal>
            <SectionHeading
              id="ram-rgb-title"
              kicker="01 · À toi de jouer"
              title="Personnalise le RGB"
            />
            <p
              className="mt-3 max-w-2xl leading-relaxed"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              Le bandeau lumineux est entièrement personnalisable.
              <br />
              Choisis un effet et une couleur — les barrettes réagissent en direct.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              <RgbCustomizer />
            </div>
          </Reveal>
        </section>

        {/* ── Jauge : que tient-on dans 32 Go ? ── */}
        <section id="fill" className="mt-20 scroll-mt-24" aria-labelledby="ram-fill-title">
          <Reveal>
            <SectionHeading
              id="ram-fill-title"
              kicker="02 · Capacité"
              title="Que tient-on dans 32 Go ?"
            />
            <p
              className="mt-3 max-w-2xl leading-relaxed"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              La <TermTip term="capaciteRam">mémoire vive</TermTip> garde ouvert tout ce que tu
              utilises en ce moment.
              <br />
              Active des applis et regarde combien il reste sur les 32 Go.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              <MemoryFillGauge />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="rounded-xl border border-teal-400/20 bg-teal-400/5 p-4 text-sm leading-relaxed sm:p-5">
              <p className="font-bold text-teal-300">En clair</p>
              <div className="mt-2 space-y-2" style={{ color: 'var(--theme-text-muted)' }}>
                <p>
                  8 ou 16 Go suffisent pour bureautique et petits jeux. 32 Go, c&apos;est la marge
                  confortable : jouer, streamer et garder plein d&apos;onglets ouverts sans jamais
                  ramer.
                </p>
                <p>
                  Quand la mémoire est pleine, le PC déborde sur le disque (bien plus lent) — et
                  tout saccade. Avoir de la marge, c&apos;est ça le confort.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── Vitesse : bande passante ── */}
        <section id="speed" className="mt-20 scroll-mt-24" aria-labelledby="ram-speed-title">
          <Reveal>
            <SectionHeading
              id="ram-speed-title"
              kicker="03 · Vitesse"
              title="6000 MHz, ça change quoi ?"
            />
            <p
              className="mt-3 max-w-2xl leading-relaxed"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              La <TermTip term="frequenceRam">fréquence</TermTip> détermine la{' '}
              <TermTip term="bandePassante">bande passante</TermTip> — combien de données passent
              par seconde.
              <br />
              Comparons notre kit à une DDR5 de base et à l&apos;ancienne DDR4.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              <RamSpeedCompare />
            </div>
          </Reveal>
        </section>

        {/* ── Specs ── */}
        <section id="specs" className="mt-20 scroll-mt-24" aria-labelledby="ram-specs-title">
          <Reveal>
            <SectionHeading
              id="ram-specs-title"
              kicker="04 · Fiche technique"
              title="Caractéristiques"
            />
          </Reveal>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ramSpecs.map((spec, index) => (
              <Reveal key={spec.label} delay={(index % 3) * 100} className="h-full">
                <SpecCard {...spec} />
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal className="mt-10">
          <WhyThisPart>
            À la base, c&apos;était censé être deux barrettes de 32 Go. Mais l&apos;IA est passée
            par là — la demande a explosé et le prix de la RAM avec. Résultat : je suis parti sur 2
            × 16 Go.
          </WhyThisPart>
        </Reveal>

        {/* ── Navigation entre composants ── */}
        <PageNav current="ram" />
      </div>
    </div>
  );
}
