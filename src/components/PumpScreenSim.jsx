import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// Simulateur de l'écran AMOLED de la pompe : choisis un GIF/image de ton
// ordinateur (ou un preset), et vois à quoi il ressemblerait sur le bloc-pompe.
// Le fichier reste 100 % local (createObjectURL) — rien n'est envoyé nulle part.
const PRESETS = [
  { id: 'temp', label: 'Temp CPU' },
  { id: 'wave', label: 'Vague' },
  { id: 'eyes', label: 'Cyber-œil' },
  { id: 'custom', label: 'Ton GIF' },
];

function PresetTemp() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center">
      <p className="text-[10px] font-bold tracking-[0.3em] text-slate-500 uppercase">CPU</p>
      <p className="font-display text-5xl font-black text-teal-300">62°</p>
      <p className="mt-1 text-[10px] tracking-widest text-slate-500 uppercase">5.5 GHz · 40 %</p>
    </div>
  );
}

function PresetWave({ reducedMotion }) {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d="M -30 60 Q -15 40 0 60 T 30 60 T 60 60 T 90 60 T 120 60 T 150 60"
          fill="none"
          stroke={['#ff0080', '#8a2be2', '#40e0d0'][i]}
          strokeWidth="3"
          opacity="0.8"
          transform={`translate(0 ${(i - 1) * 16})`}
        >
          {!reducedMotion && (
            <animateTransform
              attributeName="transform"
              type="translate"
              from={`-30 ${(i - 1) * 16}`}
              to={`0 ${(i - 1) * 16}`}
              dur={`${1.4 + i * 0.4}s`}
              repeatCount="indefinite"
              additive="replace"
            />
          )}
        </path>
      ))}
    </svg>
  );
}

function PresetEyes({ reducedMotion }) {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <circle cx="60" cy="60" r="34" fill="none" stroke="#ff0080" strokeWidth="3">
        {!reducedMotion && (
          <animate attributeName="r" values="34;38;34" dur="2s" repeatCount="indefinite" />
        )}
      </circle>
      <circle cx="60" cy="60" r="16" fill="#ff0080" opacity="0.9">
        {!reducedMotion && (
          <animate attributeName="opacity" values="0.9;0.4;0.9" dur="2s" repeatCount="indefinite" />
        )}
      </circle>
      <circle cx="60" cy="60" r="6" fill="#04070d" />
    </svg>
  );
}

