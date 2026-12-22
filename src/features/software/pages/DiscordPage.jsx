import { asset } from '@/shared/lib/asset.js';
import { useCallback, useEffect, useRef, useState } from 'react';
import SoftPage from '../SoftPage.jsx';

// Sons fabriqués par le navigateur : aucun fichier audio, rien d'emprunté.
const tone = (ctx, out, { type = 'sine', from, to = from, at = 0, length, volume = 0.3 }) => {
  const start = ctx.currentTime + at;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, start);
  osc.frequency.exponentialRampToValueAtTime(Math.max(1, to), start + length);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + length);
  osc.connect(gain).connect(out);
  osc.start(start);
  osc.stop(start + length);
};
const noise = (ctx, out, { at = 0, length, volume = 0.3, cut = 2000, type = 'lowpass' }) => {
  const start = ctx.currentTime + at;
  const buffer = ctx.createBuffer(1, ctx.sampleRate * length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++)
    data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 2;
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = type;
  filter.frequency.value = cut;
  const gain = ctx.createGain();
  gain.gain.value = volume;
  source.connect(filter).connect(gain).connect(out);
  source.start(start);
};

const PADS = [
  {
    key: '1',
    name: 'Victoire',
    color: '#ffd84d',
    play: (c, o) =>
      [523, 659, 784, 1047].forEach((f, i) =>
        tone(c, o, {
          type: 'square',
          from: f,
          at: i * 0.09,
          length: i === 3 ? 0.6 : 0.12,
          volume: 0.14,
        }),
      ),
  },
  {
    key: '2',
    name: 'Bonk',
    color: '#ff8a1f',
    play: (c, o) => {
      tone(c, o, { from: 620, to: 90, length: 0.22, volume: 0.6 });
      noise(c, o, { length: 0.05, volume: 0.5 });
    },
  },
  {
    key: '3',
    name: 'Grosse basse',
    color: '#ff4b4b',
    play: (c, o) => tone(c, o, { type: 'triangle', from: 110, to: 28, length: 1.3, volume: 0.9 }),
  },
  {
    key: '4',
    name: 'Laser',
    color: '#59e6ff',
    play: (c, o) =>
      tone(c, o, { type: 'sawtooth', from: 2400, to: 120, length: 0.3, volume: 0.16 }),
  },
  {
    key: '5',
    name: 'Applaudissements',
    color: '#a6ff3d',
    play: (c, o) => {
      for (let i = 0; i < 40; i++)
        noise(c, o, {
          at: Math.random() * 1.6,
          length: 0.04,
          volume: 0.22,
          cut: 1300,
          type: 'bandpass',
        });
    },
  },
  {
    key: '6',
    name: 'Raté',
    color: '#b98bff',
    play: (c, o) =>
      [330, 311, 294, 277].forEach((f, i) =>
        tone(c, o, {
          type: 'sawtooth',
          from: f,
          to: i === 3 ? f * 0.82 : f,
          at: i * 0.28,
          length: i === 3 ? 0.9 : 0.26,
          volume: 0.13,
        }),
      ),
  },
  {
    key: '7',
    name: 'Roulement',
    color: '#ff9ecb',
    play: (c, o) => {
      for (let i = 0; i < 26; i++)
        noise(c, o, { at: i * 0.045, length: 0.06, volume: 0.1 + i * 0.008, cut: 900 });
      noise(c, o, { at: 1.22, length: 0.9, volume: 0.5, cut: 5200, type: 'highpass' });
    },
  },
  {
    key: '8',
    name: 'Notification',
    color: '#6b78ff',
    play: (c, o) => {
      tone(c, o, { from: 880, length: 0.14, volume: 0.3 });
      tone(c, o, { from: 1320, at: 0.12, length: 0.34, volume: 0.3 });
    },
  },
];

export default function DiscordPage() {
  const audio = useRef(null);
  const ring = useRef(null);
  const [hit, setHit] = useState({ key: null, n: 0 });

  const play = useCallback((pad) => {
    if (!audio.current) {
      const context = new AudioContext();
      const analyser = context.createAnalyser();
      analyser.fftSize = 256;
      analyser.connect(context.destination);
      audio.current = { context, analyser, data: new Uint8Array(analyser.fftSize) };
    }
    const { context, analyser } = audio.current;
    context.resume();
    pad.play(context, analyser);
    setHit((h) => ({ key: pad.key, n: h.n + 1 }));
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      const digit = event.code.match(/^(?:Digit|Numpad)([1-8])$/)?.[1];
      const pad = PADS.find((p) => p.key === digit);
      if (pad && !event.repeat && !event.ctrlKey) play(pad);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [play]);

  // L'anneau autour de l'avatar suit le volume réellement joué.
  useEffect(() => {
    let frame = 0;
    let level = 0;
    const loop = () => {
      const a = audio.current;
      let peak = 0;
      if (a) {
        a.analyser.getByteTimeDomainData(a.data);
        for (const v of a.data) peak = Math.max(peak, Math.abs(v - 128) / 128);
      }
      level = Math.max(peak, level * 0.9);
      if (ring.current)
        ring.current.style.boxShadow = `0 0 0 ${level * 34}px rgb(75 227 107 / 0.9), 0 0 0 ${level * 68}px rgb(75 227 107 / 0.25)`;
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      audio.current?.context.close();
      audio.current = null;
    };
  }, []);

  return (
    <SoftPage
      id="discord"
      title="Le pire du vocal"
      intro="Une table de huit sons, à la souris ou avec les touches 1 à 8. À utiliser pile quand quelqu’un essaie de parler sérieusement."
      note="Chaque son est calculé par ton navigateur au moment où tu appuies. Il n’y a aucun fichier audio."
    >
      <div className="grid items-center gap-12 md:grid-cols-[auto_1fr]">
        <figure className="mx-auto text-center">
          <img
            ref={ring}
            src={asset('/assets/images/avatar.webp')}
            alt=""
            width="176"
            height="176"
            className="h-44 w-44 rounded-full"
          />
          <figcaption className="mt-10 text-lg font-bold text-white">Hamza parle</figcaption>
        </figure>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {PADS.map((pad) => (
            <button
              key={pad.key}
              type="button"
              onClick={() => play(pad)}
              className="relative flex aspect-[5/4] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl bg-panel p-4 text-left text-white transition-transform active:scale-95"
            >
              {hit.key === pad.key && (
                <span
                  key={hit.n}
                  className="pad-flash absolute inset-0"
                  style={{ background: pad.color }}
                />
              )}
              <span className="font-tech relative text-2xl" style={{ color: pad.color }}>
                {pad.key}
              </span>
              <span className="relative leading-tight font-bold">{pad.name}</span>
            </button>
          ))}
        </div>
      </div>
    </SoftPage>
  );
}
