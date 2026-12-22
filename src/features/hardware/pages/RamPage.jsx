import { lazy } from 'react';
import PartHero from '@/shared/layout/PartHero.jsx';
import SectionHeading from '@/shared/ui/SectionHeading.jsx';
import { HARDWARE, byId } from '@/shared/siteMap.js';
import { ACTS } from '@/features/hardware/data/acts.js';
import SpecCard from '@/shared/ui/SpecCard.jsx';
import RgbCustomizer from '@/features/hardware/components/RgbCustomizer.jsx';
import MemoryFillGauge from '@/features/hardware/components/MemoryFillGauge.jsx';
import RamSpeedCompare from '@/features/hardware/components/RamSpeedCompare.jsx';
import TermTip from '@/shared/ui/TermTip.jsx';
import Reveal from '@/shared/ui/Reveal.jsx';
import WhyThisPart from '@/shared/ui/WhyThisPart.jsx';
import SectionNav from '@/shared/layout/SectionNav.jsx';
import PageNav from '@/shared/layout/PageNav.jsx';
import { ramHero, ramSpecs } from '@/features/hardware/data/ram.js';

const SECTIONS = [
  { id: 'rgb', label: 'Personnalise le RGB' },
  { id: 'fill', label: 'Capacité 32 Go' },
  { id: 'speed', label: 'Vitesse' },
  { id: 'specs', label: 'Caractéristiques' },
];

const RamStage = lazy(() => import('@/features/hardware/scenes/RamStage.jsx'));
const PAGE = byId(HARDWARE, 'ram');

export default function RamPage() {
  return (
    <div className="relative">
      <SectionNav sections={SECTIONS} />
      <PartHero page={PAGE} hero={ramHero} acts={ACTS.ram} Stage={RamStage} />
      <div className="relative mx-auto max-w-6xl px-6 py-12">
        {/* ── Signature : customiseur RGB ── */}
        <section id="rgb" className="mt-28 scroll-mt-24" aria-labelledby="ram-rgb-title">
          <Reveal>
            <SectionHeading id="ram-rgb-title" title="Personnalise le RGB" />
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">
              Le bandeau lumineux est entièrement personnalisable.
              <br />
              Choisis un effet et une couleur, les barrettes réagissent en direct.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="border-t border-line pt-8">
              <RgbCustomizer />
            </div>
          </Reveal>
        </section>

        {/* ── Jauge : que tient-on dans 32 Go ? ── */}
        <section id="fill" className="mt-28 scroll-mt-24" aria-labelledby="ram-fill-title">
          <Reveal>
            <SectionHeading id="ram-fill-title" title="Que tient-on dans 32 Go ?" />
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">
              La <TermTip term="capaciteRam">mémoire vive</TermTip> garde ouvert tout ce que tu
              utilises en ce moment.
              <br />
              Active des applis et regarde combien il reste sur les 32 Go.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="border-t border-line pt-8">
              <MemoryFillGauge />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="mt-10 max-w-3xl text-lg leading-relaxed">
              <p className="font-display text-xl text-white">En clair</p>
              <div className="mt-2 space-y-2 text-muted">
                <p>
                  8 ou 16 Go suffisent pour bureautique et petits jeux. 32 Go, c&apos;est la marge
                  confortable : jouer, streamer et garder plein d&apos;onglets ouverts sans jamais
                  ramer.
                </p>
                <p>
                  Quand la mémoire est pleine, le PC déborde sur le disque (bien plus lent), et tout
                  saccade. Avoir de la marge, c&apos;est ça le confort.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── Vitesse : bande passante ── */}
        <section id="speed" className="mt-28 scroll-mt-24" aria-labelledby="ram-speed-title">
          <Reveal>
            <SectionHeading id="ram-speed-title" title="6000 MHz, ça change quoi ?" />
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">
              La <TermTip term="frequenceRam">fréquence</TermTip> détermine la{' '}
              <TermTip term="bandePassante">bande passante</TermTip>, combien de données passent par
              seconde.
              <br />
              Comparons notre kit à une DDR5 de base et à l&apos;ancienne DDR4.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="border-t border-line pt-8">
              <RamSpeedCompare />
            </div>
          </Reveal>
        </section>

        {/* ── Specs ── */}
        <section id="specs" className="mt-28 scroll-mt-24" aria-labelledby="ram-specs-title">
          <Reveal>
            <SectionHeading id="ram-specs-title" title="Caractéristiques" />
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
            par là, la demande a explosé et le prix de la RAM avec. Résultat : je suis parti sur 2 ×
            16 Go.
          </WhyThisPart>
        </Reveal>
      </div>
      <PageNav items={HARDWARE} current="ram" hub="/composants" hubTitle="Tous les composants" />
    </div>
  );
}
