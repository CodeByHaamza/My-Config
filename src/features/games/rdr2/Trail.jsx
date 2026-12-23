import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { sceneOf } from '@/shared/gameMedia.js';
import { useIsMobile } from '@/shared/hooks/useIsMobile.js';
import { usePrefersReducedMotion } from '@/shared/hooks/usePrefersReducedMotion.js';

const STOPS = [
  { scene: 1, tilt: -2, text: 'Tu pars faire une mission. Il fait beau. Tu ne la feras pas.' },
  { scene: 2, tilt: 1.5, text: 'La nuit dans le bayou, on rame doucement et on se tait.' },
  { scene: 3, tilt: -1, text: 'Dans la neige, même le cheval regrette.' },
  { scene: 4, tilt: 2, text: 'Une banque, un plan parfait. Le plan tient quatre minutes.' },
  { scene: 5, tilt: -1.5, text: 'Arthur Morgan. On joue un hors-la-loi, on finit par l’aimer.' },
];

// En descendant la page, on avance vers l'ouest. Au téléphone, on fait glisser.
export default function Trail() {
  const section = useRef(null);
  const [seen, setSeen] = useState(0);
  const flat = useIsMobile();
  const still = usePrefersReducedMotion();
  const free = flat || still;
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-74%']);
  useMotionValueEvent(scrollYProgress, 'change', (p) => setSeen(Math.round(p * 4)));

  const photos = STOPS.map(({ scene, tilt, text }, i) => (
    <figure
      key={scene}
      className={`rd-photo w-[80vw] shrink-0 snap-center md:w-[min(62vw,104vh)] ${free || i <= seen ? 'is-seen' : ''}`}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <img
        src={sceneOf('rdr2', scene)}
        alt=""
        loading="lazy"
        className="aspect-video w-full object-cover"
      />
      <figcaption className="rd-note py-5 text-lg leading-snug sm:text-2xl">{text}</figcaption>
    </figure>
  ));

  return (
    <section
      ref={section}
      className={`rd-torn ${free ? '' : 'h-[420vh]'}`}
      aria-labelledby="rd-trail"
    >
      <div className={`overflow-hidden ${free ? 'py-24' : 'sticky top-0 h-screen pt-[9vh]'}`}>
        <h2 id="rd-trail" className="px-5 sm:px-14">
          La route
        </h2>
        {free ? (
          <div className="mt-10 flex snap-x gap-8 overflow-x-auto px-5 py-8" tabIndex={0}>
            {photos}
          </div>
        ) : (
          <motion.div className="mt-[5vh] flex w-max gap-[6vw] px-[8vw] py-6" style={{ x }}>
            {photos}
          </motion.div>
        )}
      </div>
    </section>
  );
}