export default function PumpScreenSim() {
  const reducedMotion = usePrefersReducedMotion();
  const [mode, setMode] = useState('temp');
  const [customUrl, setCustomUrl] = useState(null);
  const [fileName, setFileName] = useState(null);
  // Recadrage du GIF/image perso dans l'écran rond : zoom + décalage X/Y.
  const [zoom, setZoom] = useState(1);
  const [posX, setPosX] = useState(0);
  const [posY, setPosY] = useState(0);
  const inputRef = useRef(null);

  // Libère l'URL locale quand on en charge une nouvelle / au démontage.
  useEffect(() => {
    return () => {
      if (customUrl) URL.revokeObjectURL(customUrl);
    };
  }, [customUrl]);

  const resetCrop = () => {
    setZoom(1);
    setPosX(0);
    setPosY(0);
  };

  const handleFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (customUrl) URL.revokeObjectURL(customUrl);
    setCustomUrl(URL.createObjectURL(file));
    setFileName(file.name);
    resetCrop();
    setMode('custom');
  };

  const pickCustom = () => {
    if (customUrl) setMode('custom');
    else inputRef.current?.click();
  };

  return (
    <div className="grid items-center gap-6 md:grid-cols-2">
      {/* Le bloc-pompe avec son écran */}
      <div className="flex items-center justify-center rounded-xl border border-white/10 bg-slate-950/50 py-6">
        <div className="relative">
          {/* Corps de la pompe */}
          <div className="flex h-52 w-52 items-center justify-center rounded-[2rem] border border-slate-700 bg-gradient-to-br from-[#171a21] to-[#0b0e15] shadow-[0_10px_40px_rgba(0,0,0,0.6)]">
            {/* Écran rond */}
            <div
              className="relative h-40 w-40 overflow-hidden rounded-full border-2 border-slate-600 bg-[#04070d]"
              style={{ boxShadow: 'inset 0 0 30px #000, 0 0 24px rgba(64,224,208,0.15)' }}
            >
              {mode === 'temp' && <PresetTemp />}
              {mode === 'wave' && <PresetWave reducedMotion={reducedMotion} />}
              {mode === 'eyes' && <PresetEyes reducedMotion={reducedMotion} />}
              {mode === 'custom' &&
                (customUrl ? (
                  <img
                    src={customUrl}
                    alt={`Aperçu de ${fileName} sur l'écran de la pompe`}
                    className="h-full w-full object-cover"
                    style={{
                      transform: `translate(${posX}%, ${posY}%) scale(${zoom})`,
                      transformOrigin: 'center',
                    }}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center p-4 text-center text-xs text-slate-500">
                    Choisis un GIF ou une image
                  </div>
                ))}
              {/* Reflet d'écran */}
              <div
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle at 32% 24%, rgba(255,255,255,0.14), transparent 42%)',
                }}
                aria-hidden="true"
              />
            </div>
          </div>
          <p className="mt-2 text-center text-[10px] tracking-widest text-slate-500 uppercase">
            Bloc-pompe · écran AMOLED 6,67&quot;
          </p>
        </div>
      </div>

      {/* Contrôles */}
      <div>
        <p className="text-xs font-bold tracking-[0.2em] text-pink-400 uppercase">Affichage</p>
        <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Choisir l'affichage">
          {PRESETS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => (id === 'custom' ? pickCustom() : setMode(id))}
              aria-pressed={id === mode}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors duration-200 ${
                id === mode
                  ? 'border-pink-500 bg-pink-500/15 text-pink-300'
                  : 'border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <label className="mt-5 block">
          <span className="text-xs font-bold tracking-[0.2em] text-pink-400 uppercase">
            Ton GIF / ta photo
          </span>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="mt-2 block w-full cursor-pointer rounded-lg border border-white/15 bg-white/5 text-sm text-slate-300 file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-pink-600 file:px-3 file:py-2 file:text-sm file:font-bold file:text-white hover:file:bg-pink-500"
          />
        </label>
        {fileName && (
          <p className="mt-2 text-xs text-slate-400">
            Affiché : <strong className="text-slate-200">{fileName}</strong>
          </p>
        )}

        {/* Recadrage : l'écran est rond, on aide à bien cadrer le GIF */}
        {customUrl && (
          <div className="mt-4 rounded-lg border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold tracking-[0.2em] text-pink-400 uppercase">Recadrer</p>
              <button
                type="button"
                onClick={resetCrop}
                className="cursor-pointer text-xs font-semibold text-slate-400 hover:text-slate-200"
              >
                Réinitialiser
              </button>
            </div>
            <label className="mt-3 block text-xs text-slate-400">
              Zoom
              <input
                type="range"
                min="1"
                max="3"
                step="0.05"
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="mt-1 block w-full accent-pink-500"
                aria-label="Zoom du recadrage"
              />
            </label>
            <label className="mt-2 block text-xs text-slate-400">
              Horizontal
              <input
                type="range"
                min="-50"
                max="50"
                step="1"
                value={posX}
                onChange={(e) => setPosX(Number(e.target.value))}
                className="mt-1 block w-full accent-pink-500"
                aria-label="Position horizontale du recadrage"
              />
            </label>
            <label className="mt-2 block text-xs text-slate-400">
              Vertical
              <input
                type="range"
                min="-50"
                max="50"
                step="1"
                value={posY}
                onChange={(e) => setPosY(Number(e.target.value))}
                className="mt-1 block w-full accent-pink-500"
                aria-label="Position verticale du recadrage"
              />
            </label>
          </div>
        )}

        <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--theme-text-muted)' }}>
          Sur le vrai Ryuo IV, c&apos;est le logiciel ASUS InfoHub qui envoie GIF, vidéos ou infos
          système sur l&apos;écran. Ton fichier reste sur ton appareil — rien n&apos;est envoyé.
        </p>
      </div>
    </div>
  );
}
