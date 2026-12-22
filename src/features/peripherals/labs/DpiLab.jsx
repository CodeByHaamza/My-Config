import { useState } from 'react';
import { fromSlider, travel } from './dpi.js';

const WIDTH = 3840;

export default function DpiLab() {
  const [u, setU] = useState(0.5);
  const dpi = fromSlider(u);
  const px = travel(dpi);
  const screens = px / WIDTH;

  return (
    <div className="bg-panel p-6 sm:p-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <p>
          <span className="font-display block text-6xl text-white sm:text-7xl">
            {dpi.toLocaleString('fr-FR')}
          </span>
          <span className="text-muted">points par pouce</span>
        </p>
        <p className="max-w-xs text-right text-muted">
          1 cm de tapis ={' '}
          <strong className="font-tech text-white">{px.toLocaleString('fr-FR')} pixels</strong>,{' '}
          {screens < 1
            ? `${Math.round(screens * 100)} % d’un écran 4K`
            : `${screens.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} écrans 4K`}
        </p>
      </div>
      <input
        type="range"
        min="0"
        max="1"
        step="0.005"
        value={u}
        onChange={(event) => setU(Number(event.target.value))}
        aria-label="Sensibilité en DPI"
        aria-valuetext={`${dpi} DPI`}
        className="mt-8 w-full accent-(--accent)"
      />
      <div className="relative mt-10 flex gap-1.5 overflow-hidden" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`flex aspect-video flex-1 items-end justify-center border-2 pb-2 text-xs ${i < 2 ? 'border-white/35 text-slate-300' : 'border-dashed border-white/15 text-muted'}`}
          >
            {i < 2 ? `Écran ${i + 1}` : 'Un troisième, s’il existait'}
          </div>
        ))}
        <div
          className="absolute top-[38%] left-0 h-1.5 origin-left bg-gradient-to-r from-transparent to-accent transition-[width] duration-300 ease-out"
          style={{ width: `${Math.min(100, (px / (WIDTH * 3)) * 100)}%` }}
        >
          <svg
            viewBox="0 0 20 24"
            className="absolute -top-1 -right-4 h-7 w-6 fill-white stroke-black"
          >
            <path d="M1 1v18l5-4 3 8 4-2-3-7h7z" />
          </svg>
        </div>
      </div>
      <p className="mt-6 max-w-2xl leading-relaxed text-muted">
        Plus haut ne veut pas dire mieux. Au-delà de quelques milliers de DPI, c’est la main qui
        tremble qu’on amplifie : beaucoup de joueurs restent entre 400 et 1600.
      </p>
    </div>
  );
}
