import { lazy } from 'react';
import PartHero from '@/shared/layout/PartHero.jsx';
import SectionHeading from '@/shared/ui/SectionHeading.jsx';
import { HARDWARE, byId } from '@/shared/siteMap.js';
import { ACTS } from '@/features/hardware/data/acts.js';
import SpecCard from '@/shared/ui/SpecCard.jsx';
import MoboAssembly from '@/features/hardware/components/MoboAssembly.jsx';
import TermTip from '@/shared/ui/TermTip.jsx';
import Reveal from '@/shared/ui/Reveal.jsx';
import WhyThisPart from '@/shared/ui/WhyThisPart.jsx';
import SectionNav from '@/shared/layout/SectionNav.jsx';
import PageNav from '@/shared/layout/PageNav.jsx';
import { moboHero, moboSpecs } from '@/features/hardware/data/mobo.js';

const MoboStage = lazy(() => import('@/features/hardware/scenes/MoboStage.jsx'));
const PAGE = byId(HARDWARE, 'mobo');

const SECTIONS = [
  { id: 'assembly', label: 'Assemblage du PC' },
  { id: 'specs', label: 'Caractéristiques' },
];

export default function MoboPage() {
  return (
    <div className="relative">
      <SectionNav sections={SECTIONS} />
      <PartHero page={PAGE} hero={moboHero} acts={ACTS.mobo} Stage={MoboStage} />
      <div className="relative mx-auto max-w-6xl px-6 py-12">
        {/* ── Signature : l'assemblage ── */}
        <section id="assembly" className="mt-28 scroll-mt-24" aria-labelledby="mobo-assembly-title">
          <Reveal>
            <SectionHeading id="mobo-assembly-title" title="Tout se branche sur elle" />
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">
              Vue du dessus : la carte mère nue, ses <TermTip term="socket">emplacements</TermTip>{' '}
              qui attendent.
              <br />
              Assemble le PC et regarde chaque pièce trouver sa place, puis discuter avec les
              autres.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="border-t border-line pt-8">
              <MoboAssembly />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="mt-10 max-w-3xl text-lg leading-relaxed">
              <p className="font-display text-xl text-white">En clair</p>
              <div className="mt-2 space-y-2 text-muted">
                <p>
                  La carte mère ne calcule rien elle-même : c&apos;est l&apos;autoroute et le
                  standard téléphonique du PC. Le <TermTip term="chipset">chipset</TermTip> dirige
                  le trafic, les pistes de cuivre transportent données et courant.
                </p>
                <p>
                  Son choix décide de tout le reste : quel processeur (socket), quelle mémoire,
                  combien de SSD, et quelles évolutions possibles dans 5 ans.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── Specs ── */}
        <section id="specs" className="mt-28 scroll-mt-24" aria-labelledby="mobo-specs-title">
          <Reveal>
            <SectionHeading id="mobo-specs-title" title="Caractéristiques" />
          </Reveal>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {moboSpecs.map((spec, index) => (
              <Reveal key={spec.label} delay={(index % 3) * 100} className="h-full">
                <SpecCard {...spec} />
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal className="mt-10">
          <WhyThisPart>
            Là, je ne me suis pas pris la tête : j&apos;ai cherché quelque chose de joli,
            performant, rapide, avec les bonnes prises adaptées à mon setup.
          </WhyThisPart>
        </Reveal>
      </div>
      <PageNav items={HARDWARE} current="mobo" hub="/composants" hubTitle="Tous les composants" />
    </div>
  );
}
