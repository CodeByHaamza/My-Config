import '@fontsource/cormorant-sc/500.css';
import '@fontsource/special-elite/400.css';
import './re4.css';
import Reveal from '@/shared/ui/Reveal.jsx';
import ShaderCanvas from '@/shared/ui/ShaderCanvas.jsx';
import { MEDIA, sceneOf } from '@/shared/gameMedia.js';
import GameLogo from '../GameLogo.jsx';
import GameFooter from '../GameFooter.jsx';
import AttacheCase from './AttacheCase.jsx';
import Typewriter from './Typewriter.jsx';

// Brouillard qui s'écarte autour du pointeur, comme une lampe torche.
const FOG = `
void main(){
  vec2 uv = gl_FragCoord.xy / uRes; vec2 p = uv * vec2(uRes.x / uRes.y, 1.);
  float t = uTime * .045;
  float f = fbm(p * 1.8 + vec2(t, 0.) + fbm(p * 3.4 - t * 1.7) * 1.1);
  float d = distance(p, uMouse * vec2(uRes.x / uRes.y, 1.));
  float lamp = smoothstep(.42, .02, d);
  float a = smoothstep(.28, .85, f) * (.92 - uv.y * .3) * (1. - lamp * .85);
  vec3 c = mix(vec3(.16,.17,.16), vec3(.42,.40,.34), f);
  gl_FragColor = vec4(c, a * .85);
}`;

const SCENES = [
  { scene: 2, text: 'Un village où tout le monde te regarde arriver, et où personne ne répond.' },
  { scene: 3, text: 'Puis la cloche sonne, et le chaudron ne suffit plus à les occuper.' },
  { scene: 4, text: 'Six balles, quatre cinglés, une table à retourner contre la porte.' },
];

export default function ResidentEvil4Page() {
  return (
    <div className="re">
      <header className="relative h-screen min-h-[36rem] overflow-hidden">
        <img
          src={MEDIA.re4.hero}
          alt="Leon S. Kennedy à l’orée du village"
          className="absolute inset-0 h-full w-full object-cover object-[30%_40%]"
        />
        <ShaderCanvas fragment={FOG} scale={0.35} className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0906] via-transparent" />
        <div className="absolute inset-x-5 bottom-[12vh] sm:right-14 sm:left-auto sm:w-[36rem]">
          <h1>
            <GameLogo id="re4" alt="Resident Evil 4" className="w-full" />
          </h1>
          <p className="mt-6 text-2xl leading-snug">
            Six ans après Raccoon City. Une mission simple, un village perdu, et une mallette
            toujours trop petite.
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-28 sm:px-10" aria-labelledby="re-case">
        <h2 id="re-case">La mallette</h2>
        <p className="mt-4 mb-10 max-w-2xl text-2xl leading-snug">
          Le meilleur mini-jeu de Resident Evil, c’est l’inventaire. Voilà le mien : toute ma
          configuration à faire tenir dans une seule valise.
        </p>
        <AttacheCase />
      </section>

      <section className="space-y-2" aria-label="Le village">
        {SCENES.map(({ scene, text }, i) => (
          <figure key={scene} className="relative h-[82vh] overflow-hidden">
            <img
              src={sceneOf('re4', scene)}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[radial-gradient(70%_80%_at_50%_45%,transparent,#0b0906)]" />
            <figcaption
              className={`absolute bottom-[14%] max-w-md px-6 text-3xl leading-tight ${i % 2 ? 'right-0 sm:right-14' : 'left-0 sm:left-14'}`}
            >
              <Reveal>{text}</Reveal>
            </figcaption>
          </figure>
        ))}
      </section>

      <section className="px-5 py-32" aria-label="Machine à écrire">
        <Typewriter />
      </section>
      <GameFooter id="re4" credit="CAPCOM" />
    </div>
  );
}
