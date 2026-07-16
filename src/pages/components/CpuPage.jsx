import { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { useIsMobile } from '../../hooks/useIsMobile.js';
import SpecCard from '../../components/SpecCard.jsx';
import CpuCoresDemo from '../../components/CpuCoresDemo.jsx';
import RenderRace from '../../components/RenderRace.jsx';
import CpuBenchChart from '../../components/CpuBenchChart.jsx';
import CpuVCacheDiagram from '../../components/CpuVCacheDiagram.jsx';
import TermTip from '../../components/TermTip.jsx';
import Reveal from '../../components/Reveal.jsx';
import WhyThisPart from '../../components/WhyThisPart.jsx';
import HeroTags from '../../components/HeroTags.jsx';
import SectionNav from '../../components/SectionNav.jsx';
import PageNav from '../../components/PageNav.jsx';
import { useMouseParallax } from '../../hooks/useMouseParallax.js';
import { cpuHero, cpuSpecs } from '../../data/cpu.js';

const SECTIONS = [
  { id: 'cores', label: 'Les 16 cœurs' },
  { id: 'vcache', label: '3D V-Cache' },
  { id: 'race', label: '16 vs 1 cœur' },
  { id: 'bench', label: 'Comparatif' },
  { id: 'specs', label: 'Caractéristiques' },
];

// La scène 3D (three.js) n'est chargée que sur desktop, et en lazy.
const CpuModel3D = lazy(() => import('../../components/CpuModel3D.jsx'));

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

// Fallback mobile : visuel CSS léger, aucun chargement three.js.
function MobileHeroVisual() {
  return (
    <div
      className="relative flex h-56 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]"
      role="img"
      aria-label="Illustration stylisée du processeur AMD Ryzen 9 9950X3D"
    >
      <div className="grid grid-cols-4 gap-1.5 rounded-lg border border-slate-700 bg-[#171a21] p-4 shadow-[0_0_40px_rgba(255,0,128,0.25)]">
        {Array.from({ length: 16 }, (_, i) => (
          <span key={i} className="h-3 w-3 rounded-sm bg-pink-500/70" />
        ))}
      </div>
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

export default function CpuPage() {
  const isMobile = useIsMobile();
  useMouseParallax();

  return (
    <div className="relative overflow-hidden">
      <div
        className="glow-orb parallax-orb glow-orb-pink -top-20 right-[10%] h-96 w-96"
        aria-hidden="true"
      />
      <div
        className="glow-orb parallax-orb-strong glow-orb-cyan top-[30rem] -left-32 h-80 w-80"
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
            / Processeur
          </p>
          <h1
            className="theme-accent-text font-display hero-in mt-4 text-5xl font-black uppercase drop-shadow-[0_0_30px_rgba(255,0,128,0.35)] sm:text-6xl"
            style={{ animationDelay: '100ms' }}
          >
            {cpuHero.name}
          </h1>
          <div className="hero-in" style={{ animationDelay: '150ms' }}>
            <HeroTags acronym={cpuHero.acronym} term={cpuHero.term} price={cpuHero.price} />
          </div>
          <p
            className="hero-in mt-3 text-xl font-bold text-white"
            style={{ animationDelay: '200ms' }}
          >
            {cpuHero.variant}
          </p>
          <p
            className="hero-in mt-2 text-lg"
            style={{ color: 'var(--theme-text-muted)', animationDelay: '300ms' }}
          >
            {cpuHero.tagline}
          </p>
          <p
            className="hero-in mx-auto mt-5 max-w-xl rounded-full border border-teal-400/25 bg-teal-400/5 px-5 py-2.5 text-sm leading-relaxed text-teal-200"
            style={{ animationDelay: '380ms' }}
          >
            {cpuHero.punchline}
          </p>

          <div
            className="hero-in relative mt-8 h-[24rem] sm:h-[30rem]"
            style={{ animationDelay: '400ms' }}
          >
            <div
              className="absolute inset-x-[15%] top-1/2 h-1/2 -translate-y-1/2 rounded-full bg-pink-500/15 blur-3xl"
              aria-hidden="true"
            />
            {isMobile ? (
              <MobileHeroVisual />
            ) : (
              <Suspense fallback={<HeroFallback />}>
                <CpuModel3D />
              </Suspense>
            )}
          </div>
          {!isMobile && (
            <p className="mt-2 text-center text-xs" style={{ color: 'var(--theme-text-muted)' }}>
              Modèle 3D officiel du Ryzen 9 9950X3D — glisser pour le faire tourner
            </p>
          )}
        </header>

        {/* ── Démo : les 16 cœurs ── */}
        <section id="cores" className="mt-20 scroll-mt-24" aria-labelledby="cpu-cores-title">
          <Reveal>
            <SectionHeading
              id="cpu-cores-title"
              kicker="01 · Démo"
              title="Les 16 cœurs en direct"
            />
            <p
              className="mt-3 max-w-2xl leading-relaxed"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              Chaque case est un <TermTip term="coeurs">cœur</TermTip> — un mini-cerveau qui
              travaille seul.
              <br />
              Choisis un scénario et regarde comment la charge se répartit sur les 16.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              <CpuCoresDemo />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="rounded-xl border border-teal-400/20 bg-teal-400/5 p-4 text-sm leading-relaxed sm:p-5">
              <p className="font-bold text-teal-300">En clair</p>
              <div className="mt-2 space-y-2" style={{ color: 'var(--theme-text-muted)' }}>
                <p>
                  Un jeu n&apos;a besoin que de quelques cœurs, mais très rapides — et surtout du{' '}
                  <TermTip term="cache3d">3D V-Cache</TermTip>, ce cache géant collé au processeur
                  qui accélère énormément les jeux.
                </p>
                <p>
                  Un export vidéo ou un rendu 3D, lui, occupe les 16 cœurs à fond : c&apos;est là
                  qu&apos;un gros processeur fait la différence, en divisant le temps de calcul.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── Signature : 3D V-Cache ── */}
        <section id="vcache" className="mt-20 scroll-mt-24" aria-labelledby="cpu-vcache-title">
          <Reveal>
            <SectionHeading
              id="cpu-vcache-title"
              kicker="02 · Signature"
              title="Le 3D V-Cache, en coupe"
            />
            <p
              className="mt-3 max-w-2xl leading-relaxed"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              La techno qui rend ce processeur si fort en jeu : une couche de{' '}
              <TermTip term="cache3d">cache</TermTip> empilée en plus, directement sur la puce.
              <br />
              Survole chaque couche pour comprendre l&apos;empilement.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              <CpuVCacheDiagram />
            </div>
          </Reveal>
        </section>

        {/* ── Course de rendu ── */}
        <section id="race" className="mt-20 scroll-mt-24" aria-labelledby="cpu-race-title">
          <Reveal>
            <SectionHeading
              id="cpu-race-title"
              kicker="03 · Puissance"
              title="16 cœurs vs 1 cœur"
            />
            <p
              className="mt-3 max-w-2xl leading-relaxed"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              La même image à « rendre », tuile par tuile.
              <br />
              Lance la course : les 16 cœurs peignent 16 tuiles à la fois, un seul cœur doit tout
              faire à la suite.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              <RenderRace />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="rounded-xl border border-teal-400/20 bg-teal-400/5 p-4 text-sm leading-relaxed sm:p-5">
              <p className="font-bold text-teal-300">En clair</p>
              <div className="mt-2 space-y-2" style={{ color: 'var(--theme-text-muted)' }}>
                <p>
                  C&apos;est tout l&apos;intérêt d&apos;avoir beaucoup de cœurs : un export vidéo,
                  un rendu 3D ou une compilation se découpent en morceaux traités en parallèle.
                </p>
                <p>
                  Un jeu, lui, ne sait pas s&apos;éclater sur 16 cœurs — c&apos;est pour ça que la
                  vitesse d&apos;un seul cœur et le 3D V-Cache comptent autant en gaming
                  qu&apos;avoir beaucoup de cœurs.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── Comparatif ── */}
        <section id="bench" className="mt-20 scroll-mt-24" aria-labelledby="cpu-bench-title">
          <Reveal>
            <SectionHeading id="cpu-bench-title" kicker="04 · Comparatif" title="Face aux autres" />
            <p
              className="mt-3 max-w-2xl leading-relaxed"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              Où se situe le 9950X3D parmi les meilleurs processeurs ?
              <br />
              La réponse dépend de ce qu&apos;on lui demande — change de test pour voir.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              <CpuBenchChart />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="rounded-xl border border-teal-400/20 bg-teal-400/5 p-4 text-sm leading-relaxed sm:p-5">
              <p className="font-bold text-teal-300">En clair</p>
              <p className="mt-2" style={{ color: 'var(--theme-text-muted)' }}>
                Le 9950X3D est le meilleur <strong>polyvalent</strong> : presque aussi bon en jeu
                que le champion du gaming, tout en écrasant tout le monde en création. C&apos;est le
                couteau suisse haut de gamme — parfait quand on joue <em>et</em> qu&apos;on crée.
              </p>
            </div>
          </Reveal>
        </section>

        {/* ── Specs ── */}
        <section id="specs" className="mt-20 scroll-mt-24" aria-labelledby="cpu-specs-title">
          <Reveal>
            <SectionHeading
              id="cpu-specs-title"
              kicker="05 · Fiche technique"
              title="Caractéristiques"
            />
          </Reveal>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cpuSpecs.map((spec, index) => (
              <Reveal key={spec.label} delay={(index % 3) * 100} className="h-full">
                <SpecCard {...spec} />
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal className="mt-10">
          <WhyThisPart>
            J&apos;ai toujours voulu un AMD : en étudiant leur dualité avec Intel, j&apos;ai vu les
            avancées d&apos;Intel ralentir alors que celles d&apos;AMD non. Et celui-là est le bon
            compromis : gaming, dev, et tâches lourdes — rendu vidéo, modélisation 3D.
          </WhyThisPart>
        </Reveal>

        {/* ── Navigation entre composants ── */}
        <PageNav current="cpu" />
      </div>
    </div>
  );
}
