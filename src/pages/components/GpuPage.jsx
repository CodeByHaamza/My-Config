import { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { useIsMobile } from '../../hooks/useIsMobile.js';
import SpecCard from '../../components/SpecCard.jsx';
import FpsChart from '../../components/FpsChart.jsx';
import RtxCompareSlider from '../../components/RtxCompareSlider.jsx';
import FpsVideos from '../../components/FpsVideos.jsx';
import TermTip from '../../components/TermTip.jsx';
import Reveal from '../../components/Reveal.jsx';
import WhyThisPart from '../../components/WhyThisPart.jsx';
import HeroTags from '../../components/HeroTags.jsx';
import SectionNav from '../../components/SectionNav.jsx';
import PageNav from '../../components/PageNav.jsx';
import { useMouseParallax } from '../../hooks/useMouseParallax.js';
import { gpuHero, gpuSpecs } from '../../data/gpu.js';

const SECTIONS = [
  { id: 'specs', label: 'Caractéristiques' },
  { id: 'rtx', label: 'Ray tracing' },
  { id: 'fps', label: 'FPS en jeu' },
];

// La scène 3D (three.js) n'est chargée que sur desktop, et en lazy pour ne pas
// alourdir le bundle initial des autres pages.
const GpuModel3D = lazy(() => import('../../components/GpuModel3D.jsx'));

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
      aria-label="Illustration stylisée de la carte graphique GeForce RTX 5080 avec ses trois anneaux RGB"
    >
      <div className="flex h-24 w-64 items-center justify-around rounded-lg border border-slate-700 bg-[#171a21] shadow-[0_0_40px_rgba(255,0,128,0.25)]">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-14 w-14 rounded-full border-4 border-pink-500 shadow-[0_0_16px_rgba(255,0,128,0.7)]"
          />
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

export default function GpuPage() {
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
            / Carte graphique
          </p>
          <h1
            className="theme-accent-text font-display hero-in mt-4 text-5xl font-black uppercase drop-shadow-[0_0_30px_rgba(255,0,128,0.35)] sm:text-6xl"
            style={{ animationDelay: '100ms' }}
          >
            {gpuHero.name}
          </h1>
          <div className="hero-in" style={{ animationDelay: '150ms' }}>
            <HeroTags acronym={gpuHero.acronym} term={gpuHero.term} price={gpuHero.price} />
          </div>
          <p
            className="hero-in mt-3 text-xl font-bold text-white"
            style={{ animationDelay: '200ms' }}
          >
            {gpuHero.variant}
          </p>
          <p
            className="hero-in mt-2 text-lg"
            style={{ color: 'var(--theme-text-muted)', animationDelay: '300ms' }}
          >
            {gpuHero.tagline}
          </p>
          <p
            className="hero-in mx-auto mt-5 max-w-xl rounded-full border border-teal-400/25 bg-teal-400/5 px-5 py-2.5 text-sm leading-relaxed text-teal-200"
            style={{ animationDelay: '380ms' }}
          >
            {gpuHero.punchline}
          </p>

          <div
            className="hero-in relative mt-8 h-[26rem] sm:h-[34rem]"
            style={{ animationDelay: '400ms' }}
          >
            <div
              className="absolute inset-x-[12%] top-1/2 h-3/5 -translate-y-1/2 rounded-full bg-pink-500/15 blur-3xl"
              aria-hidden="true"
            />
            {isMobile ? (
              <MobileHeroVisual />
            ) : (
              <Suspense fallback={<HeroFallback />}>
                <GpuModel3D />
              </Suspense>
            )}
          </div>
          {!isMobile && (
            <p className="mt-2 text-center text-xs" style={{ color: 'var(--theme-text-muted)' }}>
              Modèle 3D : GeForce RTX 3090, même famille (pas de 5080 publiée sur Sketchfab) —
              glisser pour faire tourner la carte
            </p>
          )}
        </header>

        {/* ── Specs ── */}
        <section id="specs" className="mt-20 scroll-mt-24" aria-labelledby="gpu-specs-title">
          <Reveal>
            <SectionHeading
              id="gpu-specs-title"
              kicker="01 · Fiche technique"
              title="Caractéristiques"
            />
          </Reveal>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gpuSpecs.map((spec, index) => (
              <Reveal key={spec.label} delay={(index % 3) * 100} className="h-full">
                <SpecCard {...spec} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── Comparateur RTX ── */}
        <section id="rtx" className="mt-20 scroll-mt-24" aria-labelledby="gpu-rtx-title">
          <Reveal>
            <SectionHeading
              id="gpu-rtx-title"
              kicker="02 · Démo"
              title="Ray tracing : RTX ON / OFF"
            />
            <p
              className="mt-3 max-w-2xl leading-relaxed"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              Reflets, halos néon et éclairage réaliste : le{' '}
              <TermTip term="rayTracing">ray tracing</TermTip> transforme la scène.
              <br />
              Choisis un jeu —{' '}
              <strong className="text-slate-200">captures officielles NVIDIA</strong> — et compare
              les deux rendus avec la poignée.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              <RtxCompareSlider />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="rounded-xl border border-teal-400/20 bg-teal-400/5 p-4 text-sm leading-relaxed sm:p-5">
              <p className="font-bold text-teal-300">En clair</p>
              <div className="mt-2 space-y-2" style={{ color: 'var(--theme-text-muted)' }}>
                <p>
                  Sans ray tracing, les reflets et les ombres sont des astuces pré-calculées :
                  convaincant, mais approximatif.
                </p>
                <p>
                  Avec, la carte simule le vrai trajet de la lumière — les néons se reflètent
                  réellement dans les flaques, le soleil traverse vraiment la poussière.
                </p>
                <p>
                  C&apos;est le jour et la nuit… et ça coûte cher en{' '}
                  <TermTip term="fps">FPS</TermTip> — d&apos;où la section suivante.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── Benchmarks ── */}
        <section id="fps" className="mt-20 scroll-mt-24" aria-labelledby="gpu-fps-title">
          <Reveal>
            <SectionHeading id="gpu-fps-title" kicker="03 · Performances" title="FPS en jeu" />
            <p
              className="mt-3 max-w-2xl leading-relaxed"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              Combien d&apos;images par seconde (<TermTip term="fps">FPS</TermTip>) selon la{' '}
              <TermTip term="resolution">résolution</TermTip> ?
              <br />
              Et surtout : ce que le <TermTip term="dlss">DLSS 4.5</TermTip> change, notamment en
              4K.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              <FpsChart />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="rounded-xl border border-teal-400/20 bg-teal-400/5 p-4 text-sm leading-relaxed sm:p-5">
              <p className="font-bold text-teal-300">En clair</p>
              <div className="mt-2 space-y-2" style={{ color: 'var(--theme-text-muted)' }}>
                <p>
                  Dans Cyberpunk en 4K avec tout à fond, la carte ne sort « que » 33 images par
                  seconde en calcul brut — jouable, mais pas fluide.
                </p>
                <p>
                  Le DLSS fait le reste : son IA reconstruit et génère des images (
                  <TermTip term="frameGeneration">Multi Frame Generation</TermTip>) pour atteindre
                  88 FPS, sans différence visible à l&apos;œil nu.
                </p>
                <p>
                  C&apos;est ça, la magie des <TermTip term="tensorCores">Tensor Cores</TermTip>.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-10">
            <h3 className="font-display text-xl font-bold text-white uppercase">
              La fluidité, en vidéo
            </h3>
            <p
              className="mt-2 max-w-2xl leading-relaxed"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              Des chiffres c&apos;est bien, le voir c&apos;est mieux.
              <br />
              Choisis un jeu et regarde la différence entre 30, 60 et 100+ FPS.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-5">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              <FpsVideos />
            </div>
          </Reveal>
        </section>

        <Reveal className="mt-10">
          <WhyThisPart>
            Pour le GPU, c&apos;est simple : je voulais quelque chose d&apos;énorme —
            l&apos;équivalent d&apos;un tank dans ma machine. Très puissant, très lourd, même
            s&apos;il coûte très cher (je me suis pris la crise des composants en pleine face). Mon
            point de focus : le ray tracing. Et en plus, elle est très jolie.
          </WhyThisPart>
        </Reveal>

        {/* ── Navigation entre composants ── */}
        <PageNav current="gpu" />
      </div>
    </div>
  );
}
