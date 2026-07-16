import { Suspense, lazy, useState } from 'react';
import { Link } from 'react-router-dom';
import { useIsMobile } from '../../hooks/useIsMobile.js';
import SpecCard from '../../components/SpecCard.jsx';
import LoadRace from '../../components/LoadRace.jsx';
import CapacityConverter from '../../components/CapacityConverter.jsx';
import SsdVsHdd from '../../components/SsdVsHdd.jsx';
import TermTip from '../../components/TermTip.jsx';
import Reveal from '../../components/Reveal.jsx';
import WhyThisPart from '../../components/WhyThisPart.jsx';
import HeroTags from '../../components/HeroTags.jsx';
import SectionNav from '../../components/SectionNav.jsx';
import PageNav from '../../components/PageNav.jsx';
import { useMouseParallax } from '../../hooks/useMouseParallax.js';
import { storageHero, storageSpecs, storageDevices } from '../../data/storage.js';

const StorageModel3D = lazy(() => import('../../components/StorageModel3D.jsx'));

const SECTIONS = [
  { id: 'race', label: 'Course de chargement' },
  { id: 'duel', label: 'SSD vs HDD' },
  { id: 'capacity', label: 'Que faire de 12 To ?' },
  { id: 'specs', label: 'Caractéristiques' },
];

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

