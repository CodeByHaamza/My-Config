import { lazy } from 'react';
import PartHero from '@/shared/layout/PartHero.jsx';
import SectionHeading from '@/shared/ui/SectionHeading.jsx';
import { HARDWARE, byId } from '@/shared/siteMap.js';
import { ACTS } from '@/features/hardware/data/acts.js';
import SpecCard from '@/shared/ui/SpecCard.jsx';
import CpuCoresDemo from '@/features/hardware/components/CpuCoresDemo.jsx';
import RenderRace from '@/features/hardware/components/RenderRace.jsx';
import CpuBenchChart from '@/features/hardware/components/CpuBenchChart.jsx';
import CpuVCacheDiagram from '@/features/hardware/components/CpuVCacheDiagram.jsx';
import TermTip from '@/shared/ui/TermTip.jsx';
import Reveal from '@/shared/ui/Reveal.jsx';
import WhyThisPart from '@/shared/ui/WhyThisPart.jsx';
import SectionNav from '@/shared/layout/SectionNav.jsx';
import PageNav from '@/shared/layout/PageNav.jsx';
import { cpuHero, cpuSpecs } from '@/features/hardware/data/cpu.js';

const SECTIONS = [
  { id: 'cores', label: 'Les 16 cœurs' },
  { id: 'vcache', label: '3D V-Cache' },
  { id: 'race', label: '16 vs 1 cœur' },
  { id: 'bench', label: 'Comparatif' },
  { id: 'specs', label: 'Caractéristiques' },
];

const CpuStage = lazy(() => import('@/features/hardware/scenes/CpuStage.jsx'));
const PAGE = byId(HARDWARE, 'cpu');

export default function CpuPage() {
  return (
    <div className="relative">
      <SectionNav sections={SECTIONS} />
      <PartHero page={PAGE} hero={cpuHero} acts={ACTS.cpu} Stage={CpuStage} />
      <div className="relative mx-auto max-w-6xl px-6 py-12">
        {/* ── Démo : les 16 cœurs ── */}
        <section id="cores" className="mt-28 scroll-mt-24" aria-labelledby="cpu-cores-title">
          <Reveal>
            <SectionHeading id="cpu-cores-title" title="Les 16 cœurs en direct" />
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">
              Chaque case est un <TermTip term="coeurs">cœur</TermTip>, un mini-cerveau qui
              travaille seul.
              <br />
              Choisis un scénario et regarde comment la charge se répartit sur les 16.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="border-t border-line pt-8">
              <CpuCoresDemo />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="mt-10 max-w-3xl text-lg leading-relaxed">
              <p className="font-display text-xl text-white">En clair</p>
              <div className="mt-2 space-y-2 text-muted">
                <p>
                  Un jeu n&apos;a besoin que de quelques cœurs, mais très rapides, et surtout du{' '}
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
        <section id="vcache" className="mt-28 scroll-mt-24" aria-labelledby="cpu-vcache-title">
          <Reveal>
            <SectionHeading id="cpu-vcache-title" title="Le 3D V-Cache, en coupe" />
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">
              La techno qui rend ce processeur si fort en jeu : une couche de{' '}
              <TermTip term="cache3d">cache</TermTip> empilée en plus, directement sur la puce.
              <br />
              Survole chaque couche pour comprendre l&apos;empilement.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="border-t border-line pt-8">
              <CpuVCacheDiagram />
            </div>
          </Reveal>
        </section>

        {/* ── Course de rendu ── */}
        <section id="race" className="mt-28 scroll-mt-24" aria-labelledby="cpu-race-title">
          <Reveal>
            <SectionHeading id="cpu-race-title" title="16 cœurs vs 1 cœur" />
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">
              La même image à « rendre », tuile par tuile.
              <br />
              Lance la course : les 16 cœurs peignent 16 tuiles à la fois, un seul cœur doit tout
              faire à la suite.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="border-t border-line pt-8">
              <RenderRace />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="mt-10 max-w-3xl text-lg leading-relaxed">
              <p className="font-display text-xl text-white">En clair</p>
              <div className="mt-2 space-y-2 text-muted">
                <p>
                  C&apos;est tout l&apos;intérêt d&apos;avoir beaucoup de cœurs : un export vidéo,
                  un rendu 3D ou une compilation se découpent en morceaux traités en parallèle.
                </p>
                <p>
                  Un jeu, lui, ne sait pas s&apos;éclater sur 16 cœurs, c&apos;est pour ça que la
                  vitesse d&apos;un seul cœur et le 3D V-Cache comptent autant en gaming
                  qu&apos;avoir beaucoup de cœurs.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── Comparatif ── */}
        <section id="bench" className="mt-28 scroll-mt-24" aria-labelledby="cpu-bench-title">
          <Reveal>
            <SectionHeading id="cpu-bench-title" title="Face aux autres" />
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">
              Où se situe le 9950X3D parmi les meilleurs processeurs ?
              <br />
              La réponse dépend de ce qu&apos;on lui demande, change de test pour voir.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="border-t border-line pt-8">
              <CpuBenchChart />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="mt-10 max-w-3xl text-lg leading-relaxed">
              <p className="font-display text-xl text-white">En clair</p>
              <p className="mt-2 text-muted">
                Le 9950X3D est le meilleur <strong>polyvalent</strong> : presque aussi bon en jeu
                que le champion du gaming, tout en écrasant tout le monde en création. C&apos;est le
                couteau suisse haut de gamme, parfait quand on joue <em>et</em> qu&apos;on crée.
              </p>
            </div>
          </Reveal>
        </section>

        {/* ── Specs ── */}
        <section id="specs" className="mt-28 scroll-mt-24" aria-labelledby="cpu-specs-title">
          <Reveal>
            <SectionHeading id="cpu-specs-title" title="Caractéristiques" />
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
            compromis : gaming, dev, et tâches lourdes comme le rendu vidéo ou la modélisation 3D.
          </WhyThisPart>
        </Reveal>
      </div>
      <PageNav items={HARDWARE} current="cpu" hub="/composants" hubTitle="Tous les composants" />
    </div>
  );
}
