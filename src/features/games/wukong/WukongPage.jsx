import { asset } from '@/shared/lib/asset.js';
import '@fontsource/cormorant-sc/500.css';
import '@fontsource/ma-shan-zheng/400.css';
import './wukong.css';
import { Suspense, lazy, useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { useMode3D } from '@/shared/hooks/useMode3D.js';
import Reveal from '@/shared/ui/Reveal.jsx';
import ShaderCanvas from '@/shared/ui/ShaderCanvas.jsx';
import { MEDIA, sceneOf } from '@/shared/gameMedia.js';
import GameLogo from '../GameLogo.jsx';
import GameFooter from '../GameFooter.jsx';
import InkCircle from './InkCircle.jsx';

const StaffScene = lazy(() => import('./StaffScene.jsx'));

const MIST = `
void main(){
  vec2 uv = gl_FragCoord.xy / uRes; vec2 p = uv * vec2(uRes.x / uRes.y, 1.);
  float f = fbm(p * 1.6 + vec2(uTime * .04, 0.) + fbm(p * 3. - uTime * .05));
  float a = smoothstep(.35, .9, f) * smoothstep(.75, 0., uv.y);
  gl_FragColor = vec4(vec3(.62,.55,.44), a * .75);
}`;

// Du pied de la montagne au palais céleste : brume, mer de nuages, étoiles.
const SKY = `
void main(){
  vec2 uv = gl_FragCoord.xy / uRes; vec2 p = uv * vec2(uRes.x / uRes.y, 1.);
  float h = uAlt;
  vec3 earth = mix(vec3(.05,.045,.04), vec3(.30,.25,.19), uv.y);
  vec3 cloud = mix(vec3(.55,.33,.16), vec3(.95,.74,.42), uv.y);
  vec3 space = mix(vec3(.10,.05,.08), vec3(.01,.01,.03), uv.y);
  vec3 c = mix(mix(earth, cloud, smoothstep(.15, .5, h)), space, smoothstep(.62, .95, h));
  vec2 q = p * 1.5 + vec2(uTime * .02, h * 7.);
  float f = fbm(q + fbm(q * 2.1));
  float band = smoothstep(.45, .75, f) * (1. - smoothstep(.7, .95, h));
  c = mix(c, c * 1.5 + .08, band);
  vec2 g = floor(p * 90.); float s = hash(g);
  c += step(.992, s) * (.5 + .5 * sin(uTime * 2. + s * 90.)) * smoothstep(.72, 1., h);
  gl_FragColor = vec4(c, 1.);
}`;

const STEPS = [
  [0, 'Une aiguille', 'Dans La Pérégrination vers l’Ouest, il le range derrière son oreille.'],
  [
    0.3,
    'Un bâton',
    'Cerclé d’or aux deux bouts, il pèse 13 500 livres chinoises. Près de huit tonnes.',
  ],
  [
    0.55,
    'Une colonne',
    'Il servait à mesurer le fond des mers. Le Roi-Dragon s’en souvient encore.',
  ],
  [
    0.8,
    'Un pilier',
    'D’un bout il touche la terre, de l’autre le ciel. Il suffit de lui demander.',
  ],
];

function Staff() {
  const section = useRef(null);
  const { mode, still } = useMode3D();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({ uAlt: 0 });
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const next = STEPS.findLastIndex(([from]) => p >= from);
    setStep(next);
    setValues({ uAlt: p });
  });
  const flat = still || mode === 'poster';
  const [, title, text] = STEPS[step];

  return (
    <section ref={section} className="relative h-[480vh]" aria-label="Le bâton">
      <div className="sticky top-0 h-screen overflow-hidden">
        <ShaderCanvas fragment={SKY} values={values} className="absolute inset-0 h-full w-full" />
        {flat ? (
          <img
            src={asset('/assets/posters/staff_ruyi.webp')}
            alt="Le bâton cerclé d’or"
            className="absolute inset-0 m-auto h-full object-contain"
          />
        ) : (
          <Suspense fallback={null}>
            <StaffScene progress={scrollYProgress} />
          </Suspense>
        )}
        <div className="absolute bottom-[12vh] left-5 max-w-md sm:left-14" key={step}>
          <h2 className="hero-in">{title}</h2>
          <p className="hero-in mt-4 text-2xl leading-snug">{text}</p>
        </div>
      </div>
    </section>
  );
}

const SCENES = [
  { scene: 1, text: 'Un boss par vallée, et chacun a l’air d’avoir sa propre légende.' },
  { scene: 3, text: 'Le genre de créature qu’on prend en photo avant de mourir.' },
];

export default function WukongPage() {
  return (
    <div className="wk">
      <header className="relative h-screen min-h-[36rem] overflow-hidden">
        <img
          src={MEDIA.wukong.hero}
          alt="Le Destiné, en armure"
          className="absolute inset-0 h-full w-full object-cover object-[68%_50%]"
        />
        <ShaderCanvas fragment={MIST} scale={0.35} className="absolute inset-0 h-full w-full" />
        <span lang="zh" aria-hidden="true" className="wk-name">
          悟空
        </span>
        <div className="absolute bottom-[10vh] left-5 max-w-xl sm:left-14">
          <h1>
            <GameLogo id="wukong" alt="Black Myth: Wukong" className="w-[min(84vw,32rem)]" />
          </h1>
          <p className="mt-6 text-2xl leading-snug">
            Pas encore dans ma bibliothèque : tout en haut de ma liste d’envies. La carte graphique,
            elle, est déjà prête.
          </p>
        </div>
      </header>
      <Staff />
      <section className="wk-paper px-5 py-28 sm:px-14" aria-labelledby="wk-circle">
        <h2 id="wk-circle">Le cercle de protection</h2>
        <p className="mt-4 max-w-2xl text-2xl leading-snug">
          Avant de partir, le Roi Singe trace un cercle au sol avec son bâton : tant que ses amis
          restent dedans, rien ne peut les atteindre. À toi.
        </p>
        <InkCircle />
      </section>
      <section aria-label="Le jeu">
        {SCENES.map(({ scene, text }) => (
          <figure key={scene} className="relative h-[85vh] overflow-hidden">
            <img
              src={sceneOf('wukong', scene)}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0c0907] to-transparent px-5 pt-32 pb-12 text-3xl leading-tight sm:px-14">
              <Reveal>{text}</Reveal>
            </figcaption>
          </figure>
        ))}
      </section>
      <GameFooter id="wukong" credit="Game Science" />
    </div>
  );
}