// Fallback mobile : SSD stylisé (barrette M.2) en CSS.
function MobileHeroVisual() {
  return (
    <div
      className="relative flex h-56 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]"
      role="img"
      aria-label="Illustration stylisée d'un SSD M.2"
    >
      <div className="flex h-12 w-64 items-center gap-2 rounded-md border border-slate-700 bg-[#0c1512] px-3 shadow-[0_0_30px_rgba(255,0,128,0.2)]">
        <span className="h-6 w-10 rounded-sm bg-slate-800" />
        <span className="h-6 w-14 rounded-sm bg-slate-700" />
        <span className="h-6 w-10 rounded-sm bg-slate-800" />
        <span className="ml-auto h-8 w-3 rounded-sm bg-amber-600/70" />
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

export default function StoragePage() {
  const isMobile = useIsMobile();
  useMouseParallax();
  const [deviceId, setDeviceId] = useState('ssd');
  const device = storageDevices.find((d) => d.id === deviceId);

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
            / Stockage
          </p>
          <h1
            className="theme-accent-text font-display hero-in mt-4 text-5xl font-black uppercase drop-shadow-[0_0_30px_rgba(255,0,128,0.35)] sm:text-6xl"
            style={{ animationDelay: '100ms' }}
          >
            {storageHero.name}
          </h1>
          <div className="hero-in" style={{ animationDelay: '150ms' }}>
            <HeroTags
              acronym={storageHero.acronym}
              term={storageHero.term}
              price={storageHero.price}
            />
          </div>
          <p
            className="hero-in mt-3 text-xl font-bold text-white"
            style={{ animationDelay: '200ms' }}
          >
            {storageHero.variant}
          </p>
          <p
            className="hero-in mt-2 text-lg"
            style={{ color: 'var(--theme-text-muted)', animationDelay: '300ms' }}
          >
            {storageHero.tagline}
          </p>
          <p
            className="hero-in mx-auto mt-5 max-w-xl rounded-full border border-teal-400/25 bg-teal-400/5 px-5 py-2.5 text-sm leading-relaxed text-teal-200"
            style={{ animationDelay: '380ms' }}
            aria-live="polite"
          >
            {device.punchline}
          </p>

          {/* Bascule SSD / HDD */}
          <div
            className="hero-in mt-6 inline-flex gap-1 rounded-full border border-white/15 bg-white/5 p-1"
            role="group"
            aria-label="Choisir l'appareil affiché"
            style={{ animationDelay: '400ms' }}
          >
            {storageDevices.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => setDeviceId(id)}
                aria-pressed={id === deviceId}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-bold transition-colors duration-200 ${
                  id === deviceId
                    ? 'bg-gradient-to-r from-pink-600 to-violet-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div
            className="hero-in relative mt-6 h-[22rem] sm:h-[27rem]"
            style={{ animationDelay: '450ms' }}
          >
            <div
              className="absolute inset-x-[15%] top-1/2 h-1/2 -translate-y-1/2 rounded-full bg-pink-500/15 blur-3xl"
              aria-hidden="true"
            />
            {isMobile ? (
              <MobileHeroVisual />
            ) : (
              <Suspense fallback={<HeroFallback />}>
                <StorageModel3D device={device} />
              </Suspense>
            )}
          </div>
          {!isMobile && (
            <p className="mt-2 text-center text-xs" style={{ color: 'var(--theme-text-muted)' }}>
              {device.caption} — glisser pour tourner
            </p>
          )}
        </header>

        {/* ── Course de chargement ── */}
        <section id="race" className="mt-20 scroll-mt-24" aria-labelledby="st-race-title">
          <Reveal>
            <SectionHeading id="st-race-title" kicker="01 · Démo" title="La course de chargement" />
            <p
              className="mt-3 max-w-2xl leading-relaxed"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              Le même gros jeu se lance sur trois supports : notre{' '}
              <TermTip term="nvme">SSD NVMe</TermTip>, un SSD SATA classique, et notre{' '}
              <TermTip term="hdd">disque dur</TermTip>.
              <br />
              Lance la course — les durées sont à l&apos;échelle des temps réels.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              <LoadRace />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="rounded-xl border border-teal-400/20 bg-teal-400/5 p-4 text-sm leading-relaxed sm:p-5">
              <p className="font-bold text-teal-300">En clair</p>
              <div className="mt-2 space-y-2" style={{ color: 'var(--theme-text-muted)' }}>
                <p>
                  Le SSD lit les données instantanément sur ses puces ; le disque dur doit attendre
                  que le bon endroit du plateau passe sous la tête de lecture — physiquement, comme
                  chercher un morceau sur un vinyle.
                </p>
                <p>
                  D&apos;où la règle : les jeux et Windows vivent sur le SSD, le disque dur sert de
                  grenier pour tout ce qu&apos;on n&apos;ouvre pas tous les jours.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── Duel SSD vs HDD ── */}
        <section id="duel" className="mt-20 scroll-mt-24" aria-labelledby="st-duel-title">
          <Reveal>
            <SectionHeading id="st-duel-title" kicker="02 · Le duel" title="SSD vs HDD" />
            <p
              className="mt-3 max-w-2xl leading-relaxed"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              Pourquoi avoir les deux, si le SSD est tellement plus rapide ?
              <br />
              Parce qu&apos;ils ne jouent pas au même poste — critère par critère.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              <SsdVsHdd />
            </div>
          </Reveal>
        </section>

        {/* ── Convertisseur 12 To ── */}
        <section id="capacity" className="mt-20 scroll-mt-24" aria-labelledby="st-cap-title">
          <Reveal>
            <SectionHeading id="st-cap-title" kicker="03 · Capacité" title="Que faire de 12 To ?" />
            <p
              className="mt-3 max-w-2xl leading-relaxed"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              12 000 Go au total, mais concrètement ?
              <br />
              Convertis la capacité en choses de la vraie vie.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              <CapacityConverter />
            </div>
          </Reveal>
        </section>

        {/* ── Specs ── */}
        <section id="specs" className="mt-20 scroll-mt-24" aria-labelledby="st-specs-title">
          <Reveal>
            <SectionHeading
              id="st-specs-title"
              kicker="04 · Fiche technique"
              title="Caractéristiques"
            />
          </Reveal>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {storageSpecs.map((spec, index) => (
              <Reveal key={spec.label} delay={(index % 3) * 100} className="h-full">
                <SpecCard {...spec} />
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal className="mt-10">
          <WhyThisPart>
            Je veux pouvoir tout stocker — même des animés qui ont duré 20 ans de diffusion.
            D&apos;où le HDD de 8 To. Et deux SSD de 2 To chacun pour les logiciels et les jeux : je
            suis large.
          </WhyThisPart>
        </Reveal>

        {/* ── Navigation entre composants ── */}
        <PageNav current="stockage" />
      </div>
    </div>
  );
}
