import { lazy } from 'react';
import PartHero from '@/shared/layout/PartHero.jsx';
import SectionHeading from '@/shared/ui/SectionHeading.jsx';
import { HARDWARE, byId } from '@/shared/siteMap.js';
import { ACTS } from '@/features/hardware/data/acts.js';
import SpecCard from '@/shared/ui/SpecCard.jsx';
import FpsChart from '@/features/hardware/components/FpsChart.jsx';
import RtxCompareSlider from '@/features/hardware/components/RtxCompareSlider.jsx';
import FpsVideos from '@/features/hardware/components/FpsVideos.jsx';
import TermTip from '@/shared/ui/TermTip.jsx';
import Reveal from '@/shared/ui/Reveal.jsx';
import WhyThisPart from '@/shared/ui/WhyThisPart.jsx';
import SectionNav from '@/shared/layout/SectionNav.jsx';
import PageNav from '@/shared/layout/PageNav.jsx';
import { gpuHero, gpuSpecs } from '@/features/hardware/data/gpu.js';

const SECTIONS = [
  { id: 'specs', label: 'Caractéristiques' },
  { id: 'rtx', label: 'Ray tracing' },
  { id: 'fps', label: 'FPS en jeu' },
];

const GpuStage = lazy(() => import('@/features/hardware/scenes/GpuStage.jsx'));
const PAGE = byId(HARDWARE, 'gpu');

export default function GpuPage() {
  return (
    <div className="relative">
      <SectionNav sections={SECTIONS} />
      <PartHero page={PAGE} hero={gpuHero} acts={ACTS.gpu} Stage={GpuStage} />
      <div className="relative mx-auto max-w-6xl px-6 py-12">
        {/* ── Specs ── */}
        <section id="specs" className="mt-28 scroll-mt-24" aria-labelledby="gpu-specs-title">
          <Reveal>
            <SectionHeading id="gpu-specs-title" title="Caractéristiques" />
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
        <section id="rtx" className="mt-28 scroll-mt-24" aria-labelledby="gpu-rtx-title">
          <Reveal>
            <SectionHeading id="gpu-rtx-title" title="Ray tracing : RTX ON / OFF" />
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">
              Reflets, halos néon et éclairage réaliste : le{' '}
              <TermTip term="rayTracing">ray tracing</TermTip> transforme la scène.
              <br />
              Choisis un jeu et compare les deux rendus avec la poignée. Ce sont les captures
              officielles de NVIDIA.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="border-t border-line pt-8">
              <RtxCompareSlider />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="mt-10 max-w-3xl text-lg leading-relaxed">
              <p className="font-display text-xl text-white">En clair</p>
              <div className="mt-2 space-y-2 text-muted">
                <p>
                  Sans ray tracing, les reflets et les ombres sont des astuces pré-calculées :
                  convaincant, mais approximatif.
                </p>
                <p>
                  Avec, la carte simule le vrai trajet de la lumière, les néons se reflètent
                  réellement dans les flaques, le soleil traverse vraiment la poussière.
                </p>
                <p>
                  C&apos;est le jour et la nuit… et ça coûte cher en{' '}
                  <TermTip term="fps">FPS</TermTip>, d&apos;où la section suivante.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── Benchmarks ── */}
        <section id="fps" className="mt-28 scroll-mt-24" aria-labelledby="gpu-fps-title">
          <Reveal>
            <SectionHeading id="gpu-fps-title" title="FPS en jeu" />
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">
              Combien d&apos;images par seconde (<TermTip term="fps">FPS</TermTip>) selon la{' '}
              <TermTip term="resolution">résolution</TermTip> ?
              <br />
              Et surtout : ce que le <TermTip term="dlss">DLSS 4.5</TermTip> change, notamment en
              4K.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <div className="border-t border-line pt-8">
              <FpsChart />
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className="mt-10 max-w-3xl text-lg leading-relaxed">
              <p className="font-display text-xl text-white">En clair</p>
              <div className="mt-2 space-y-2 text-muted">
                <p>
                  Dans Cyberpunk en 4K avec tout à fond, la carte ne sort « que » 33 images par
                  seconde en calcul brut, jouable, mais pas fluide.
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
            <p className="mt-2 max-w-2xl leading-relaxed text-muted">
              Des chiffres c&apos;est bien, le voir c&apos;est mieux.
              <br />
              Choisis un jeu et regarde la différence entre 30, 60 et 100+ FPS.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-5">
            <div className="border-t border-line pt-8">
              <FpsVideos />
            </div>
          </Reveal>
        </section>

        <Reveal className="mt-10">
          <WhyThisPart>
            Pour le GPU, c&apos;est simple : je voulais quelque chose d&apos;énorme,
            l&apos;équivalent d&apos;un tank dans ma machine. Très puissant, très lourd, même
            s&apos;il coûte très cher (je me suis pris la crise des composants en pleine face). Mon
            point de focus : le ray tracing. Et en plus, elle est très jolie.
          </WhyThisPart>
        </Reveal>
      </div>
      <PageNav items={HARDWARE} current="gpu" hub="/composants" hubTitle="Tous les composants" />
    </div>
  );
}
