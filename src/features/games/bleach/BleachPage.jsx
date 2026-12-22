import '@fontsource/anton/400.css';
import './bleach.css';
import { useEffect, useMemo, useState } from 'react';
import { usePrefersReducedMotion } from '@/shared/hooks/usePrefersReducedMotion.js';
import ShaderCanvas from '@/shared/ui/ShaderCanvas.jsx';
import { MEDIA } from '@/shared/gameMedia.js';
import GameLogo from '../GameLogo.jsx';
import GameFooter from '../GameFooter.jsx';
import SliceGallery from './SliceGallery.jsx';

// Une aura qui monte du sol tant qu'on maintient le bouton.
const AURA = `
void main(){
  vec2 uv = gl_FragCoord.xy / uRes; vec2 p = uv * vec2(uRes.x / uRes.y, 1.);
  float t = uTime;
  vec2 q = vec2(p.x * 3., p.y * 1.6 - t * 1.5);
  float f = fbm(q + fbm(q * 1.8 - t * .4) * 1.4);
  float lift = uPower * 1.25 - uv.y;
  float a = smoothstep(.0, .35, lift + (f - .5) * .9) * step(.01, uPower);
  float edge = smoothstep(.0, .1, lift + (f - .5) * .9) - a;
  vec3 c = mix(vec3(.02,.0,.0), vec3(.89,.07,.04), smoothstep(.35, .7, f));
  gl_FragColor = vec4(mix(c, vec3(1.), edge * .9), clamp(a * .88 + edge, 0., 1.));
}`;

export default function BleachPage() {
  const [charging, setCharging] = useState(false);
  const [power, setPower] = useState(0);
  const [waves, setWaves] = useState(0);
  const reduced = usePrefersReducedMotion();
  const values = useMemo(() => ({ uPower: power / 100 }), [power]);

  useEffect(() => {
    const timer = setInterval(
      () => setPower((p) => (charging ? Math.min(100, p + 2.2) : Math.max(0, p - 6))),
      40,
    );
    return () => clearInterval(timer);
  }, [charging]);

  const release = () => {
    if (!charging) return;
    setCharging(false);
    if (power > 60 && !reduced) setWaves((n) => n + 1);
  };

  return (
    <div className="bl">
      <header className="relative h-screen min-h-[36rem] overflow-hidden bg-white">
        <div className={`absolute inset-0 ${power > 45 && charging && !reduced ? 'bl-shake' : ''}`}>
          <img
            src={MEDIA.bleach.hero}
            alt="Les personnages de Bleach Rebirth of Souls"
            className="absolute inset-0 h-full w-full object-cover object-[66%_50%]"
          />
          <ShaderCanvas
            fragment={AURA}
            values={values}
            className="absolute inset-0 h-full w-full"
          />
        </div>
        {waves > 0 && <span key={waves} className="bl-wave" aria-hidden="true" />}
        <div className="absolute bottom-[8vh] left-5 sm:left-14">
          <h1>
            <GameLogo id="bleach" alt="Bleach Rebirth of Souls" className="w-[min(62vw,22rem)]" />
          </h1>
          <button
            type="button"
            onPointerDown={() => setCharging(true)}
            onPointerUp={release}
            onPointerLeave={release}
            onPointerCancel={release}
            onContextMenu={(event) => event.preventDefault()}
            onKeyDown={(event) => {
              if (event.key === ' ' || event.key === 'Enter') {
                event.preventDefault();
                setCharging(true);
              }
            }}
            onKeyUp={release}
            onBlur={release}
            className="relative mt-6 block w-[min(62vw,22rem)] cursor-pointer touch-none overflow-hidden bg-black py-4 text-2xl text-white select-none"
          >
            <span
              className="absolute inset-0 origin-left bg-[#e3120b]"
              style={{ transform: `scaleX(${power / 100})` }}
            />
            <span className="relative">
              {charging ? (power > 60 ? 'Relâche' : 'Encore') : 'Maintiens la pression'}
            </span>
          </button>
        </div>
      </header>
      <section className="px-5 py-24 sm:px-14" aria-labelledby="bl-slice">
        <h2 id="bl-slice">Tranche</h2>
        <p className="mt-3 mb-10 max-w-xl font-sans text-xl leading-relaxed text-white/80">
          Dans ce jeu, chaque combat finit sur un coup décisif qui coupe l’écran. Ici, c’est toi qui
          choisis où. Trace un trait sur l’image.
        </p>
        <SliceGallery />
      </section>
      <GameFooter
        id="bleach"
        credit="Tite Kubo/Shueisha, TV TOKYO, dentsu, Pierrot, Bandai Namco Entertainment"
      />
    </div>
  );
}
