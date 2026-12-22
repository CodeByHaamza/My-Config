import { useEffect, useRef, useState } from 'react';
import { estimateHz, held } from './hertz.js';

const RATES = [60, 144, 288];

export default function HertzLab() {
  const lanes = useRef([]);
  const [hz, setHz] = useState(null);
  const [slow, setSlow] = useState(true);
  const slowRef = useRef(slow);

  useEffect(() => {
    slowRef.current = slow;
  }, [slow]);

  useEffect(() => {
    let frame = 0;
    let last = 0;
    let clock = 0;
    const deltas = [];
    const tick = (now) => {
      if (last) {
        const delta = now - last;
        if (delta < 100) {
          deltas.push(delta);
          if (deltas.length > 120) deltas.shift();
          if (deltas.length % 40 === 0) setHz(estimateHz(deltas));
          clock += (delta / 1000) * (slowRef.current ? 1 / 20 : 1);
        }
      }
      last = now;
      RATES.forEach((rate, i) => {
        const lane = lanes.current[i];
        if (!lane) return;
        const width = lane.clientWidth - 64;
        const speed = slowRef.current ? 9 : 0.55; // traversées par seconde
        const u = (held(clock, rate) * speed) % 1;
        lane.firstElementChild.style.transform = `translateX(${u * width}px)`;
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div>
      <div className="inline-flex border border-line" role="group" aria-label="Vitesse de lecture">
        {[
          [true, 'Ralenti ×20'],
          [false, 'Temps réel'],
        ].map(([value, label]) => (
          <button
            key={label}
            type="button"
            onClick={() => setSlow(value)}
            aria-pressed={slow === value}
            className={`cursor-pointer px-5 py-2.5 text-sm font-bold ${slow === value ? 'bg-accent text-ink' : 'text-slate-300 hover:text-white'}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-6 space-y-4">
        {RATES.map((rate, i) => (
          <div key={rate} className="flex items-center gap-5">
            <p className="font-display w-28 shrink-0 text-2xl text-white">{rate} Hz</p>
            <div
              ref={(el) => (lanes.current[i] = el)}
              className="relative h-16 flex-1 overflow-hidden bg-panel [background-image:linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:4%_100%]"
            >
              <span className="absolute top-2 left-0 block h-12 w-16 bg-accent [clip-path:polygon(0_0,70%_0,100%_50%,70%_100%,0_100%)]" />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 max-w-2xl leading-relaxed text-muted" aria-live="polite">
        {hz ? (
          <>
            Ton écran tourne à environ <strong className="font-tech text-white">{hz} Hz</strong>.{' '}
            {hz < 100
              ? 'En temps réel, les trois lignes se ressemblent donc : ton écran ne peut pas montrer plus. Le ralenti, lui, ne triche pas.'
              : 'En temps réel, tu dois voir la première ligne saccader par rapport aux deux autres.'}
          </>
        ) : (
          'Mesure de ton écran en cours…'
        )}
      </p>
    </div>
  );
}
